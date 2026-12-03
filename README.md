# 🧠 FABMIND X

[![Next.js](https://img.shields.io/badge/Next.js-15-black?logo=nextdotjs)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react)](https://react.dev/)
[![FastAPI](https://img.shields.io/badge/FastAPI-0.115-009688?logo=fastapi)](https://fastapi.tiangolo.com/)
[![Python](https://img.shields.io/badge/Python-3.12-3776AB?logo=python)](https://www.python.org/)
[![Docker](https://img.shields.io/badge/Docker-Ready-2496ED?logo=docker)](https://www.docker.com/)
[![License](https://img.shields.io/badge/License-Research-blueviolet)](#-license-and-data-use)

> 🔬 **FABMIND X** is a local-first semiconductor manufacturing intelligence platform for wafer analysis, sensor anomaly detection, engineering investigations, digital-twin simulation, ML experimentation, and technical reporting.

**🌐 Frontend:** http://localhost:3000  
**⚙️ Backend:** http://127.0.0.1:8000  
**📘 API documentation:** http://127.0.0.1:8000/docs

> ⚠️ All digital-twin values and demo outputs are synthetic unless clearly identified as real dataset analysis.

---

## 📑 Table of Contents

- [✨ Features](#-features)
- [🧩 Application Modules](#-application-modules)
- [🏗️ Architecture](#️-architecture)
- [🛠️ Technology Stack](#️-technology-stack)
- [🚀 Quick Start](#-quick-start)
- [🐳 Docker Setup](#-docker-setup)
- [🔐 Environment Variables](#-environment-variables)
- [📊 Dataset Support](#-dataset-support)
- [🧪 Testing](#-testing)
- [📁 Project Structure](#-project-structure)
- [🧭 API Overview](#-api-overview)
- [⚠️ Known Limitations](#️-known-limitations)
- [🗺️ Roadmap](#️-roadmap)
- [🤝 Contributing](#-contributing)
- [📜 License and Data Use](#-license-and-data-use)

---

## ✨ Features

- 🧪 **Wafer defect laboratory** — secure wafer image upload and validated preprocessing
- 📈 **Sensor intelligence** — CSV profiling and Isolation Forest anomaly detection
- 🤖 **Engineering AI agent** — local fallback assistant and OpenAI-compatible provider support
- 🏭 **Digital twin studio** — interactive simulated manufacturing stages
- 🔬 **ML research laboratory** — reproducible train/test experiments
- 🕵️ **Root-cause workspace** — evidence-aware hypothesis investigation
- 📄 **Technical reports** — CSV exports with source, model, and limitation metadata
- 🧱 **Local-first architecture** — works without mandatory cloud subscriptions
- 🔒 **Secure foundations** — file validation, upload limits, CORS, and server-side secrets

---

## 🧩 Application Modules

| Module | Purpose | Status |
|---|---|---|
| 🏠 **Command Center** | Manufacturing overview and system state | ✅ Available |
| 🔬 **Wafer Vision Lab** | Upload and inspect wafer map images | ⚙️ Preprocessing available; trained model not bundled |
| 📊 **Predictive Intelligence** | CSV analysis and anomaly detection | ✅ Available |
| 🤖 **Engineering AI** | Investigation and experiment assistance | ✅ Local fallback |
| 🏭 **Digital Twin Studio** | Simulated process-line exploration | ✅ Synthetic simulation |
| 🧪 **Research Laboratory** | Reproducible Random Forest experiments | ✅ Available |
| 🕵️ **Investigations** | Hypothesis and follow-up experiment workspace | ⚙️ Available foundation |
| 📄 **Reports** | Technical exports and report generation | ⚙️ CSV export available |

---

## 🏗️ Architecture

```text
┌──────────────────────────────┐
│       Next.js Frontend       │
│  React • TypeScript • CSS    │
└──────────────┬───────────────┘
               │ REST API
┌──────────────▼───────────────┐
│       FastAPI Backend        │
│  Modular routes • ML services│
└──────┬─────────────┬─────────┘
       │             │
┌──────▼─────┐ ┌─────▼────────┐
│ SQLite /   │ │ Local Upload │
│ PostgreSQL │ │ File Storage │
└────────────┘ └──────────────┘
```

### Core principles

- 🧾 Real and synthetic data remain clearly separated
- 🧠 ML anomaly scores are investigative signals, not failure probabilities
- 🧪 Hypotheses are never presented as proven causes
- 🧱 Large uploaded files remain outside database tables
- 🔑 API credentials stay on the server
- 🧩 The platform uses a modular monolith instead of unnecessary microservices

---

## 🛠️ Technology Stack

### 🎨 Frontend

- Next.js 15 and React 19
- Strict TypeScript
- Responsive industrial dark interface
- Lucide icons
- Next.js App Router

### ⚙️ Backend

- Python 3.12
- FastAPI
- Pydantic
- SQLAlchemy
- Uvicorn
- REST API and OpenAPI documentation

### 🤖 Machine Learning

- scikit-learn
- pandas
- NumPy
- Isolation Forest
- Random Forest
- Pillow image validation and preprocessing

### 🗄️ Data and Deployment

- SQLite for local development
- PostgreSQL for production
- Docker and Docker Compose
- Alembic-ready migration structure

---

## 🚀 Quick Start

### ✅ Prerequisites

- Windows 11
- Python 3.12+
- Node.js 22+
- npm
- Docker Desktop (optional)

### 1️⃣ Create the backend environment

```powershell
cd "D:\Semiconductor project"
python -m venv .venv
.\\.venv\\Scripts\\Activate.ps1
python -m pip install --upgrade pip
python -m pip install -r backend/requirements.txt
```

### 2️⃣ Start the backend

```powershell
cd "D:\Semiconductor project\backend"
..\\.venv\\Scripts\\python.exe -m uvicorn app.main:app --reload
```

Backend health check:

```powershell
curl.exe http://127.0.0.1:8000/api/v1/health
```

### 3️⃣ Start the frontend

Open a second PowerShell terminal:

```powershell
cd "D:\Semiconductor project\frontend"
npm install
npm run dev
```

### 4️⃣ Open the application

- 🏠 Dashboard: http://localhost:3000/dashboard
- ⚙️ API health: http://127.0.0.1:8000/api/v1/health
- 📘 Swagger documentation: http://127.0.0.1:8000/docs

---

## 🐳 Docker Setup

```powershell
cd "D:\Semiconductor project"
docker compose up --build
```

Stop the services:

```powershell
docker compose down
```

---

## 🔐 Environment Variables

### Backend

Copy the example file:

```powershell
Copy-Item "backend\.env.example" "backend\.env"
```

```env
DATABASE_URL=sqlite:///./fabmind.db
UPLOAD_DIR=./uploads
CORS_ORIGINS=http://localhost:3000,http://127.0.0.1:3000
LLM_API_KEY=
LLM_BASE_URL=
LLM_MODEL=local-fallback
```

### Frontend

```powershell
Copy-Item "frontend\.env.example" "frontend\.env.local"
```

```env
NEXT_PUBLIC_API_BASE_URL=http://127.0.0.1:8000
```

> 🔒 Never place an LLM API key in `NEXT_PUBLIC_*` variables or frontend source code.

---

## 📊 Dataset Support

FABMIND X does not silently download or claim third-party datasets.

| Dataset | Use | Source |
|---|---|---|
| 🏭 **UCI SECOM** | Semiconductor sensor and manufacturing analysis | [UCI dataset](https://archive.ics.uci.edu/dataset/179/secom) |
| 🔬 **WM-811K** | Wafer map defect research | [Kaggle dataset](https://www.kaggle.com/datasets/qingyi/wm-811k-wafer-map) |
| 🧩 **MVTec AD** | Industrial visual anomaly research | [MVTec AD](https://www.mvtec.com/company/research/datasets/mvtec-ad) |

Review the applicable license and terms before downloading or importing a dataset.

### Accepted inputs

- **Wafer images:** PNG, JPG, or JPEG; maximum 10 MB
- **Sensor/experiment data:** CSV
- **Experiment target:** a labeled CSV column with at least two classes

A sample sensor CSV is available at [data/samples/sensor_demo.csv](data/samples/sensor_demo.csv).

---

## 🧪 Testing

### Backend tests

```powershell
cd "D:\Semiconductor project\backend"
..\\.venv\\Scripts\\python.exe -m pytest app/tests -q
```

### Frontend checks

```powershell
cd "D:\Semiconductor project\frontend"
npm run typecheck
npm run build
```

### Validation status

- ✅ 5 backend tests passing
- ✅ Frontend TypeScript check passing
- ✅ Next.js production build passing
- ✅ Backend and frontend smoke checks returning HTTP 200

---

## 📁 Project Structure

```text
FABMIND X/
├── backend/
│   ├── app/
│   │   ├── api/routes/
│   │   ├── core/
│   │   ├── ml/
│   │   ├── models/
│   │   ├── services/
│   │   └── tests/
│   ├── alembic/
│   ├── requirements.txt
│   └── Dockerfile
├── frontend/
│   └── src/
│       ├── app/
│       ├── components/
│       └── lib/
├── data/samples/
├── docker-compose.yml
└── PROJECT_PLAN.md
```

---

## 🧭 API Overview

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/v1/health` | Backend and database health |
| `POST` | `/api/v1/wafer/analyze` | Validate and preprocess wafer images |
| `POST` | `/api/v1/predictive/analyze` | Run Isolation Forest on sensor CSV data |
| `POST` | `/api/v1/agent/chat` | Ask the local or configured AI agent |
| `POST` | `/api/v1/experiments/run` | Train and evaluate a Random Forest model |

The full interactive schema is available in **Swagger UI** at `/docs`.

---

## ⚠️ Known Limitations

- 🚫 No pretrained wafer defect classifier is bundled
- 🚫 External datasets are not downloaded automatically
- 🔑 OpenAI-compatible LLM configuration requires server-side credentials
- 🧪 The digital twin is a synthetic educational simulation
- 📄 PDF report generation is not yet implemented
- 🗄️ PostgreSQL requires a production database URL and migration setup

---

## 🗺️ Roadmap

- [ ] Add a documented pretrained wafer defect model
- [ ] Implement dataset import metadata and validation
- [ ] Add semantic document retrieval and citations
- [ ] Add PDF and structured report exports
- [ ] Expand confusion matrix and ROC-AUC reporting
- [ ] Add PostgreSQL migration coverage
- [ ] Add Playwright end-to-end tests

---

## 🤝 Contributing

Please see [CONTRIBUTING.md](CONTRIBUTING.md).

Before submitting changes:

1. Keep real, demo, and simulated data clearly labelled
2. Never commit secrets or API keys
3. Add or update tests
4. Run backend tests
5. Run frontend type checking and build checks

---

## 📜 License and Data Use

The FABMIND X source code can be used for local research and demonstration. Third-party datasets remain subject to their original licenses and access terms.

Use this software responsibly. Correlations, anomaly scores, hypotheses, and simulated scenarios must not be represented as validated manufacturing evidence or proven root causes.
