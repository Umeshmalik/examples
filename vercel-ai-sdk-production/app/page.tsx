'use client';

import { useChat } from '@ai-sdk/react';
import { useState } from 'react';

export default function Page() {
  // In AI SDK 5, useChat no longer manages input state — you own it.
  const { messages, sendMessage, status, stop, error, regenerate } = useChat();
  const [input, setInput] = useState('');

  const busy = status === 'submitted' || status === 'streaming';

  return (
    <main style={{ maxWidth: 640, margin: '2rem auto', fontFamily: 'system-ui' }}>
      <h1>AI SDK — production patterns</h1>

      <ul style={{ listStyle: 'none', padding: 0 }}>
        {messages.map((m) => (
          <li key={m.id} style={{ margin: '0.75rem 0' }}>
            <strong>{m.role}: </strong>
            {/* Messages are made of parts: text, tool calls, tool results. */}
            {m.parts.map((part, i) => {
              if (part.type === 'text') return <span key={i}>{part.text}</span>;
              if (part.type.startsWith('tool-'))
                return (
                  <em key={i} style={{ opacity: 0.7 }}>
                    {' '}
                    [calling {part.type}]
                  </em>
                );
              return null;
            })}
          </li>
        ))}
      </ul>

      {error && (
        <div role="alert" style={{ color: 'crimson' }}>
          Something went wrong.{' '}
          <button type="button" onClick={() => regenerate()}>
            Retry
          </button>
        </div>
      )}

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
          placeholder="Ask about the weather in a city…"
          style={{ flex: 1 }}
        />
        {busy ? (
          <button type="button" onClick={stop}>
            Stop
          </button>
        ) : (
          <button type="submit">Send</button>
        )}
      </form>
    </main>
  );
}
