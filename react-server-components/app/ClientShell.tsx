'use client';
import { useState, type ReactNode } from 'react';

// A client component that renders server content passed as children.
export function ClientShell({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(true);
  return (
    <section>
      <button type="button" onClick={() => setOpen(!open)}>
        {open ? 'Hide' : 'Show'} server data
      </button>
      {open && children}
    </section>
  );
}
