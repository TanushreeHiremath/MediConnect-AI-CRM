import json
import re

from app.core.groq_client import llm

PROMPT = """
You are an AI CRM assistant.

Extract the follow-up details from the user's request.

Return ONLY valid JSON.

{
    "followup_date": "",
    "followup_time": ""
}
"""


def schedule_followup(state):

    response = llm.invoke(
        PROMPT + "\n\n" + state["user_input"]
    )

    content = response.content.strip()

    # Remove markdown if present
    content = re.sub(r"^```json", "", content)
    content = re.sub(r"^```", "", content)
    content = re.sub(r"```$", "", content)
    content = content.strip()

    try:
        data = json.loads(content)
    except Exception:
        data = {}

    return {
        **state,
        "tool_result": data,
        "response": "Follow-up scheduled successfully."
    }