from app.agents.tools.log_interaction import log_interaction
from app.agents.tools.edit_interaction import edit_interaction
from app.agents.tools.schedule_followup import schedule_followup
from app.agents.tools.retrieve_history import retrieve_history
from app.agents.tools.draft_email import draft_email


def route_tool(state):

    text = state["user_input"].lower().strip()

    # ----------------------------
    # Greetings / unrelated input
    # ----------------------------
    greetings = [
        "hi",
        "hello",
        "hey",
        "good morning",
        "good evening",
        "thanks",
        "thank you",
    ]

    if text in greetings:
        return {
            **state,
            "intent": "greeting",
            "tool_result": {},
            "response": "👋 Hi! Tell me about your interaction with the HCP, and I'll automatically extract the details.",
        }

    intent = state["intent"]

    if intent == "log_interaction":
        return log_interaction(state)

    if intent == "edit_interaction":
        return edit_interaction(state)

    if intent == "schedule_followup":
        return schedule_followup(state)

    if intent == "retrieve_history":
        return retrieve_history(state)

    if intent == "draft_email":
        return draft_email(state)

    return {
        **state,
        "intent": "unknown",
        "tool_result": {},
        "response": "I couldn't understand that. Please describe your interaction with the HCP.",
    }