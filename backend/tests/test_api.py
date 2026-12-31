from fastapi.testclient import TestClient
import app.main as main


def test_missing_dataset(tmp_path, monkeypatch):
    monkeypatch.setattr(main, "DATASET_PATH", tmp_path / "missing.json")
    with TestClient(main.app) as client:
        assert client.get("/api/health").json()["dataset_status"] == "missing"
        assert client.get("/api/filings").status_code == 503
        assert client.get("/api/filings/record-000001").status_code == 503


def test_pagination_and_lookup(tmp_path, monkeypatch):
    source = tmp_path / "filings.json"
    source.write_text('[{"id": 1}, {"id": 2}, null]')
    monkeypatch.setattr(main, "DATASET_PATH", source)
    with TestClient(main.app) as client:
        response = client.get("/api/filings?page=2&page_size=2")
        assert response.status_code == 200
        assert response.json()["total"] == 3
        assert response.json()["items"][0]["record_id"] == "record-000003"
        assert client.get("/api/filings/record-000002").json()["original"] == {"id": 2}
        for identifier in ("unknown", "record-000000", "record-999999", "2"):
            assert client.get(f"/api/filings/{identifier}").status_code == 404
        assert client.get("/api/filings?page=0").status_code == 422
        assert client.get("/api/filings?page_size=101").status_code == 422


def test_actual_financials_and_quality(monkeypatch):
    from pathlib import Path
    source = Path(__file__).parents[1] / "app/data/filings.json"
    monkeypatch.setattr(main, "DATASET_PATH", source)
    with TestClient(main.app) as client:
        financials = client.get("/api/financials")
        assert financials.status_code == 200
        assert financials.json()["latest"]["revenue_inr"] == "112460000.0"
        quality = client.get("/api/data-quality").json()
        assert quality["statistics"]["duplicate_records"] == 1
        assert client.get("/api/filings/record-000008").json()["validation_status"] == "duplicate"
        original = client.get("/api/filings/record-000007").json()
        assert original["original"]["filed"] == "29/10/2019"
        assert original["normalized"]["filed"] == "2019-10-29"


def test_story_and_explorer_filters(monkeypatch):
    from pathlib import Path
    monkeypatch.setattr(main, "DATASET_PATH", Path(__file__).parents[1] / "app/data/filings.json")
    with TestClient(main.app) as client:
        story = client.get("/api/company/story")
        assert story.status_code == 200
        data = story.json()
        assert data["company"]["name"] == "Tarangini Packaging Private Limited"
        assert data["company"]["directors_from_records"] == ["Meera Joshi", "Farah Khan"]
        assert data["company"]["cin"] is None
        events = [event for year in data["timeline"] for event in year["events"]]
        assert len(events) == 18
        assert [e["filed"] for e in events] == sorted(e["filed"] for e in events)
        assert sum(e["filing_id"] == "S1081" for e in events) == 1
        assert all(ref in {r["record_id"] for r in main.app.state.processed["records"]} for item in data["insights"] for ref in item["record_ids"])
        for endpoint in ("company", "company/summary", "timeline", "insights"):
            assert client.get(f"/api/{endpoint}").status_code == 200
        duplicate = client.get("/api/filings?status=duplicate").json()
        assert duplicate["total"] == 1
        assert client.get("/api/filings?search=S1081").json()["total"] == 2
        accounts = client.get("/api/filings?financial_year=2021-22&category=Accounts&sort=date_desc").json()
        assert accounts["total"] == 2
        assert accounts["items"][0]["normalized"]["id"] == "S1171"
        assert client.get("/api/filings?status=issues").json()["total"] == 7
        assert client.get("/api/filings?search=does-not-exist").json()["total"] == 0
        assert client.get("/api/filings?sort=unsupported").status_code == 422


def test_empty_and_invalid_story(tmp_path, monkeypatch):
    source = tmp_path / "source.json"
    monkeypatch.setattr(main, "DATASET_PATH", source)
    source.write_text('{"company":"Empty", "filings":[]}')
    with TestClient(main.app) as client:
        assert client.get("/api/company/story").json()["company"]["total_original_filings"] == 0
    source.write_text('{"filings":"not an array"}')
    with TestClient(main.app) as client:
        assert client.get("/api/company/story").status_code == 503
