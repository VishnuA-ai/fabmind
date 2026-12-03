# FABMIND X

FABMIND X is a local-first semiconductor manufacturing research platform for wafer image analysis, sensor anomaly detection, engineering investigations, digital-twin simulation, reproducible ML experiments, and report generation.

## Modules
- Command Center
- Wafer Vision Lab
- Predictive Intelligence
- Engineering AI Agent
- Digital Twin Studio
- Research Laboratory
- Root Cause Investigations
- Reports

## Stack
Next.js, React, TypeScript, FastAPI, Pydantic, SQLAlchemy, SQLite/PostgreSQL, scikit-learn, pandas, and Docker.

## Windows 11 quick start

```powershell
cd "D:\Semiconductor project"
python -m venv .venv
.\\.venv\\Scripts\\Activate.ps1
python -m pip install -r backend/requirements.txt
cd backend
python -m uvicorn app.main:app --reload
```

In a second terminal:

```powershell
cd "D:\Semiconductor project\frontend"
npm install
npm run dev
```

Open http://localhost:3000 and the API at http://127.0.0.1:8000/docs.

## Docker

```powershell
docker compose up --build
```

## Screenshots
Run the application and navigate to each module. Dashboard, uploads, experiment results, agent chat, and the digital twin are available locally at http://localhost:3000.

## Environment
Copy `backend/.env.example` to `backend/.env` and `frontend/.env.example` to `frontend/.env.local`. Do not put API keys in frontend environment variables.

## Dataset status
The application does not download third-party datasets automatically. UCI SECOM, WM-811K, and MVTec AD can be imported when the user provides files locally. The dataset guide documents licensing and validation.
