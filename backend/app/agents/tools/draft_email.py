from app.core.groq_client import llm

PROMPT = """
You are an AI CRM assistant.

Write a professional follow-up email using the interaction details below.

Use the doctor's name, topic discussed, and sentiment if available.

Return ONLY the email.
"""


def draft_email(state):

    interaction = state.get("tool_result", {})

    prompt = f"""
Doctor: {interaction.get("doctor_name", "")}
Topic: {interaction.get("topics", "")}
Sentiment: {interaction.get("sentiment", "")}

User Request:

{state["user_input"]}
"""

    response = llm.invoke(
        PROMPT + "\n\n" + prompt
    )

    return {
        **state,
        "tool_result": {
            "email": response.content.strip()
        },
        "response": response.content.strip()
    }