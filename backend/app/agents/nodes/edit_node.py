from app.agents.state import AgentState
from app.agents.tools.edit_interaction import edit_interaction


def edit_node(state: AgentState):

    result = edit_interaction(state["user_input"])

    state["tool_result"] = result

    state["response"] = result["message"]

    return state