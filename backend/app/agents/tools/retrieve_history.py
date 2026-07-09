def retrieve_history(state):

    history = [
        {
            "doctor_name": "Dr Smith",
            "interaction_date": "2026-07-08",
            "topics": "Product X",
            "sentiment": "Positive"
        },
        {
            "doctor_name": "Dr Smith",
            "interaction_date": "2026-06-20",
            "topics": "Product Y",
            "sentiment": "Neutral"
        }
    ]

    return {
        **state,
        "tool_result": {
            "history": history
        },
        "response": (
            "Found 2 previous interactions with Dr Smith.\n\n"
            "• 08 Jul 2026 - Product X (Positive)\n"
            "• 20 Jun 2026 - Product Y (Neutral)"
        )
    }