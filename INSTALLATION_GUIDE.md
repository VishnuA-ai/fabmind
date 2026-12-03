# Installation Guide

## Backend
Requires Python 3.12 and pip.

```powershell
cd backend
python -m venv .venv
.\\.venv\\Scripts\\Activate.ps1
python -m pip install -r requirements.txt
python -m uvicorn app.main:app --reload
```

The default database is local SQLite. Set `DATABASE_URL` to a PostgreSQL SQLAlchemy URL for production use.

## Frontend
Requires Node.js 22.

```powershell
cd frontend
npm install
npm run dev
```
