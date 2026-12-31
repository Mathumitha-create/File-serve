from app.services.normalizer import normalize, issue
from app.services.anomaly_detector import detect
from app.services.financial_engine import calculate
from app.utils.currency import decimal_value


def process(dataset):
    records = [normalize(r) for r in dataset.records]
    dataset_issues = detect(records)
    financials = calculate(records)
    indexed = {r["record_id"]: r for r in records}
    for row in financials["years"]:
        growth = decimal_value(row["revenue_growth_pct"])
        if growth is not None and (growth <= -90 or growth >= 1000):
            r = indexed[row["source_record_id"]]
            r["issues"].append(issue(r, "magnitude_review", "unit",
                "Consecutive-year revenue falls at least 90% or grows at least 1,000%; this is a review heuristic, not proof of error.",
                "Retain explicitly supplied unit and amount. Do not silently change lakhs to crores.",
                "Calculated comparison is retained with a review caveat."))
            row["comparison_caveat"] = "Large change; supplied units retained. Verify with original accounts."
    issues = [i for r in records for i in r["issues"]]
    duplicates = sum(r["validation_status"] == "duplicate" for r in records)
    invalid = sum(r["validation_status"] == "excluded" for r in records)
    stats = {"total_original_records": len(records), "accepted_records": len(records) - duplicates - invalid,
        "excluded_records": duplicates + invalid, "duplicate_records": duplicates, "invalid_records": invalid,
        "records_with_issues": sum(bool(r["issues"]) for r in records),
        "incomplete_records": sum(any(i["type"] in ("missing_value", "invalid_period", "invalid_date", "unknown_unit") for i in r["issues"]) for r in records),
        "record_issue_count": len(issues), "dataset_issue_count": len(dataset_issues),
        "unresolved_conflict_periods": len({r["normalized"]["financial_year"] for r in records if r.get("financial_selection") == "unresolved_conflict"}),
        "selected_financial_records": sum(r["financial_eligible"] for r in records)}
    quality = {"statistics": stats, "definitions": {
        "accepted_records": "Structurally valid, distinct records; may include review issues and historical superseded accounts.",
        "excluded_records": "Duplicate plus structurally invalid records; total = accepted + excluded.",
        "incomplete_records": "Records missing a required date, accounts period, unit, or financial amount. Unreported company metadata is separate.",
        "issue_counts": "Issue counts can overlap on records. Dataset-level issues are counted separately.",
        "unresolved_conflict_periods": "Distinct accounts periods with no supported unique filing selection."},
        "issues": issues, "dataset_issues": dataset_issues, "source_sha256": dataset.fingerprint}
    return {"records": records, "records_by_id": indexed, "financials": financials, "data_quality": quality}
