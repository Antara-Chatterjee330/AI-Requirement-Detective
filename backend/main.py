
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from analyzer import analyze_requirements

# Create FastAPI application
app = FastAPI(
    title="AI Requirement Detective",
    description="AI-powered software requirement analysis",
    version="1.0"
)

# Allow React frontend to communicate with backend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"]
)


# Request data format
class ProjectRequest(BaseModel):
    description: str


# Home endpoint
@app.get("/")
def home():
    return {
        "message": "AI Requirement Detective Backend Running!"
    }


# Health check endpoint
@app.get("/health")
def health():
    return {
        "status": "healthy"
    }


# Main analysis endpoint
@app.post("/api/analyze")
def analyze_project(request: ProjectRequest):

    if not request.description.strip():
        raise HTTPException(
            status_code=400,
            detail="Project description cannot be empty."
        )

    result = analyze_requirements(request.description)

    return result
