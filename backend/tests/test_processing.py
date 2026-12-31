from decimal import Decimal
from pathlib import Path
import json
import pytest
from app.services.data_loader import load_dataset
from app.services.processor import process
from app.utils.dates import parse_date
from app.utils.currency import decimal_value

SOURCE = Path(__file__).parents[1] / "app/data/filings.json"


def fixture_process(tmp_path, records):
    path = tmp_path / "input.json"
    path.write_text(json.dumps(records))
    return process(load_dataset(path))


def account(id="A", year="2022-23", revenue=100, profit=10, **extra):
    return dict(id=id, form="Accounts", filed="2024-01-01", financial_year=year,
                unit="rupees", revenue=revenue, profit=profit, **extra)


def test_actual_source():
    raw = SOURCE.read_bytes()
    dataset = load_dataset(SOURCE)
    result = process(dataset)
    assert dataset.company == "Tarangini Packaging Private Limited"
    assert result["data_quality"]["statistics"] == {
        "total_original_records": 19, "accepted_records": 18, "excluded_records": 1,
        "duplicate_records": 1, "invalid_records": 0, "records_with_issues": 7,
        "incomplete_records": 0, "record_issue_count": 7, "dataset_issue_count": 2,
        "unresolved_conflict_periods": 0, "selected_financial_records": 8}
    records = result["records"]
    assert records[7]["duplicate_of"] == records[6]["record_id"]
    assert records[6]["normalized"]["filed"] == "2019-10-29"
    assert records[12]["financial_selection"] == "superseded"
    assert records[13]["financial_selection"] == "selected_revision"
    years = {r["financial_year"]: r for r in result["financials"]["years"]}
    assert years["2016-17"]["revenue_inr"] == "1840000"
    assert years["2016-17"]["profit_inr"] == "-310000"
    assert years["2018-19"]["revenue_inr"] == "21470000.0"
    assert years["2020-21"]["revenue_inr"] is None
    assert years["2021-22"]["revenue_inr"] == "41290000.0"
    assert years["2021-22"]["revenue_growth_pct"] is None
    assert Decimal(years["2022-23"]["revenue_inr"]) == Decimal("63800000")
    assert Decimal(years["2023-24"]["revenue_inr"]) == Decimal("891000")
    assert Decimal(years["2024-25"]["revenue_inr"]) == Decimal("112460000")
    # Independent hand-calculation: (112460000 - 891000) / 891000 * 100.
    assert Decimal(years["2024-25"]["revenue_growth_pct"]) == Decimal(111569000) / Decimal(891000) * 100
    assert result["financials"]["highest_revenue"]["financial_year"] == "2024-25"
    assert SOURCE.read_bytes() == raw


def test_unknown_unit_and_invalid_amount(tmp_path):
    r = account(revenue="not a number")
    r["unit"] = "unknown"
    result = fixture_process(tmp_path, [r])
    assert result["financials"]["latest"] is None
    assert {i["type"] for i in result["data_quality"]["issues"]} == {"unknown_unit", "invalid_value"}


def test_unresolved_accounts_do_not_select_by_date_alone(tmp_path):
    first, second = account(), account(id="B", revenue=120)
    second["filed"] = "2024-02-01"
    result = fixture_process(tmp_path, [first, second])
    assert result["financials"]["latest"] is None
    assert result["data_quality"]["statistics"]["unresolved_conflict_periods"] == 1


def test_missing_zero_negative_and_negative_base(tmp_path):
    result = fixture_process(tmp_path, [account(year="2020-21", revenue=-10, profit=-2),
        account(id="B", year="2021-22", revenue=0, profit=-5),
        account(id="C", year="2022-23", revenue=100, profit=None)])
    a, b, c = result["financials"]["years"]
    assert a["profit_inr"] == "-2"
    assert b["revenue_inr"] == "0"
    assert b["profit_margin_pct"] is None
    assert b["revenue_growth_pct"] is None
    assert c["revenue_growth_pct"] is None
    assert c["profit_inr"] is None


def test_invalid_record_does_not_break_processing(tmp_path):
    result = fixture_process(tmp_path, [None, [], {"id": "x"}, account()])
    assert result["data_quality"]["statistics"]["invalid_records"] == 3
    assert result["financials"]["latest"]["revenue_inr"] == "100"


def test_empty_and_large_processing(tmp_path):
    empty = fixture_process(tmp_path, [])
    assert empty["financials"]["latest"] is None
    result = fixture_process(tmp_path, [dict(id=str(i), form="Annual return", filed="2024-01-01") for i in range(20000)])
    assert result["data_quality"]["statistics"]["accepted_records"] == 20000


@pytest.mark.parametrize("raw,expected", [("29/10/2019", "2019-10-29"), ("2024-02-30", None),
    ("2024-2-01", None), (None, None), ("2024-02-29", "2024-02-29")])
def test_dates(raw, expected):
    assert parse_date(raw) == expected


@pytest.mark.parametrize("value", [True, "NaN", "Infinity", {}, []])
def test_nonfinite_and_invalid_numbers(value):
    assert decimal_value(value) is None
