"""Read source bytes without changing them; retain every original record."""
from dataclasses import dataclass
from hashlib import sha256
import json
from pathlib import Path
from typing import Any, Literal

@dataclass(frozen=True)
class SourceRecord:
    record_id: str
    source_index: int
    original: Any

@dataclass(frozen=True)
class Dataset:
    status: Literal["available", "empty", "missing", "invalid"]
    records: tuple[SourceRecord, ...] = ()
    fingerprint: str | None = None
    message: str = ""
    company: str | None = None
    disclosure: str | None = None

def load_dataset(path: Path) -> Dataset:
    try:
        raw = path.read_bytes()
    except FileNotFoundError:
        return Dataset("missing", message="The original filings.json has not been supplied.")
    except OSError:
        return Dataset("invalid", message="The dataset could not be read.")
    fingerprint = sha256(raw).hexdigest()
    try:
        value = json.loads(raw)
    except (ValueError, UnicodeDecodeError):
        return Dataset("invalid", fingerprint=fingerprint, message="The source is not valid UTF-8 JSON.")
    company = disclosure = None
    if isinstance(value, dict) and isinstance(value.get("filings"), list):
        company = value.get("company") if isinstance(value.get("company"), str) else None
        disclosure = value.get("note") if isinstance(value.get("note"), str) else None
        value = value["filings"]
    if not isinstance(value, list):
        return Dataset("invalid", fingerprint=fingerprint, message="Expected an array or an object containing a filings array.")
    records = tuple(SourceRecord(f"record-{i + 1:06d}", i, item) for i, item in enumerate(value))
    return Dataset("available" if records else "empty", records, fingerprint,
                   "Source loaded." if records else "The supplied dataset contains no records.", company, disclosure)
