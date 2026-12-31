from contextlib import asynccontextmanager
from fastapi import FastAPI, HTTPException, Query, Request
from fastapi.middleware.cors import CORSMiddleware
from app.config import CORS_ORIGINS, DATASET_PATH
from app.services.data_loader import load_dataset
from app.services.processor import process
from app.services.story_engine import build_story
from typing import Literal
import json

@asynccontextmanager
async def lifespan(app: FastAPI):
    app.state.dataset = load_dataset(DATASET_PATH)
    app.state.processed = process(app.state.dataset)
    app.state.story = build_story(app.state.dataset, app.state.processed)
    yield

app = FastAPI(title="FileSure independent assignment demo", version="0.1.0", lifespan=lifespan)
app.add_middleware(CORSMiddleware, allow_origins=CORS_ORIGINS, allow_methods=["GET"], allow_headers=["*"])

@app.get("/api/health")
def health(request: Request):
    dataset = request.app.state.dataset
    return {"status": "ok", "dataset_status": dataset.status, "dataset_available": dataset.status in ("available", "empty"), "message": dataset.message}

@app.get("/api/filings")
def filings(request: Request, page: int = Query(1, ge=1), page_size: int = Query(25, ge=1, le=100),
            search: str = Query("", max_length=200), financial_year: str | None = None,
            category: str | None = None, status: Literal["accepted", "duplicate", "excluded", "issues"] | None = None,
            sort: Literal["source", "date_asc", "date_desc"] = "source"):
    processed = require_dataset(request)
    records = processed["records"]
    if search.strip():
        needle = search.strip().casefold()
        records = [r for r in records if needle in json.dumps(r["original"], ensure_ascii=False).casefold()]
    if financial_year:
        records = [r for r in records if (r["normalized"] or {}).get("financial_year") == financial_year]
    if category:
        records = [r for r in records if (r["normalized"] or {}).get("form") == category]
    if status:
        records = [r for r in records if r["issues"]] if status == "issues" else [r for r in records if r["validation_status"] == status]
    if sort != "source":
        known = [r for r in records if (r["normalized"] or {}).get("filed")]
        missing = [r for r in records if not (r["normalized"] or {}).get("filed")]
        records = sorted(known, key=lambda r: (r["normalized"]["filed"], r["source_index"]), reverse=sort == "date_desc") + missing
    start = (page - 1) * page_size
    return {"items": records[start:start + page_size], "total": len(records), "page": page, "page_size": page_size}

@app.get("/api/filings/{record_id}")
def filing(record_id: str, request: Request):
    dataset = request.app.state.dataset
    if dataset.status not in ("available", "empty"):
        raise HTTPException(503, detail={"code": "dataset_unavailable", "message": dataset.message})
    # IDs encode the immutable source position, allowing constant-time lookup.
    try:
        index = int(record_id.removeprefix("record-")) - 1
        record = dataset.records[index] if index >= 0 else None
    except (ValueError, IndexError):
        record = None
    if record is None or record.record_id != record_id:
        raise HTTPException(404, detail="Record not found")
    return request.app.state.processed["records_by_id"][record_id]


def require_dataset(request: Request):
    dataset = request.app.state.dataset
    if dataset.status not in ("available", "empty"):
        raise HTTPException(503, detail={"code": "dataset_unavailable", "message": dataset.message})
    return request.app.state.processed


@app.get("/api/financials")
def financials(request: Request):
    return require_dataset(request)["financials"]


@app.get("/api/data-quality")
def data_quality(request: Request):
    return require_dataset(request)["data_quality"]


@app.get("/api/company/story")
def company_story(request: Request):
    processed = require_dataset(request)
    return {**request.app.state.story, "financials": processed["financials"], "data_quality": processed["data_quality"],
            "featured_filings": [r for r in processed["records"] if r["validation_status"] == "accepted"][-5:],
            "filters": {"financial_years": sorted({r["normalized"]["financial_year"] for r in processed["records"] if r["normalized"] and isinstance(r["normalized"].get("financial_year"), str)}),
                        "categories": sorted({r["normalized"]["form"] for r in processed["records"] if r["normalized"]})}}


@app.get("/api/company")
def company(request: Request):
    require_dataset(request)
    return request.app.state.story["company"]


@app.get("/api/company/summary")
def summary(request: Request):
    require_dataset(request)
    return {"items": request.app.state.story["summary"]}


@app.get("/api/timeline")
def timeline(request: Request):
    require_dataset(request)
    return {"items": request.app.state.story["timeline"]}


@app.get("/api/insights")
def insights(request: Request):
    require_dataset(request)
    return {"items": request.app.state.story["insights"]}
