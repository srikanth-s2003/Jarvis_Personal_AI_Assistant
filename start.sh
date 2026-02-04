#!/bin/bash

# Function to kill background processes on exit
cleanup() {
    echo "Shutting down Jarvis..."
    kill $(jobs -p)
    exit
}

trap cleanup SIGINT SIGTERM

echo "🚀 Starting Jarvis Personal Assistant..."

# Check if Ollama is running
if ! pgrep -x "ollama" > /dev/null; then
    echo "⚠️  Ollama does not appear to be running. Please start it with 'ollama serve' in another terminal."
    echo "   (Or ensure the app works if you are using a remote LLM)"
    read -p "   Press Enter to continue anyway, or Ctrl+C to abort..."
fi

# Start Backend
echo "🐍 Starting Backend..."
cd backend
python3 -m venv venv
source venv/bin/activate
uvicorn main:app --reload --port 8000 &
BACKEND_PID=$!
cd ..

# Start Frontend
echo "⚛️  Starting Frontend..."
cd frontend
npm run dev &
FRONTEND_PID=$!
cd ..

echo "✅ Jarvis is running at http://localhost:3000"
echo "   Backend API at http://localhost:8000"

wait
