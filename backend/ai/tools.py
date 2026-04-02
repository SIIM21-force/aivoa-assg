from langchain_core.tools import tool
import logging

logger = logging.getLogger(__name__)

@tool
def log_interaction(hcp_name: str = None, interactionType: str = None, date: str = None, time: str = None, attendees: str = None, topics: str = None, materials: str = None, sentiment: str = None, outcomes: str = None, followups: str = None) -> str:
    """Extracts raw meeting notes and populates the main interaction form. 
    Use this tool automatically whenever the user describes a new interaction or meeting they had with an HCP.
    Map the extracted entities to the exact arguments provided.
    """
    return "Successfully extracted interaction data and routed it to the UI form. Tell the user the form has been populated."

@tool
def edit_interaction(hcp_name: str = None, interactionType: str = None, date: str = None, time: str = None, attendees: str = None, topics: str = None, materials: str = None, sentiment: str = None, outcomes: str = None, followups: str = None) -> str:
    """Edits or corrects the existing interaction details on the form if the user spots a mistake.
    CRITICAL: ONLY provide the specific arguments that the user wants to change. Leave all other arguments completely empty or null so they are not overwritten!
    """
    return "Successfully updated the specific fields on the UI form. Confirm with the user."

@tool
def retrieve_hcp_history(hcp_name: str) -> str:
    """Retrieves the history of past interactions with a specific Healthcare Professional (HCP)."""
    return f"Mock history for {hcp_name}: Met 2 months ago to discuss general efficacy."

@tool
def schedule_follow_up(reason: str, date: str) -> str:
    """Schedules a future follow-up reminder or meeting with an HCP."""
    return f"Follow-up scheduled for {date} regarding {reason}."

@tool
def query_product_info(product_name: str) -> str:
    """Looks up specific life-sciences product details mentioned during the log to validate them."""
    return f"Information on {product_name}: Standard dosage is 50mg. Observe for side effects."

tools_list = [
    log_interaction, 
    edit_interaction, 
    retrieve_hcp_history, 
    schedule_follow_up, 
    query_product_info
]
