# rag-chatbot-nextjs

Runnable companion to **[Build a RAG Chatbot in Next.js](https://umesh-malik.com/blog/rag-chatbot-nextjs-guide)** — retrieval, streaming, and citations on Next.js 15 + AI SDK 5 + Supabase pgvector.

## What's inside

| Path | Role |
|---|---|
| `db/schema.sql` | `documents` table + `match_documents` cosine-similarity function |
| `scripts/ingest.ts` | Chunk local files, embed with `embedMany`, store in Supabase |
| `lib/retrieve.ts` | Embed the query, search pgvector, threshold weak matches |
| `app/api/chat/route.ts` | Retrieve → ground → stream, with sources in `messageMetadata` |
| `app/page.tsx` | `useChat` UI that renders answers with a clickable Sources list |

## Run it

```bash
pnpm install
cp .env.example .env.local        # OPENAI_API_KEY + SUPABASE_URL + SUPABASE_KEY
psql "$DATABASE_URL" -f db/schema.sql   # or run schema.sql in the Supabase SQL editor
pnpm ingest ./docs                # embed your own .txt/.md docs
pnpm dev
```

## The point of this example

1. **Threshold retrieval** — weak matches are dropped, not fed to the model.
2. **Grounded prompt** — answer only from context; say "I don't know" otherwise.
3. **Citations** — sources ride along in `messageMetadata` and render under each answer.
