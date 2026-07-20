import { embed } from 'ai';
import { openai } from '@ai-sdk/openai';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(process.env.SUPABASE_URL!, process.env.SUPABASE_KEY!);

export type Chunk = { id: number; content: string; source: string; similarity: number };

export async function retrieve(query: string): Promise<Chunk[]> {
  const { embedding } = await embed({
    model: openai.textEmbeddingModel('text-embedding-3-small'),
    value: query,
  });

  const { data, error } = await supabase.rpc('match_documents', {
    query_embedding: embedding,
    match_count: 5,
  });
  if (error) throw error;

  // Drop weak matches — a bad hit is worse than no hit.
  return (data ?? []).filter((d: Chunk) => d.similarity > 0.75);
}
