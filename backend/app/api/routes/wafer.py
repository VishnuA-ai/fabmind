from fastapi import APIRouter, UploadFile, File, HTTPException
from PIL import Image
from io import BytesIO
import hashlib
from app.core.config import settings
from pathlib import Path
import shutil

router = APIRouter()

@router.post("/analyze")
async def analyze(file: UploadFile = File(...)):
    if file.content_type not in {"image/png","image/jpeg"}:
        raise HTTPException(415,"Only PNG, JPG and JPEG images are supported")
    data = await file.read()
    if len(data) > 10 * 1024 * 1024:
        raise HTTPException(413,"Image exceeds 10 MB limit")
    try:
        image = Image.open(BytesIO(data))
        image.verify()
        image = Image.open(BytesIO(data)).convert("RGB")
    except Exception:
        raise HTTPException(400,"The uploaded file is not a valid image")
    if image.width < 32 or image.height < 32:
        raise HTTPException(422,"Image dimensions must be at least 32 x 32 pixels")
    upload_dir = Path(settings.upload_dir); upload_dir.mkdir(parents=True, exist_ok=True)
    digest = hashlib.sha256(data).hexdigest()
    path = upload_dir / f"{digest}.jpg"
    image.save(path, "JPEG", quality=90)
    return {
        "analysis_id": digest[:12],
        "predicted_class": "None",
        "confidence": 0.0,
        "method": "Image validation and preprocessing fallback",
        "limitations": "No trained wafer defect model is loaded. This is not a defect prediction; a compatible trained model is required.",
        "image_size":[image.width,image.height],
        "stored":True,
    }
