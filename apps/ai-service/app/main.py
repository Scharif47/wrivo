from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.routers import generate, embed, evaluate
from app.utils.logging import setup_logging

setup_logging()

app = FastAPI(
    title="Wrivo AI Service",
    description="Internal AI pipeline service for Wrivo",
    version="0.1.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(generate.router, prefix="/generate", tags=["generate"])
app.include_router(embed.router, prefix="/embed", tags=["embed"])
app.include_router(evaluate.router, prefix="/evaluate", tags=["evaluate"])


@app.get("/health")
async def health_check():
    return {"status": "ok"}