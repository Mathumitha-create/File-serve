import os
from pathlib import Path

DATASET_PATH = Path(os.getenv("DATASET_PATH", str(Path(__file__).parent / "data" / "filings.json")))
CORS_ORIGINS = [origin.strip() for origin in os.getenv("CORS_ORIGINS", "http://localhost:5173,https://frontend-vert-iota-wuqbqzaixd.vercel.app").split(",") if origin.strip()]
