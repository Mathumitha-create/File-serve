"""Documented selection rules; originals are never overwritten."""
from collections import defaultdict
from decimal import Decimal
import json
from app.services.normalizer import issue
from app.utils.dates import fiscal_start, fiscal_label


def detect(records):
    dataset_issues = []
    identities = {}
    groups = defaultdict(list)
    dates = []
    for record in records:
        n = record["normalized"]
        if n is None:
            continue
        canonical = dict(record["original"])
        # Identity AND complete content must match after supported date normalization.
        canonical["filed"] = n["filed"] if n["filed"] is not None else canonical.get("filed")
        key = json.dumps(canonical, sort_keys=True, ensure_ascii=False)
        if key in identities:
            record["validation_status"] = "duplicate"
            record["financial_eligible"] = False
            record["duplicate_of"] = identities[key]
            record["issues"].append(issue(record, "duplicate", "id", "Same identity and content after date normalization.",
                f"Keep {identities[key]} as canonical; preserve both originals.", "Duplicate excluded from calculations and timeline.", "resolved"))
            continue
        identities[key] = record["record_id"]
        if n["filed"]:
            dates.append(n["filed"])
        if record["financial_eligible"]:
            groups[n["financial_year"]].append(record)
    if dates != sorted(dates):
        dataset_issues.append({"type": "source_order", "reason": "Source is not ordered by filing date.",
            "handling": "Sort a separate timeline; keep original positions unchanged.", "resolution_status": "resolved"})
    for year, group in groups.items():
        if len(group) < 2:
            continue
        revisions = [r for r in group if str(r["original"].get("note", "")).strip().casefold() == "revised" and r["normalized"]["filed"]]
        dated = [r for r in group if r["normalized"]["filed"]]
        latest = max((r["normalized"]["filed"] for r in dated), default=None)
        winners = [r for r in revisions if r["normalized"]["filed"] == latest]
        # Never infer revision merely from a later date. All dates must be known.
        winner = winners[0] if len(winners) == 1 and len(dated) == len(group) else None
        for record in group:
            record["financial_eligible"] = record is winner
            record["financial_selection"] = "selected_revision" if record is winner else "superseded" if winner else "unresolved_conflict"
            record["issues"].append(issue(record, "revised_accounts" if winner else "financial_conflict", "financial_year",
                f"Multiple distinct accounts filings cover FY {year}.",
                f'Use explicitly marked latest revision {winner["record_id"]}; retain earlier accounts.' if winner else "No supported unique selection; exclude all accounts for this period.",
                "Only selected revision contributes." if winner else "All values for affected period unavailable.", "resolved" if winner else "open"))
    years = sorted(fiscal_start(year) for year in groups)
    if years:
        missing = [fiscal_label(y) for y in range(years[0], years[-1] + 1) if y not in years]
        if missing:
            dataset_issues.append({"type": "missing_period", "periods": missing, "reason": "No eligible accounts supplied for these reporting periods.",
                "handling": "Show gaps; do not interpolate or calculate YoY growth across them.", "resolution_status": "open"})
    registrations = defaultdict(list)
    for r in records:
        n = r["normalized"]
        if n and n["form"] == "Loan registered" and n["filed"]:
            registrations[(str(r["original"].get("lender")), str(r["original"].get("amount_inr")))].append(n["filed"])
    for r in records:
        n = r["normalized"]
        if n and n["form"] == "Loan repaid" and n["filed"]:
            related = registrations.get((str(r["original"].get("lender")), str(r["original"].get("amount_inr"))), [])
            if related and n["filed"] < min(related):
                r["issues"].append(issue(r, "chronology_review", "filed", "Repayment predates the supplied registration with matching lender and amount; no loan identifier proves linkage.",
                    "Keep both events at recorded dates; do not infer a corrected date or loan balance.", "No balance or repayment conclusion calculated."))
    return dataset_issues
