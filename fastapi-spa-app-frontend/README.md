# FastAPI `app.frontend()` example

Reference code for the blog post
[FastAPI Finally Has Native SPA Support: `app.frontend()` Explained](https://umesh-malik.com/blog/fastapi-spa-app-frontend-explained).

A minimal FastAPI 0.138.0 backend + Vite/React SPA showing:

- `app.frontend("/", directory="dist", fallback="auto")` serving a built SPA
- `router.frontend()` mounting a second SPA under `/admin` via `APIRouter(prefix=...)`
- API routes (`/api/users/{id}`, `/api/health`) that take precedence over both frontend mounts
- the difference between a missing **asset** (real 404) and a missing **route**
  (served `index.html`, handled by React Router)

## Run it

```bash
# 1. Build the frontend
cd frontend
npm install
npm run build      # writes frontend/dist/

# 2. Run the backend (from the backend/ directory)
cd ../backend
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
uvicorn main:app --reload
```

Then visit `http://127.0.0.1:8000/`:

| URL | What happens |
|---|---|
| `/` | Serves `frontend/dist/index.html` via `app.frontend()` |
| `/about` | No file on disk — fallback serves `index.html`, React Router renders it |
| `/users/42` | Same fallback, then the page calls `/api/users/42` |
| `/api/users/42` | A real FastAPI path operation — never shadowed by the frontend mount |
| `/admin/` | A second, independently mounted SPA via `router.frontend()` |
| `/this-file-does-not-exist.js` | Returns a real `404`, not the SPA fallback |

## Files

```
backend/
  main.py           # app.frontend() + router.frontend() + API routes
  requirements.txt
frontend/
  src/App.jsx       # 3 client-side routes + an API call
  src/main.jsx
  index.html
  package.json
  vite.config.js
```
