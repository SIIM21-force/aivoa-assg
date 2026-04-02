from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

import models
from database import engine

from routers import hcp, chat

# Create all database tables based on models
models.Base.metadata.create_all(bind=engine)

app = FastAPI(title="Avimo CRM API")

# Allow CORS for the local React frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # In production, restrict to localhost:5173 or your domain!
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(hcp.router)
app.include_router(chat.router)

@app.get("/")
def read_root():
    return {"message": "Welcome to Avimo CRM API"}
