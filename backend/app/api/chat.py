from fastapi import APIRouter

from app.schemas.chat import ChatRequest
from app.agents.graph import graph

router = APIRouter(
    prefix="/api",
    tags=["Chat"],
)


@router.post("/chat")
def chat(request: ChatRequest):

    state = {
        "user_input": request.message,
        "intent": None,
        "extracted_data": {},
        "tool_result": {},
        "response": "",
        "error": None,
    }

    result = graph.invoke(state)

    return result