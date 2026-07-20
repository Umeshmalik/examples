// No 'use client' → Server Component. Ships zero JS.
// It can await data directly; nothing here reaches the browser bundle.
export async function ServerData() {
  const now = new Date().toISOString();
  // Imagine `await db.query(...)` here instead.
  return <p>Rendered on the server at {now}</p>;
}
