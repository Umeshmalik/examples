'use client';
import { useState } from 'react';

// Interactive leaf → client component. This is the ONLY JS shipped.
export function Counter() {
  const [n, setN] = useState(0);
  return (
    <button type="button" onClick={() => setN(n + 1)}>
      count: {n}
    </button>
  );
}
