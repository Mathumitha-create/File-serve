import json
from app.services.data_loader import load_dataset

def test_missing(tmp_path):
    assert load_dataset(tmp_path / "missing.json").status == "missing"

def test_empty(tmp_path):
    path = tmp_path / "data.json"
    path.write_text("[]")
    assert load_dataset(path).status == "empty"

def test_malformed_and_envelope(tmp_path):
    path = tmp_path / "data.json"
    for value in ("{broken", '{}', 'null'):
        path.write_text(value)
        assert load_dataset(path).status == "invalid"

def test_preserves_every_record_and_source(tmp_path):
    path = tmp_path / "data.json"
    content = b'[{"profit": 0}, null, {"profit": -12}, {"profit": 0}]'
    path.write_bytes(content)
    first = load_dataset(path)
    assert len(first.records) == 4
    assert first.records[1].original is None
    assert first.records[0].original["profit"] == 0
    assert first.records[2].original["profit"] == -12
    assert first.records[0].record_id != first.records[3].record_id
    assert first == load_dataset(path)
    assert path.read_bytes() == content

def test_large_source(tmp_path):
    path = tmp_path / "data.json"
    path.write_text(json.dumps([{"id": i} for i in range(20000)]))
    result = load_dataset(path)
    assert len(result.records) == 20000
    assert result.records[-1].source_index == 19999
