"""Deterministic, source-linked storytelling; no external generation."""
from collections import defaultdict
from app.utils.currency import decimal_value


def build_story(dataset, processed):
    records = [r for r in processed["records"] if r["validation_status"] == "accepted" and r["normalized"]]
    chronological = sorted((r for r in records if r["normalized"]["filed"]),
                           key=lambda r: (r["normalized"]["filed"], r["source_index"]))
    incorporation = next((r for r in chronological if r["normalized"]["form"] == "Incorporation"), None)
    directors = []
    if incorporation:
        names = incorporation["original"].get("directors")
        directors = [name for name in names if isinstance(name, str)] if isinstance(names, list) else []
    for r in chronological:
        raw, form = r["original"], r["normalized"]["form"]
        if form == "Director left" and raw.get("name") in directors:
            directors.remove(raw["name"])
        elif form == "Director joined" and isinstance(raw.get("name"), str) and raw["name"] not in directors:
            directors.append(raw["name"])
    latest = processed["financials"]["latest"]
    company = {"name": dataset.company, "disclosure": dataset.disclosure,
               "incorporation_date": incorporation["normalized"]["filed"] if incorporation else None,
               "incorporation_source": incorporation["record_id"] if incorporation else None,
               "cin": None, "status": None, "category": None, "directors_from_records": directors,
               "directors_caveat": "Reconstructed from supplied events; current statutory status is not independently verified.",
               "latest_financial_year": latest["financial_year"] if latest else None,
               "total_original_filings": len(dataset.records)}
    grouped = defaultdict(list)
    for r in chronological:
        n, raw = r["normalized"], r["original"]
        form = n["form"]
        descriptions = {
            "Incorporation": "The supplied incorporation record marks the beginning of the company story.",
            "Share allotment": "A share allotment is recorded. It does not by itself establish business expansion.",
            "Loan registered": "A loan registration is recorded; this is not an independently verified outstanding balance.",
            "Loan repaid": "A loan repayment is recorded. Its date needs review against the supplied registration.",
            "Director joined": f'{raw.get("name", "A director")} joined, according to the supplied record.',
            "Director left": f'{raw.get("name", "A director")} left, according to the supplied record.',
            "Accounts": f'Accounts filed for FY {n.get("financial_year") or "unavailable"}. Filing date and reporting period are distinct.',
            "Annual return": f'Annual return filed for FY {n.get("financial_year") or "unavailable"}.',
        }
        grouped[n["filed"][:4]].append({"record_id": r["record_id"], "filing_id": n["id"], "form": form,
            "filed": n["filed"], "financial_year": n["financial_year"], "description": descriptions.get(form, "Recorded filing event."),
            "has_issues": bool(r["issues"]), "financial_selection": r.get("financial_selection")})
    summary = []
    if incorporation:
        summary.append({"title": "A recorded beginning", "text": f'{dataset.company or "The company"} has an incorporation record dated {incorporation["normalized"]["filed"]}.',
                        "record_ids": [incorporation["record_id"]]})
    allotment = next((r for r in chronological if r["normalized"]["form"] == "Share allotment"), None)
    if allotment:
        summary.append({"title": "Capital, then change", "text": "The records include a share allotment and later director changes. These are recorded milestones, not evidence of the reason for financial changes.",
                        "record_ids": [allotment["record_id"]] + [r["record_id"] for r in chronological if r["normalized"]["form"] in ("Director joined", "Director left")]})
    if latest:
        summary.append({"title": "The latest financial chapter", "text": f'FY {latest["financial_year"]} records revenue of INR {latest["revenue_inr"] or "unavailable"} and profit/loss of INR {latest["profit_inr"] or "unavailable"}. Comparisons require care: a missing year and unusually large revenue changes limit the story.',
                        "record_ids": [latest["source_record_id"]]})
    insights = []
    peak = processed["financials"]["highest_revenue"]
    if peak:
        insights.append({"title": "The strongest recorded top line", "text": "The highest revenue among the selected supplied accounts. This is a recorded peak, not a forecast.",
            "value_inr": peak["revenue_inr"], "period": peak["financial_year"], "tone": "positive", "record_ids": [peak["source_record_id"]]})
    losses = [r for r in processed["financials"]["years"] if decimal_value(r["profit_inr"]) is not None and decimal_value(r["profit_inr"]) < 0]
    if losses:
        insights.append({"title": "Profitability has not been linear", "text": "Losses are recorded in " + ", ".join("FY " + r["financial_year"] for r in losses) + ". The filings do not establish their causes.",
            "value_inr": losses[-1]["profit_inr"], "period": losses[-1]["financial_year"], "tone": "neutral", "record_ids": [r["source_record_id"] for r in losses]})
    reviewed = [r for r in processed["financials"]["years"] if r.get("comparison_caveat")]
    if reviewed:
        insights.append({"title": "A number worth a second look", "text": "Large revenue changes trigger a review. We retain the declared units rather than assuming an error or presenting the change as confirmed business growth.",
            "value_inr": None, "period": ", ".join(r["financial_year"] for r in reviewed), "tone": "warning", "record_ids": [r["source_record_id"] for r in reviewed]})
    return {"company": company, "summary": summary, "timeline": [{"year": year, "events": events} for year, events in sorted(grouped.items())], "insights": insights}
