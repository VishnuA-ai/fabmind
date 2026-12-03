import logging
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.core.config import settings
from app.core.database import engine, Base
from app.api.routes import health, wafer, predictive, agent, experiments

logging.basicConfig(level=logging.INFO, format="%(asctime)s %(levelname)s %(name)s %(message)s")
Base.metadata.create_all(bind=engine)

app = FastAPI(title="FABMIND X API", version="1.0.0")
app.add_middleware(CORSMiddleware, allow_origins=[x.strip() for x in settings.cors_origins.split(",")], allow_credentials=True, allow_methods=["*"], allow_headers=["*"])

app.include_router(health.router, prefix="/api/v1")
app.include_router(wafer.router, prefix="/api/v1/wafer", tags=["Wafer Vision"])
app.include_router(predictive.router, prefix="/api/v1/predictive", tags=["Predictive Intelligence"])
app.include_router(agent.router, prefix="/api/v1/agent", tags=["Engineering Agent"])
app.include_router(experiments.router, prefix="/api/v1/experiments", tags=["Research Laboratory"])
