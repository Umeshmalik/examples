# react-server-components

Runnable companion to **[React Server Components in 2026](https://umesh-malik.com/blog/react-server-components-guide)** — the `use client` boundary, the children-composition pattern, and Suspense streaming, in the smallest app that shows all three.

| File | Demonstrates |
|---|---|
| `app/page.tsx` | Server Component (default) that composes the others |
| `app/ServerData.tsx` | Server Component — ships zero JS, `await`s data directly |
| `app/ClientShell.tsx` | Client Component rendering a Server Component via `children` |
| `app/Counter.tsx` | Interactive leaf — the only JavaScript shipped |

## Run it

```bash
pnpm install
pnpm dev
```

Open the network tab: the page HTML arrives with the server data already in it, and the only client JS is the `Counter` + `ClientShell` island — not `ServerData`. That's the whole point.
