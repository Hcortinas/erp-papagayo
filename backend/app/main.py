from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.api.endpoints import auth, rrhh
from app.core.database import Base, engine

# Crear tablas al iniciar (en producción usar Alembic únicamente)
Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="ERP Papagayo",
    description="Sistema de gestión institucional — Museo Interactivo Papagayo",
    version="0.1.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth.router)
app.include_router(rrhh.router)


@app.get("/")
def root():
    return {
        "sistema": "ERP Papagayo",
        "version": "0.1.0",
        "docs": "/docs",
    }


@app.get("/health")
def health():
    return {"status": "ok"}
