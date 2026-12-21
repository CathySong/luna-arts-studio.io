create table if not exists public.website_course_pricing (
  id uuid primary key default gen_random_uuid(),
  course_key text not null unique,
  title text not null,
  price numeric(10, 2),
  price_unit text not null default 'per lesson',
  public_note text,
  active boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.website_course_pricing enable row level security;

insert into public.website_course_pricing (course_key, title, price, price_unit, public_note, sort_order)
values ('private-lesson', 'Private Lesson', 85, 'per hour', 'Please contact us to schedule', 100)
on conflict (course_key) do update set
  title = excluded.title,
  price = coalesce(public.website_course_pricing.price, excluded.price),
  price_unit = coalesce(public.website_course_pricing.price_unit, excluded.price_unit),
  public_note = coalesce(public.website_course_pricing.public_note, excluded.public_note);

insert into public.website_course_pricing (course_key, title, price, price_unit, sort_order)
select distinct
  lower(regexp_replace(trim(title), '[^a-zA-Z0-9]+', '-', 'g')),
  title,
  null::numeric,
  'per lesson',
  min(sort_order)
from public.website_classes
group by title
on conflict (course_key) do nothing;
