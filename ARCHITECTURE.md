# FABMIND X Architecture

FABMIND X uses a modular monolith: a Next.js App Router frontend and a FastAPI backend. Uploaded data is stored outside database tables; PostgreSQL is the production target and SQLite is the local-development fallback.

```text
frontend/src/app       -> Routes and page composition
frontend/src/components -> Shared industrial UI
backend/app/api/routes -> Versioned REST endpoints
backend/app/ml         -> Analysis and experiment services
backend/app/services   -> Cross-module application logic
backend/app/models     -> SQLAlchemy persistence models
```
