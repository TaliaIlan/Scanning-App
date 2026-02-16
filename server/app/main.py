from fastapi import FastAPI
from app.routes import scanning_routes
from app.config.setup_consts import ORIGINS
from fastapi.middleware.cors import CORSMiddleware
from app.services.setup_tools import ensure_httpx_installed

app = FastAPI()


@app.on_event("startup")
async def startup_event():
    ensure_httpx_installed()
    print("Start Server")


app.include_router(scanning_routes.router, prefix="/api")


app.add_middleware(
    CORSMiddleware,
    allow_origins=ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
