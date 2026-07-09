from langgraph.graph import END, StateGraph

from app.agents.state import AgentState
from app.agents.supervisor import supervisor

from app.agents.nodes.intent_node import intent_node

builder = StateGraph(AgentState)

builder.add_node("intent", intent_node)
builder.add_node("supervisor", supervisor)

builder.set_entry_point("intent")

builder.add_edge("intent", "supervisor")

builder.add_edge("supervisor", END)

graph = builder.compile()