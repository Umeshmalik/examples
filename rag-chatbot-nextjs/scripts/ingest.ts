/**
 * Minimal ingestion: chunk text files, embed with embedMany, store in Supabase.
 * Run: pnpm tsx scripts/ingest.ts ./docs
 */
import { readdir, readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { embedMany } from 'ai';
import { openai } from '@ai-sdk/openai';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(process.env.SUPABASE_URL!, process.env.SUPABASE_KEY!);

// Chunk on paragraph boundaries with a little overlap. Tune for your content.
function chunk(text: string, size = 1000, overlap = 150): string[] {
  const out: string[] = [];
  for (let i = 0; i < text.length; i += size - overlap) {
    out.push(text.slice(i, i + size));
  }
  return out;
}

async function main() {
  const dir = process.argv[2] ?? './docs';
  const files = await readdir(dir);

  for (const file of files) {
    const raw = await readFile(join(dir, file), 'utf8');
    const chunks = chunk(raw);

    const { embeddings } = await embedMany({
      model: openai.textEmbeddingModel('text-embedding-3-small'),
      values: chunks,
    });

    const rows = chunks.map((content, i) => ({
      content,
      source: file,
      embedding: embeddings[i],
    }));

    const { error } = await supabase.from('documents').insert(rows);
    if (error) throw error;
    console.log(`ingested ${rows.length} chunks from ${file}`);
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
