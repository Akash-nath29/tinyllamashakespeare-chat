from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from call_model import call_model

app = FastAPI(title="TinyLlama Shakespeare API")

# Enable CORS for frontend access
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class PromptRequest(BaseModel):
    prompt: str


class ModelResponse(BaseModel):
    response: str


@app.get("/")
def root():
    return {"message": "TinyLlama Shakespeare API is running!"}


@app.post("/generate", response_model=ModelResponse)
def generate_text(request: PromptRequest):
    """Generate Shakespeare-style text based on the prompt."""
    response = call_model(request.prompt)
    return ModelResponse(response=response)
