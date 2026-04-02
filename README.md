# Aivoa CRM - AI Healthcare Professional (HCP) Interaction Manager

Aivoa CRM is a modern, AI-powered platform designed to streamline interactions between pharmaceutical representatives and Healthcare Professionals (HCPs). By leveraging Large Language Models (LLMs) and structured data extraction, the system automates the logging and management of medical interactions.

## 🚀 Key Features

-   **AI-Powered Chat**: A sophisticated LangGraph agent handles natural language conversations, extracting key entities like HCP names, interaction types, topics, and sentiments.
-   **Intelligent Form Auto-Fill**: Real-time extraction of structured data from chat interactions directly populates the CRM forms, reducing manual entry errors.
-   **HCP Management**: Search, view, and manage a database of Healthcare Professionals and their historical interactions.
-   **Seamless UI/UX**: Built with React and Redux for a responsive, state-driven user experience.
-   **Robust Backend**: Powered by FastAPI with a PostgreSQL database and SQLAlchemy ORM.

## 🛠️ Technology Stack

### Backend
-   **Framework**: FastAPI
-   **AI Orchestration**: LangChain & LangGraph
-   **LLM Provider**: Groq (Llama 3.3 70B Versatile)
-   **Database**: PostgreSQL
-   **ORM**: SQLAlchemy
-   **Validation**: Pydantic v2

### Frontend
-   **Library**: React (Vite)
-   **State Management**: Redux Toolkit
-   **Styling**: Vanilla CSS with modern aesthetics
-   **HTTP Client**: Axios

## 📋 Prerequisites

-   Python 3.10+
-   Node.js 18+
-   PostgreSQL instance

## ⚙️ Setup & Installation

### 1. Backend Setup

1.  Navigate to the `backend` directory:
    ```bash
    cd backend
    ```
2.  Create and activate a virtual environment:
    ```bash
    python -m venv venv
    .\venv\Scripts\activate
    ```
3.  Install dependencies:
    ```bash
    pip install -r requirements.txt
    ```
4.  Configure Environment Variables:
    Create a `.env` file in the `backend` folder:
    ```env
    DATABASE_URL=postgresql://<user>:<password>@localhost:5432/avimocrm
    GROQ_API_KEY=your_groq_api_key
    ```
5.  Start the FastAPI server:
    ```bash
    uvicorn main:app --reload
    ```

### 2. Frontend Setup

1.  Navigate to the `frontend` directory:
    ```bash
    cd frontend
    ```
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Start the development server:
    ```bash
    npm run dev
    ```

## 📂 Project Structure

-   `/backend`: FastAPI application, database models, and LangGraph agent logic.
    -   `/ai`: Contains `agent.py` (graph logic) and `tools.py` (LLM function calling).
    -   `/routers`: API endpoints for chat and HCP management.
-   `/frontend`: React application using Redux.
    -   `/src/store`: Redux slices for global state management.
-   `.gitignore`: Properly configured to protect sensitive data and exclude environment/build files.

## 🛡️ Best Practices Implemented

-   **Error Resilience**: Graceful fallbacks for LLM timeouts and robust Pydantic validation to prevent UI crashes.
-   **Clean Code**: Separated concerns between AI logic, API routing, and database schemas.
-   **Aesthetics**: Modern UI design with fluid transitions and responsive layouts.
