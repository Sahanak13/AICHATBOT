# Student AI Chatbot

A beginner-friendly full-stack chatbot for student queries powered by OpenAI API.

## Features

- Clean chat UI with WhatsApp-style bubbles
- Dark mode support
- Typing animation and real-time conversation flow
- Backend `/chat` endpoint with Flask
- OpenAI GPT integration with prompt engineering for academic answers
- Chat history stored in SQLite
- Error handling for API failures

## Project Structure

- `frontend/` - HTML, CSS, JavaScript user interface
- `backend/` - Flask backend and SQLite chat storage
- `requirements.txt` - Python dependencies
- `.env.example` - environment variable template

## Setup

1. Copy the environment file:
   ```bash
   cp .env.example .env
   ```

2. Open `.env` and add your OpenAI API key:
   ```env
   OPENAI_API_KEY=your_openai_api_key_here
   ```

3. Install dependencies:
   ```bash
   python3 -m pip install -r requirements.txt
   ```

4. Run the backend server:
   ```bash
   python backend/app.py
   ```

5. Open your browser and go to:
   ```text
   http://127.0.0.1:5000
   ```

## Notes

- The app loads chat history from `backend/chat_history.db`.
- Do not commit `.env`; it is excluded by `.gitignore`.
- Use simple student questions like "Explain DBMS", "What is OS?", or "Give Java program example".

## Troubleshooting

- If you see `OPENAI_API_KEY not found`, ensure `.env` exists and contains `OPENAI_API_KEY`.
- If the chat does not respond, check the Flask logs for API errors.
