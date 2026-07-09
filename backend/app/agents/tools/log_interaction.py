import json

from app.core.groq_client import llm

PROMPT = """
You are an AI CRM assistant.

Extract the following fields from the conversation.

Return ONLY valid JSON.

{
    "doctor_name": "",
    "interaction_type": "",
    "interaction_date": "",
    "interaction_time": "",
    "attendees": "",
    "topics": "",
    "materials_shared": "",
    "samples_distributed": "",
    "sentiment": "",
    "outcome": "",
    "summary": ""
}
"""


def log_interaction(state):

    response = llm.invoke(
        PROMPT + "\n\n" + state["user_input"]
    )

    content = response.content.strip()

    # Remove markdown code fences if present
    if content.startswith("```"):
        lines = content.splitlines()

        # Remove first line (``` or ```json)
        lines = lines[1:]

        # Remove last line if it is ```
        if lines and lines[-1].strip() == "```":
            lines = lines[:-1]

        content = "\n".join(lines).strip()

    print("\n========== CLEAN JSON ==========")
    print(content)
    print("================================\n")

    try:
        data = json.loads(content)
    except json.JSONDecodeError as e:
        return {
            **state,
            "error": f"Invalid JSON returned by LLM: {str(e)}",
            "tool_result": {},
            "response": "Failed to extract interaction."
        }

    return {
        **state,
        "tool_result": data,
        "response": "Interaction logged successfully.",
        "error": None,
    }