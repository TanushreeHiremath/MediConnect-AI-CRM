from app.agents.graph import graph

result = graph.invoke(
    {
        "user_input": "Today I met Dr Smith. Discussed Product X. Positive sentiment. Shared brochure.",
        "intent": None,
        "extracted_data": {},
        "tool_result": {},
        "response": "",
        "error": None,
    }
)

print(result)