import KnowledgeBaseManager from "@/components/crm/KnowledgeBaseManager";
export const dynamic = "force-dynamic";
export default function KnowledgePage() { return <div className="space-y-6"><div><h1 className="font-display text-3xl tracking-wide">Knowledge Base</h1><p className="mt-2 max-w-3xl text-sm text-gray-darker">Private source library with extraction, OCR, hybrid search, grounded answers, and traceable citations.</p></div><KnowledgeBaseManager /></div>; }
