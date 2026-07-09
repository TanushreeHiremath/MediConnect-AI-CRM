# 🏥 MediConnect AI CRM

An AI-First Healthcare CRM that enables Medical Representatives to log Healthcare Professional (HCP) interactions through natural language conversations.

Instead of filling lengthy CRM forms manually, users simply describe the interaction, and an AI agent automatically extracts structured information, updates CRM records, schedules follow-ups, retrieves previous interactions, and drafts professional follow-up emails.

## ✨ Features

- 💬 Conversational AI interface for HCP interaction logging
- 🤖 AI-powered information extraction using Groq LLM
- 🧠 LangGraph-based agent workflow
- 📝 Automatic form population from natural language
- ✏️ Edit previously logged interactions
- 📅 Schedule follow-up meetings
- 📖 Retrieve previous interaction history
- 📧 Generate professional follow-up emails
- 🎨 Responsive modern React UI
- 📊 Sentiment visualization using colored chips
- ⚡ FastAPI backend with REST APIs

# Demo Workflow

### 1. Log Interaction

Example:

> Today at 10:30 AM I met with Dr. Smith along with Nurse Jane and Sales Manager Rahul. We discussed Product X, shared product brochures, distributed 20 sample packs, and the doctor responded positively.

The AI automatically extracts:

- HCP Name
- Interaction Type
- Date & Time
- Attendees
- Discussion Topics
- Materials Shared
- Samples Distributed
- Sentiment
- Outcome
- Summary

### 2. Edit Interaction

Example:

> Change sentiment to Neutral.

Only the requested field is updated.

### 3. Schedule Follow-up

Example:

> Schedule follow-up next Monday at 3 PM.

Automatically extracts:

- Follow-up Date
- Follow-up Time

### 4. Retrieve History

Example:

> Show previous meetings with Dr. Smith.

Returns previous interaction history.

### 5. Draft Email

Example:

> Generate a follow-up email.

Produces a professional email ready to send.

# 🏗️ Project Architecture

                React + TypeScript
                       │
                       ▼
               FastAPI REST API
                       │
                       ▼
                LangGraph Workflow
                       │
        ┌──────────────┼──────────────┐
        ▼              ▼              ▼
 Log Interaction   Edit Tool   Follow-up Tool
        │              │              │
        └──────────────┼──────────────┘
                       ▼
                  Groq LLM

# 🛠️ Tech Stack

### Frontend

- React
- TypeScript
- Vite
- Material UI (MUI)
- Redux Toolkit
- Axios

### Backend

- Python
- FastAPI
- LangGraph
- LangChain
- Groq LLM
- SQLAlchemy
- Pydantic
  
# 📂 Project Structure

MediConnect-AI-CRM
│
├── frontend
│   ├── src
│   │   ├── components
│   │   ├── pages
│   │   ├── routes
│   │   ├── services
│   │   ├── store
│   │   └── theme
│
├── backend
│   ├── app
│   │   ├── agents
│   │   ├── api
│   │   ├── core
│   │   ├── db
│   │   ├── models
│   │   └── schemas
│   │
│   └── requirements.txt
│
└── README.md

# 🚀 Installation

## Backend

cd backend

python -m venv venv

# Windows
venv\Scripts\activate

pip install -r requirements.txt

uvicorn app.main:app --reload

Backend runs at:

http://127.0.0.1:8000

Swagger API:

http://127.0.0.1:8000/docs

## Frontend

cd frontend

npm install

npm run dev

Frontend runs at:

http://localhost:5173

# 👩‍💻 Author

**Tanushree Hiremath**

Artificial Intelligence & Machine Learning Engineer

GitHub: https://github.com/TanushreeHiremath

LinkedIn: https://www.linkedin.com/in/tanushree-hiremath/

## ⭐ Key Highlights

- AI-First CRM
- LangGraph Multi-Agent Workflow
- Groq LLM Integration
- Conversational User Experience
- Responsive Material UI Design
- FastAPI REST Backend
- Modern React Frontend