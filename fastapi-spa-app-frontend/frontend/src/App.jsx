import { useEffect, useState } from "react";
import { Link, Route, Routes, useParams } from "react-router-dom";

function Home() {
  return (
    <div>
      <h1>app.frontend() example</h1>
      <p>
        This page was served by FastAPI's <code>app.frontend()</code>, not by a
        manual <code>StaticFiles</code> catch-all route.
      </p>
      <ul>
        <li>
          <Link to="/about">/about</Link> — a client-side route with no matching
          file on disk. Refresh this URL directly and FastAPI's fallback still
          serves <code>index.html</code> so React Router can render it.
        </li>
        <li>
          <Link to="/users/42">/users/42</Link> — calls the real{" "}
          <code>/api/users/42</code> FastAPI route, proving API routes take
          precedence over the frontend fallback.
        </li>
        <li>
          <a href="/this-file-does-not-exist.js">
            /this-file-does-not-exist.js
          </a>{" "}
          — a missing *asset* path still 404s normally instead of being
          swallowed by the SPA fallback.
        </li>
      </ul>
    </div>
  );
}

function About() {
  return (
    <div>
      <h1>About</h1>
      <p>
        There is no <code>about.html</code> on disk. This route only renders
        because FastAPI's fallback served <code>index.html</code> for the
        navigation request, and React Router took over from there.
      </p>
      <Link to="/">Back home</Link>
    </div>
  );
}

function UserDetail() {
  const { id } = useParams();
  const [user, setUser] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch(`/api/users/${id}`)
      .then((res) => {
        if (!res.ok) throw new Error(`API returned ${res.status}`);
        return res.json();
      })
      .then(setUser)
      .catch((err) => setError(err.message));
  }, [id]);

  return (
    <div>
      <h1>User {id}</h1>
      {error && <p>Error: {error}</p>}
      {user && <pre>{JSON.stringify(user, null, 2)}</pre>}
      <Link to="/">Back home</Link>
    </div>
  );
}

function NotFound() {
  return (
    <div>
      <h1>Client-side 404</h1>
      <p>No route matched inside React Router for this path.</p>
      <Link to="/">Back home</Link>
    </div>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/users/:id" element={<UserDetail />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
