from datetime import datetime
import re


def parse_date(value):
    if not isinstance(value, str):
        return None
    for pattern, fmt in ((r"\d{4}-\d{2}-\d{2}", "%Y-%m-%d"), (r"\d{2}/\d{2}/\d{4}", "%d/%m/%Y")):
        if re.fullmatch(pattern, value):
            try:
                return datetime.strptime(value, fmt).date().isoformat()
            except ValueError:
                return None
    return None


def fiscal_start(value):
    if not isinstance(value, str) or not re.fullmatch(r"\d{4}-\d{2}", value):
        return None
    start = int(value[:4])
    return start if int(value[-2:]) == (start + 1) % 100 else None


def fiscal_label(start):
    return f"{start}-{(start + 1) % 100:02d}"
