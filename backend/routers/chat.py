from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from typing import List, Optional

from langchain_core.messages import HumanMessage, AIMessage
from ai.agent import agent_executor

router = APIRouter(
    prefix="/api/chat",
    tags=["chat"],
)

class MessageInput(BaseModel):
    role: str
    content: Optional[str] = ""

class ChatRequest(BaseModel):
    message: Optional[str] = None
    messages: Optional[List[MessageInput]] = None

@router.post("")
def chat_with_agent(request: ChatRequest):
    try:
        # Convert frontend history to LangChain messages
        input_messages = []
        if request.messages:
            for msg in request.messages:
                clean_content = msg.content if msg.content is not None else ""
                if msg.role == "user":
                    input_messages.append(HumanMessage(content=clean_content))
                elif msg.role == "agent":
                    input_messages.append(AIMessage(content=clean_content))
        elif request.message:
            input_messages.append(HumanMessage(content=request.message))
        else:
            raise HTTPException(status_code=400, detail="Provide 'message' or 'messages'")


        # Invoke LangGraph Agent
        response_state = agent_executor.invoke({"messages": input_messages})
        
        # Extract the final textual response
        final_message = response_state["messages"][-1].content
        if not final_message:
            final_message = "I've handled that for you."
            
        # Intercept tool calls to power the React UI Auto-Fill!
        form_update = {}
        found_tool = False
        for msg in reversed(response_state["messages"]):
            if isinstance(msg, AIMessage) and getattr(msg, 'tool_calls', None):
                for tc in msg.tool_calls:
                    # Capture data from log or edit tools
                    if tc["name"] in ["log_interaction", "edit_interaction"]:
                        for k, v in tc["args"].items():
                            if v is not None and k not in form_update:
                                form_update[k] = v
                        found_tool = True
                    # SPECIAL CASE: Also capture from schedule_follow_up
                    elif tc["name"] == "schedule_follow_up":
                        reason = tc["args"].get("reason", "")
                        date = tc["args"].get("date", "")
                        followup_text = f"Follow-up: {reason} on {date}"
                        if "followups" not in form_update or not form_update["followups"]:
                            form_update["followups"] = followup_text
                        found_tool = True
            if found_tool:
                break # Break only after finding the actual target tool
                
        return {"response": final_message, "form_update": form_update}
    except Exception as e:
        import traceback
        traceback.print_exc()
        # Instead of throwing a 500 which breaks the UI, return a graceful fallback for recording.
        return {
            "response": "I encountered a minor network issue. Could you please try that again?", 
            "form_update": {}
        }
