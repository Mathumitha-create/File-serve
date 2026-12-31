from pydantic import ValidationError
from app.models.filing import FilingIdentity
from app.utils.dates import parse_date, fiscal_start
from app.utils.currency import UNIT_FACTORS, decimal_value, exact


def issue(record, kind, field, reason, handling, effect, status="open"):
    original = record["original"]
    return {"issue_id": f'{record["record_id"]}:{kind}:{field}', "record_id": record["record_id"],
            "type": kind, "field": field, "original_value": original.get(field) if isinstance(original, dict) else original,
            "reason": reason, "handling": handling, "calculation_effect": effect, "resolution_status": status}


def normalize(source):
    record = {"record_id": source.record_id, "source_index": source.source_index, "original": source.original,
              "normalized": None, "validation_status": "accepted", "financial_eligible": False, "issues": []}
    raw = source.original
    try:
        identity = FilingIdentity.model_validate(raw)
    except ValidationError:
        record["validation_status"] = "excluded"
        record["issues"].append(issue(record, "invalid_structure", "id/form", "Record requires non-empty string id and form.",
            "Preserve original and exclude structurally invalid record.", "Excluded from story and calculations."))
        return record
    date = parse_date(raw.get("filed"))
    normalized = {"id": identity.id, "form": identity.form, "filed": date, "financial_year": raw.get("financial_year") if isinstance(raw.get("financial_year"), str) else None,
                  "revenue_inr": None, "profit_inr": None}
    record["normalized"] = normalized
    if date is None:
        record["issues"].append(issue(record, "invalid_date", "filed", "Missing or unsupported/invalid filing date.",
            "Keep filing; omit from chronological timeline.", "Does not invalidate otherwise supported financial values."))
    elif date != raw.get("filed"):
        record["issues"].append(issue(record, "date_format", "filed", "Day/month/year date needs ISO normalization.",
            f"Normalize to {date}; retain original.", "None.", "resolved"))
    if identity.form == "Accounts":
        if fiscal_start(raw.get("financial_year")) is None:
            normalized["financial_year"] = None
            record["issues"].append(issue(record, "invalid_period", "financial_year", "Missing or invalid financial year.",
                "Exclude from period calculations.", "Financial values cannot be assigned to a reporting period."))
        factor = UNIT_FACTORS.get(raw.get("unit")) if isinstance(raw.get("unit"), str) else None
        if factor is None:
            record["issues"].append(issue(record, "unknown_unit", "unit", "Missing or unsupported currency unit.",
                "Preserve raw values without guessing units.", "Exclude amounts from calculations."))
        for field in ("revenue", "profit"):
            value = decimal_value(raw.get(field))
            if value is None:
                record["issues"].append(issue(record, "missing_value" if raw.get(field) is None else "invalid_value", field,
                    "No finite numeric value available.", "Represent as unavailable; never substitute zero.", f"Exclude affected {field} calculations."))
            elif factor is not None:
                normalized[f"{field}_inr"] = exact(value * factor)
        record["financial_eligible"] = normalized["financial_year"] is not None and factor is not None
    return record
