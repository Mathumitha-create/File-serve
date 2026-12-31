from decimal import Decimal
from app.utils.currency import decimal_value, percentage, exact
from app.utils.dates import fiscal_start, fiscal_label


def calculate(records):
    selected = {r["normalized"]["financial_year"]: r for r in records if r["financial_eligible"]}
    all_years = [fiscal_start(r["normalized"]["financial_year"]) for r in records
                 if r["normalized"] and r["normalized"]["form"] == "Accounts"
                 and fiscal_start(r["normalized"]["financial_year"]) is not None]
    rows = []
    for year in range(min(all_years), max(all_years) + 1) if all_years else []:
        label = fiscal_label(year)
        r = selected.get(label)
        n = r["normalized"] if r else {}
        revenue, profit = decimal_value(n.get("revenue_inr")), decimal_value(n.get("profit_inr"))
        previous = decimal_value(rows[-1]["revenue_inr"]) if rows else None
        growth = percentage(revenue - previous, previous) if revenue is not None and previous is not None and previous > 0 else None
        rows.append({"financial_year": label, "revenue_inr": exact(revenue), "profit_inr": exact(profit),
                     "profit_margin_pct": exact(percentage(profit, revenue)), "revenue_growth_pct": exact(growth),
                     "source_record_id": r["record_id"] if r else None,
                     "status": "available" if r else "unavailable"})
    available = [r for r in rows if r["source_record_id"]]
    revenues = [r for r in available if r["revenue_inr"] is not None]
    latest = available[-1] if available else None
    peak = max(revenues, key=lambda r: Decimal(r["revenue_inr"])) if revenues else None
    return {"currency": "INR", "precision": "Decimal values serialized as strings; display rounding only.",
            "years": rows, "latest": latest, "highest_revenue": peak}
