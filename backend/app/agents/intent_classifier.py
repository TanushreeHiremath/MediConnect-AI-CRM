def classify_intent(user_input: str) -> str:
    text = user_input.lower()

    if any(word in text for word in ["schedule", "meeting", "follow-up", "follow up"]):
        return "schedule_followup"

    if any(word in text for word in ["edit", "change", "update"]):
        return "edit_interaction"

    if any(word in text for word in ["history", "previous", "past"]):
        return "retrieve_history"

    if any(word in text for word in ["email", "mail"]):
        return "draft_email"

    return "log_interaction"