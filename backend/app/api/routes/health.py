from fastapi import APIRouter
from app.core.database import engine

router = APIRouter()

@router.get("/health")
def health():
    try:
        with engine.connect() as connection:
            connection.exec_driver_sql("SELECT 1")
        database = "connected"
    except Exception as exc:
        database = f"error: {type(exc).__name__}"
    return {"status":"operational","database":database,"service":"fabmind-x-backend"}
