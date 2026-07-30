# AI Compare

A simple web app that lets you compare responses from different AI models in one place.

Currently supported:
- Gemini
- Llama
- DeepSeek

## Built With

- HTML
- CSS
- JavaScript
- Python
- FastAPI
- Google Gemini API
- OpenRouter API

## Running the Project

1. Clone the repository

```bash
git clone https://github.com/tejabhanu2007-lab/AI-COMPARE.git
```

2. Go to the backend folder

```bash
cd backend
```

3. Install the required packages

```bash
pip install -r requirements.txt
```

4. Create a `.env` file

```env
GEMINI_API_KEY=your_gemini_api_key
OPENROUTER_API_KEY=your_openrouter_api_key
```

5. Start the backend

```bash
uvicorn main:app --reload
```

6. Open `frontend/index.html` in your browser.

## Why I Built This

I wanted a simple way to ask the same question to multiple AI models and compare their responses side by side without switching between different websites.

## Future Plans

- Better UI
- More AI models
- Chat history
- Dark/light theme
- Response comparison tools

---
Made by **Bhanu Teja**