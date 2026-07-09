from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.database.base import Base
from app.database.connection import engine
from app.api.chat import router as chat_router

import app.models

Base.metadata.create_all(bind=engine)

app = FastAPI(title="MediConnect AI CRM")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
app.include_router(chat_router)


@app.get("/")
def health():
    return {
        "status": "running",
        "project": "MediConnect AI CRM"
    }