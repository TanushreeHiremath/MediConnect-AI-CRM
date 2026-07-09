from app.agents.graph import graph

tests = [

    "Today I met Dr Smith and discussed Product X.",

    "Change sentiment to Neutral.",

    "Schedule a meeting next Monday.",

    "Show previous meetings with Dr Smith.",

    "Generate a follow-up email."

]

for prompt in tests:

    result = graph.invoke({

        "user_input": prompt,

        "intent": None,

        "extracted_data": {},

        "tool_result": {},

        "response": "",

        "error": None

    })

    print()

    print(prompt)

    print(result["intent"])