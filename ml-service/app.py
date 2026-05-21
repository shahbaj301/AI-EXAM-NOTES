from fastapi import FastAPI
from pydantic import BaseModel
from typing import List, Optional
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(
    title="ML Recommendation Service",
    description="ML service for personalized learning recommendations",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class QuizData(BaseModel):
    accuracy: float
    correctAnswers: int
    wrongAnswers: int
    totalQuestions: int
    timeTaken: int
    attemptsCount: Optional[int] = 1
    difficulty: str
    wrongTopics: List[str] = []
    topic: str
    subject: Optional[str] = "General"


@app.get("/")
def home():
    return {
        "success": True,
        "message": "ML Recommendation Service is running"
    }


@app.post("/predict")
def predict_learning_recommendation(data: QuizData):
    accuracy = data.accuracy
    wrong_topics_text = ", ".join(data.wrongTopics) if data.wrongTopics else "No major weak topic"

    if accuracy < 40:
        learning_level = "Weak"
        recommended_action = f"Revise basic concepts of {data.topic}"
        next_difficulty = "Easy"
        weakness_probability = 85
        exam_readiness = 35

    elif accuracy < 70:
        learning_level = "Moderate"
        recommended_action = f"Practice more questions on {wrong_topics_text}"
        next_difficulty = "Medium"
        weakness_probability = 60
        exam_readiness = 65

    else:
        learning_level = "Strong"
        recommended_action = f"Attempt advanced quiz on {data.topic}"
        next_difficulty = "Hard"
        weakness_probability = 25
        exam_readiness = 85

    suggested_steps = [
        f"Revise notes on {data.topic}",
        f"Focus on weak topics: {wrong_topics_text}",
        f"Attempt {next_difficulty} level quiz",
        "Track your progress from dashboard"
    ]

    return {
        "success": True,
        "learningLevel": learning_level,
        "recommendedAction": recommended_action,
        "nextDifficulty": next_difficulty,
        "weaknessProbability": weakness_probability,
        "examReadiness": exam_readiness,
        "suggestedSteps": suggested_steps
    }