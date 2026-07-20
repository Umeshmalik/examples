create extension if not exists vector;

create table documents (
  id bigserial primary key,
  content text not null,
  source text,
  embedding vector(1536)
);

create or replace function match_documents (
  query_embedding vector(1536),
  match_count int default 5
) returns table (id bigint, content text, source text, similarity float)
language sql stable as $$
  select id, content, source,
         1 - (documents.embedding <=> query_embedding) as similarity
  from documents
  order by documents.embedding <=> query_embedding
  limit match_count;
$$;
