import os
from typing import Annotated, Sequence, TypedDict
from langchain_core.messages import BaseMessage, HumanMessage
from langchain_groq import ChatGroq
from langgraph.graph import StateGraph, START, END
from langgraph.graph.message import add_messages
from langgraph.prebuilt import ToolNode, tools_condition
from dotenv import load_dotenv

from ai.tools import tools_list

load_dotenv()

# Upgrading to Llama 3.3 70B Versatile for high capabilities.
LLM_MODEL = "llama-3.3-70b-versatile"

class AgentState(TypedDict):
    # The `add_messages` function defines how an update should be processed (appending)
    messages: Annotated[Sequence[BaseMessage], add_messages]

def build_graph():
    # Initialize the Groq LLM
    llm = ChatGroq(model=LLM_MODEL, temperature=0, api_key=os.getenv("GROQ_API_KEY"))
    
    # Bind our 5 specific tools to the LLM so it knows they exist
    llm_with_tools = llm.bind_tools(tools_list)

    # Define the core AI decision node
    def chatbot(state: AgentState):
        system_message = (
            "You are an AI assistant for a life-sciences CRM. "
            "Your goal is to extract interaction details and populate the CRM form. "
            "When a user mentions a follow-up action or a future meeting, ensure you include it in the 'followups' field "
            "of the 'log_interaction' or 'edit_interaction' tools. "
            "Be concise and professional."
        )
        messages = [{"role": "system", "content": system_message}] + list(state["messages"])
        return {"messages": [llm_with_tools.invoke(messages)]}

    # Initialize the graph
    graph_builder = StateGraph(AgentState)
    graph_builder.add_node("chatbot", chatbot)
    
    # Add a dedicated node for executing whichever tool the Chatbot decides to use
    tool_node = ToolNode(tools=tools_list)
    graph_builder.add_node("tools", tool_node)

    # Define the conditional routing
    # If the chatbot wants to use a tool, go to "tools"
    # Otherwise, it goes to END
    graph_builder.add_conditional_edges("chatbot", tools_condition)
    
    # After a tool is run, always return back to the chatbot to interpret the result
    graph_builder.add_edge("tools", "chatbot")
    
    # Start the graph at the chatbot node
    graph_builder.add_edge(START, "chatbot")

    return graph_builder.compile()

# Compile the agent graph once
agent_executor = build_graph()

def generate_response(user_input: str):
    """Entry point for the FastAPI route to interact with the LangGraph agent."""
    messages = [HumanMessage(content=user_input)]
    # Run the user input through the compiled graph
    response = agent_executor.invoke({"messages": messages})
    # The final message in the state is the AI's final text response
    return response["messages"][-1].content
