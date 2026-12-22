create extension if not exists vector with schema extensions;

create table if not exists public.knowledge_collections (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  description text,
  visibility text not null default 'private' check (visibility in ('private','published','archived')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.knowledge_documents (
  id uuid primary key default gen_random_uuid(),
  collection_id uuid not null references public.knowledge_collections(id) on delete cascade,
  title text not null,
  original_filename text not null,
  storage_path text not null,
  mime_type text not null,
  byte_size bigint not null default 0,
  sha256 text not null,
  author text,
  work_title text,
  language text,
  status text not null default 'uploaded' check (status in ('uploaded','parsing','ocr','chunking','indexing','ready','failed','archived')),
  version integer not null default 1,
  error_message text,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique(collection_id, sha256)
);

create table if not exists public.knowledge_chunks (
  id uuid primary key default gen_random_uuid(),
  document_id uuid not null references public.knowledge_documents(id) on delete cascade,
  chunk_index integer not null,
  content text not null,
  page_start integer,
  page_end integer,
  chapter text,
  token_count integer not null default 0,
  metadata jsonb not null default '{}'::jsonb,
  search_vector tsvector generated always as (to_tsvector('simple', coalesce(content,''))) stored,
  embedding extensions.vector(1536),
  created_at timestamptz not null default now(),
  unique(document_id, chunk_index)
);

create table if not exists public.knowledge_jobs (
  id uuid primary key default gen_random_uuid(),
  document_id uuid not null references public.knowledge_documents(id) on delete cascade,
  job_type text not null default 'ingest',
  status text not null default 'queued' check (status in ('queued','running','succeeded','failed')),
  progress integer not null default 0 check (progress between 0 and 100),
  attempts integer not null default 0,
  error_message text,
  started_at timestamptz,
  finished_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.knowledge_query_logs (
  id uuid primary key default gen_random_uuid(),
  collection_id uuid references public.knowledge_collections(id) on delete set null,
  question text not null,
  answer text,
  source_chunk_ids uuid[] not null default '{}',
  latency_ms integer,
  model text,
  created_at timestamptz not null default now()
);

create index if not exists knowledge_documents_collection_idx on public.knowledge_documents(collection_id);
create index if not exists knowledge_documents_status_idx on public.knowledge_documents(status);
create index if not exists knowledge_chunks_document_idx on public.knowledge_chunks(document_id);
create index if not exists knowledge_chunks_search_idx on public.knowledge_chunks using gin(search_vector);
create index if not exists knowledge_chunks_embedding_idx on public.knowledge_chunks using hnsw (embedding extensions.vector_cosine_ops);
create index if not exists knowledge_jobs_document_idx on public.knowledge_jobs(document_id, created_at desc);

alter table public.knowledge_collections enable row level security;
alter table public.knowledge_documents enable row level security;
alter table public.knowledge_chunks enable row level security;
alter table public.knowledge_jobs enable row level security;
alter table public.knowledge_query_logs enable row level security;

insert into storage.buckets (id, name, public, file_size_limit)
values ('knowledge-private', 'knowledge-private', false, 52428800)
on conflict (id) do update set public = false, file_size_limit = 52428800;

create or replace function public.match_knowledge_chunks(
  query_embedding extensions.vector(1536),
  query_text text,
  match_collection_id uuid default null,
  match_count integer default 12
) returns table (
  id uuid, document_id uuid, content text, page_start integer, page_end integer,
  chapter text, metadata jsonb, title text, original_filename text, similarity double precision
) language sql stable security definer set search_path = public, extensions as $$
  with scored as (
    select c.id, c.document_id, c.content, c.page_start, c.page_end, c.chapter, c.metadata,
      d.title, d.original_filename,
      case when c.embedding is null then 0 else 1 - (c.embedding <=> query_embedding) end as vector_score,
      ts_rank_cd(c.search_vector, plainto_tsquery('simple', query_text)) as text_score
    from public.knowledge_chunks c
    join public.knowledge_documents d on d.id = c.document_id
    join public.knowledge_collections k on k.id = d.collection_id
    where d.status = 'ready' and k.visibility <> 'archived'
      and (match_collection_id is null or d.collection_id = match_collection_id)
  )
  select id, document_id, content, page_start, page_end, chapter, metadata, title, original_filename,
    (vector_score * 0.75 + least(text_score, 1) * 0.25)::double precision as similarity
  from scored order by similarity desc limit greatest(1, least(match_count, 30));
$$;
