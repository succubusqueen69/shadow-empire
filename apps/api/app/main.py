from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.core.config import settings
from app.routers.health import router as health_router
from app.routers.watchlists import router as watchlists_router
from app.routers.wallets import router as wallets_router
from app.routers.alerts import router as alerts_router
from app.routers.paper import router as paper_router
from app.routers.briefings import router as briefings_router

app = FastAPI(title=settings.app_name)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[origin.strip() for origin in settings.cors_origins.split(",")],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(health_router)
app.include_router(watchlists_router)
app.include_router(wallets_router)
app.include_router(alerts_router)
app.include_router(paper_router)
app.include_router(briefings_router)