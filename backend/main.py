from fastapi import FastAPI, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware
from pypdf import PdfReader
import random

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

skills_keywords = [
    "python",
    "react",
    "sql",
    "machine learning",
    "javascript",
    "api",
    "node",
    "fastapi",
    "html",
    "css",
]

@app.get("/")
def home():
    return {"message": "Backend running successfully"}

@app.post("/analyze")
async def analyze_resume(file: UploadFile = File(...)):
    contents = await file.read()

    with open("temp_resume.pdf", "wb") as f:
        f.write(contents)

    reader = PdfReader("temp_resume.pdf")

    text = ""

    for page in reader.pages:
        extracted = page.extract_text()

        if extracted:
            text += extracted.lower()

    matched_skills = []

    for skill in skills_keywords:
        if skill in text:
            matched_skills.append(skill)

    ats_score = min(len(matched_skills) * 10, 100)

    suggestions = []

    if "python" not in matched_skills:
        suggestions.append("Add Python projects and skills")

    if "react" not in matched_skills:
        suggestions.append("Mention frontend frameworks like React")

    if "machine learning" not in matched_skills:
        suggestions.append("Include machine learning experience")

    if len(suggestions) == 0:
        suggestions.append("Your resume looks strong for AI engineering roles")

    question_bank = [
        "Explain your most challenging project.",
        "What is the difference between frontend and backend?",
        "How does an API work?",
        "Explain overfitting in machine learning.",
        "What are React hooks?",
        "Explain REST APIs.",
        "What is FastAPI?",
        "Describe a debugging challenge you solved.",
    ]

    questions = random.sample(question_bank, 4)

    return {
        "ats_score": ats_score,
        "matched_skills": matched_skills,
        "suggestions": suggestions,
        "questions": questions,
    }