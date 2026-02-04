# Jarvis - Personal AI Assistant

Jarvis is a self-hosted personal AI assistant designed to run on your local machine. It leverages a local Large Language Model (e.g., LLaMA via Ollama) and a vector database (Pinecone) to provide context-aware responses to your queries.

## 🚀 Features

-   **Conversational Interface**: A clean, modern chat UI built with Next.js.
-   **Local Intelligence**: Powered by local LLMs using Ollama for privacy and offline capability.
-   **Context Awareness**: Uses Pinecone vector database for storing and retrieving long-term memory/knowledge.
-   **RAG Architecture**: Retrieval-Augmented Generation to ground answers in your personal data.

## 🛠️ Tech Stack

-   **Frontend**: Next.js, Tailwind CSS, TypeScript
-   **Backend**: Python, FastAPI
-   **AI/ML**: LangChain, Ollama (Local LLM), Pinecone (Vector DB)

## 📂 Project Structure

```
.
├── backend/    # FastAPI application
└── frontend/   # Next.js application
```

## ⚡ Getting Started

### Prerequisites

-   Python 3.10+
-   Node.js 18+
-   [Ollama](https://ollama.com/) installed and running (`ollama serve`)
-   A Pinecone API Key

### Backend Setup

```bash
cd backend
pip install -r requirements.txt
uvicorn main:app --reload
```

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```
