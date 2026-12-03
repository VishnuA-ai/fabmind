from fastapi import APIRouter, UploadFile, File, Form, HTTPException
import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.compose import ColumnTransformer
from sklearn.pipeline import Pipeline
from sklearn.preprocessing import StandardScaler, OneHotEncoder
from sklearn.impute import SimpleImputer
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import accuracy_score, precision_score, recall_score, f1_score

router=APIRouter()

@router.post("/run")
async def run(file:UploadFile=File(...),target:str=Form(...),seed:int=Form(42)):
    if not file.filename.lower().endswith(".csv"):
        raise HTTPException(415,"Only CSV datasets are supported")
    df=pd.read_csv(file.file)
    if target not in df.columns:
        raise HTTPException(422,f"Target column '{target}' was not found")
    X=df.drop(columns=[target]);y=df[target]
    if y.isna().any(): raise HTTPException(422,"Target column contains missing values")
    if y.nunique()<2: raise HTTPException(422,"Target column must contain at least two classes")
    if len(df)<10: raise HTTPException(422,"At least 10 rows are required")
    numeric=X.select_dtypes(include=["number"]).columns.tolist()
    categorical=X.select_dtypes(exclude=["number"]).columns.tolist()
    transformers=[]
    if numeric:
        transformers.append(("numeric",Pipeline([("impute",SimpleImputer(strategy="median")),("scale",StandardScaler())]),numeric))
    if categorical:
        transformers.append(("categorical",Pipeline([("impute",SimpleImputer(strategy="most_frequent")),("encode",OneHotEncoder(handle_unknown="ignore"))]),categorical))
    if not transformers: raise HTTPException(422,"No usable feature columns were found")
    train_X,test_X,train_y,test_y=train_test_split(X,y,test_size=.25,random_state=seed,stratify=y)
    model=Pipeline([("preprocess",ColumnTransformer(transformers)),("classifier",RandomForestClassifier(n_estimators=100,random_state=seed))])
    model.fit(train_X,train_y)
    pred=model.predict(test_X)
    avg="binary" if y.nunique()==2 else "weighted"
    pos_label=sorted(y.unique())[0] if avg=="binary" else None
    metrics={"accuracy":float(accuracy_score(test_y,pred)),
             "precision":float(precision_score(test_y,pred,average=avg,pos_label=pos_label,zero_division=0)),
             "recall":float(recall_score(test_y,pred,average=avg,pos_label=pos_label,zero_division=0)),
             "f1":float(f1_score(test_y,pred,average=avg,pos_label=pos_label,zero_division=0))}
    return {"model":"RandomForestClassifier","seed":seed,"test_rows":len(test_y),"metrics":metrics,"limitations":"Metrics reflect this data split and may not generalize."}
