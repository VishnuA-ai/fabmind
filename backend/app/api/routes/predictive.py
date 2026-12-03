from fastapi import APIRouter, UploadFile, File, Form, HTTPException
import pandas as pd
from sklearn.ensemble import IsolationForest
from sklearn.impute import SimpleImputer
from sklearn.preprocessing import StandardScaler
import numpy as np

router = APIRouter()

@router.post("/analyze")
async def analyze(file: UploadFile = File(...), contamination: float = Form(0.05)):
    if not file.filename.lower().endswith(".csv"):
        raise HTTPException(415,"Only CSV datasets are supported")
    if contamination <= 0 or contamination >= 0.5:
        raise HTTPException(422,"Contamination must be between 0 and 0.5")
    try:
        df = pd.read_csv(file.file)
    except Exception as exc:
        raise HTTPException(400,f"CSV could not be parsed: {exc}")
    numeric = df.select_dtypes(include=["number"]).replace([np.inf,-np.inf],np.nan)
    numeric = numeric.dropna(axis=1,how="all")
    if numeric.shape[1] == 0:
        raise HTTPException(422,"No numeric sensor columns were detected")
    imputer = SimpleImputer(strategy="median")
    scaled = StandardScaler().fit_transform(imputer.fit_transform(numeric))
    model = IsolationForest(contamination=contamination,random_state=42,n_estimators=100)
    labels = model.fit_predict(scaled)
    scores = -model.score_samples(scaled)
    anomalies=[]
    for i,(label,score) in enumerate(zip(labels,scores)):
        if label == -1:
            anomalies.append({"row_index":i,"score":float(score),"recommendation":"Review sensor context and compare against the process recipe; do not treat this as a verified failure."})
    anomalies.sort(key=lambda x:x["score"],reverse=True)
    return {"rows":len(df),"features_used":numeric.shape[1],"anomaly_count":len(anomalies),"method":"Isolation Forest","anomalies":anomalies}
