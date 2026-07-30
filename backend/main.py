from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

from gemini import call_gemini
from openrouter import call_openrouter

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

class PromptRequest(BaseModel):
    prompt: str

@app.get("/")
def home():
    return {"message": "AI Compare Backend is running!"}

@app.post("/generate")
def generate(request: PromptRequest):

    print("Prompt received:", repr(request.prompt))

    gemini_response = call_gemini(request.prompt)

    llama = call_openrouter(
        "meta-llama/llama-3.3-70b-instruct",
        request.prompt
    )

    deepseek = call_openrouter(
        "deepseek/deepseek-chat-v3",
        request.prompt
    )

    return {
        "gemini": gemini_response,
        "llama": llama,
        "deepseek": deepseek,
        
    }