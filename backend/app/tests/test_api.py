from fastapi.testclient import TestClient
from app.main import app
from io import BytesIO

client = TestClient(app)

def test_health():
    response = client.get("/api/v1/health")
    assert response.status_code == 200
    assert response.json()["status"] == "operational"

def test_agent_fallback():
    response = client.post("/api/v1/agent/chat", json={"message":"What is the root cause?"})
    assert response.status_code == 200
    assert "hypothesis" in response.json()["answer"].lower()

def test_predictive_requires_csv():
    response = client.post("/api/v1/predictive/analyze", files={"file":("sensor.txt",b"a,b\n1,2","text/plain")})
    assert response.status_code == 415

def test_predictive_analyzes_csv():
    csv = "temperature,pressure,lot\n" + "\n".join(f"{20+i*.1},{100+i},{i}" for i in range(30))
    response = client.post("/api/v1/predictive/analyze", files={"file":("sensor.csv",csv.encode(),"text/csv")})
    assert response.status_code == 200
    assert response.json()["method"] == "Isolation Forest"

def test_experiment_run():
    csv = "feature,target\n" + "\n".join(f"{i%5},{i%2}" for i in range(30))
    response = client.post("/api/v1/experiments/run", data={"target":"target","seed":"42"}, files={"file":("experiment.csv",csv.encode(),"text/csv")})
    assert response.status_code == 200
    assert "accuracy" in response.json()["metrics"]
