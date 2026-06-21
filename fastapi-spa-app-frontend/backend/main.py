"""
FastAPI app.frontend() reference example.

Demonstrates the native SPA-serving API shipped in FastAPI 0.138.0:
  - app.frontend() mounting a built SPA at "/"
  - router.frontend() mounting a second SPA under a prefix ("/admin")
  - API routes that must take precedence over both frontend mounts
  - all four `fallback` modes via query-string-free, separate routers

Companion blog post:
https://umesh-malik.com/blog/fastapi-spa-app-frontend-explained
"""

from pathlib import Path

from fastapi import APIRouter, FastAPI

BASE_DIR = Path(__file__).parent
FRONTEND_DIST = BASE_DIR.parent / "frontend" / "dist"
ADMIN_DIST = BASE_DIR.parent / "frontend" / "dist"  # same build, mounted twice for the demo

app = FastAPI(title="app.frontend() example")

# --- API routes. These always win over a frontend fallback, regardless of
# mount order, because FastAPI only checks the frontend fallback after no
# path operation has matched. ---
api_router = APIRouter(prefix="/api")


@api_router.get("/users/{user_id}")
def get_user(user_id: int):
    return {"id": user_id, "name": f"user-{user_id}"}


@api_router.get("/health")
def health():
    return {"status": "ok"}


app.include_router(api_router)

# --- Primary SPA at "/". fallback="auto" (the default) serves dist/404.html
# for unmatched browser navigations if it exists, else dist/index.html, else
# a real 404. Asset requests (.js, .css, images) that don't exist still 404
# normally — only navigation-shaped requests get the HTML fallback. ---
app.frontend("/", directory=FRONTEND_DIST, fallback="auto")

# --- Second SPA mounted under a prefix via router.frontend(), showing how
# to host multiple independent frontends (e.g. a public app + an admin app)
# from a single FastAPI process. ---
admin_router = APIRouter(prefix="/admin")
admin_router.frontend("/", directory=ADMIN_DIST, fallback="index.html")
app.include_router(admin_router)
