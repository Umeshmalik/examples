'use client';

import { useChat } from '@ai-sdk/react';
import { useState } from 'react';

type Meta = { sources?: string[] };

export default function Chat() {
  const { messages, sendMessage, status } = useChat();
  const [input, setInput] = useState('');
  const busy = status === 'submitted' || status === 'streaming';

  return (
    <main style={{ maxWidth: 680, margin: '2rem auto', fontFamily: 'system-ui' }}>
      <h1>RAG chatbot — grounded + cited</h1>

      {messages.map((m) => {
        const meta = m.metadata as Meta | undefined;
        return (
          <div key={m.id} style={{ margin: '0.75rem 0' }}>
            <strong>{m.role}: </strong>
            {m.parts.map((p, i) => (p.type === 'text' ? <span key={i}>{p.text}</span> : null))}

            {m.role === 'assistant' && meta?.sources?.length ? (
              <ul style={{ fontSize: 13, opacity: 0.8 }}>
                {meta.sources.map((src, i) => (
                  <li key={i}>
                    [{i + 1}] <a href={src}>{src}</a>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
        );
      })}

      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (!input.trim()) return;
          sendMessage({ text: input });
          setInput('');
        }}
        style={{ display: 'flex', gap: 8 }}
      >
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask about your documents…"
          style={{ flex: 1 }}
          disabled={busy}
        />
        <button type="submit" disabled={busy}>
          {busy ? '…' : 'Send'}
        </button>
      </form>
    </main>
  );
}
