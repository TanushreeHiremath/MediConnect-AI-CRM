from app.agents.nodes.intent_node import detect_intent

state = {
    "user_input": "Schedule a meeting with Dr Smith next week.",
    "messages": [],
    "intent": None,
    "extracted_data": {},
    "tool_result": {},
    "response": "",
    "error": None
}


print(detect_intent(state))