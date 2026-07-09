import json
import re

from app.core.groq_client import llm

PROMPT = """
You are editing an existing HCP interaction.

Extract ONLY the fields the user wants to change.

Return ONLY valid JSON.

Example

User:
Change sentiment to Neutral.

Output

{
    "sentiment": "Neutral"
}
"""


def edit_interaction(state):

    response = llm.invoke(
        PROMPT + "\n\n" + state["user_input"]
    )

    content = response.content.strip()

    # Remove markdown code fences if present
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
        "response": "Interaction updated successfully."
    }