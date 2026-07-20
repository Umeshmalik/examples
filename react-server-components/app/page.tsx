import { Suspense } from 'react';
import { ClientShell } from './ClientShell';
import { ServerData } from './ServerData';
import { Counter } from './Counter';

// A Server Component (the default). It composes a client shell around
// server-rendered content, and keeps the interactive Counter as a leaf.
export default function Page() {
  return (
    <main style={{ fontFamily: 'system-ui', maxWidth: 640, margin: '2rem auto' }}>
      <h1>Server by default, client at the leaves</h1>

      {/* Interactive leaf — the only JS shipped */}
      <Counter />

      {/* Server content rendered INSIDE a client component via children */}
      <ClientShell>
        <Suspense fallback={<p>Loading…</p>}>
          <ServerData />
        </Suspense>
      </ClientShell>
    </main>
  );
}
