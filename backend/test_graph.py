from app.agents.graph import graph

result = graph.invoke(
    {
        "user_input": "Schedule a follow-up with Dr Smith next week.",
        "intent": None,
        "extracted_data": {},
        "tool_result": {},
        "response": "",
        "error": None,
    }
)

print(result)