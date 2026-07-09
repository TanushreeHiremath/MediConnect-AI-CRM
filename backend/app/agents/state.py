from typing import TypedDict, Optional


class AgentState(TypedDict):
    user_input: str

    intent: Optional[str]

    extracted_data: dict

    tool_result: dict

    response: str

    error: Optional[str]