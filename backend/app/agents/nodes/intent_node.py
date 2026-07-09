from app.core.groq_client import llm

PROMPT = """
You are an intent classifier.

Return ONLY one of these values.

log_interaction
edit_interaction
schedule_followup
retrieve_history
draft_email

Examples

Today I met Dr Smith.
-> log_interaction

Change the sentiment to Positive.
-> edit_interaction

Schedule a meeting next week.
-> schedule_followup

Show previous meetings.
-> retrieve_history

Write an email.
-> draft_email

Only return the intent.
"""


def intent_node(state):

    response = llm.invoke(
        PROMPT + "\n\n" + state["user_input"]
    )

    intent = response.content.strip().lower()

    return {
        **state,
        "intent": intent,
    }