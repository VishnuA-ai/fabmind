from fastapi import APIRouter
from pydantic import BaseModel, Field

router=APIRouter()
class ChatRequest(BaseModel):
    message:str=Field(min_length=1,max_length=4000)

@router.post("/chat")
def chat(request:ChatRequest):
    text=request.message.lower()
    if "root" in text or "cause" in text:
        answer=("Root-cause analysis requires evidence. A defensible hypothesis is that the observed pattern may be associated with a process or sensor variable, but correlation alone does not prove causation. "
                "Compare recipe versions, sensor trends, lot genealogy, and maintenance logs; then test the strongest hypothesis with a controlled experiment.")
    elif "experiment" in text:
        answer=("A safe next experiment is to hold non-critical variables constant, vary one candidate process parameter, and replicate across multiple wafers or lots. "
                "Record random seeds, train/validation/test splits, and prediction uncertainty; document negative controls.")
    else:
        answer=("Local fallback response: I can help frame a technically credible investigation, but no uploaded document or LLM provider is currently retrieved. "
                "Please state the measured observation, candidate process parameters, data source, and model limitations. I will not present hypotheses as proven causes.")
    return {"answer":answer,"mode":"local-fallback","citations":[],"hypothesis_label":"hypothesis"}
