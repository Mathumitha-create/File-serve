# Phase 2 review — source analysis and financial processing

## Implemented

The source has been copied byte-for-byte to `backend/app/data/filings.json`. Both copies have SHA-256 `ba2e47f2f4185975d3f34483f1397baf8e0a6db06c57d84d1baddd862dadff1c`. Neither the Downloads original nor the copied original is rewritten by processing.

Added the actual object-envelope adapter, Pydantic structural validation, separate date and money normalization, issue detection, documented duplicate/revision selection, Decimal calculations, cached processing, and `/api/financials` and `/api/data-quality`. The original record endpoint now returns original and normalized values with associated issues.

## Confirmed findings and decisions

- 19 original records; 18 accepted distinct records, 1 excluded duplicate, 0 structurally invalid records. Accepted includes the earlier superseded accounts as historical evidence. Eight accounts records contribute to financial calculations.
- S1081 occurs twice with identical content after normalizing `29/10/2019` to `2019-10-29`. Keep the first source occurrence for calculations, preserve both originals.
- S1171 explicitly says `Revised` and has a later filing date than S1166 for FY 2021–22. Select S1171: revenue ₹41,290,000 and profit ₹2,980,000. Preserve S1166 as superseded evidence. For periods lacking a uniquely supported revision, exclude conflicting accounts rather than choosing a later date alone.
- No FY 2020–21 accounts are supplied. Include a gap and leave FY 2021–22 YoY revenue growth unavailable.
- Mixed declared units are rupees, lakhs, and crores. These are supported formats, not automatically errors. Normalize with exact Decimal factors 1, 100,000, and 10,000,000.
- S1239 explicitly declares lakhs: revenue ₹891,000, profit ₹77,000. Do not reinterpret as crores. Its sharp decline and the following year's sharp increase trigger a documented magnitude-review heuristic (decline ≥90% or increase ≥1,000%). This flags comparisons for review; it does not prove incorrect units or confirmed business risk.
- S1190 records repayment on 2019-06-30, before the 2020-01-20 registration in S1102 for the same lender and amount. No loan identifier proves the two events concern the same loan. Preserve the dates, flag the chronology for review, and do not infer a corrected date or outstanding balance.
- Source records are not chronologically sorted. Sort a separate timeline in the next phase, retaining source positions.
- Seven record-level issues affect seven records; two dataset-level issues describe source ordering and missing periods. Issue counts overlap with other classifications and should not be added to accepted/excluded totals.
- CIN, company status, company category, and office address are not provided. Do not infer them. Director names are available through incorporation and recorded join/leave events; these are not independent confirmation of current statutory status.

## Financial verification

FY 2022–23 revenue: 6.38 crores × 10,000,000 = ₹63,800,000.
FY 2023–24 revenue: 8.91 lakhs × 100,000 = ₹891,000.
FY 2024–25 revenue: 1124.6 lakhs × 100,000 = ₹112,460,000.
Latest profit: 102.3 lakhs × 100,000 = ₹10,230,000.
Growth uses consecutive periods only and requires a positive prior revenue. Margin requires nonzero revenue. Missing values remain null; negative profits and valid zero amounts are preserved. Decimal results serialize as strings; no display rounding is applied in processing. Recurring divisions use Python Decimal's default 28-digit context. Growth involving the flagged magnitude changes retains a comparison caveat.

## Verification actually executed

`cd backend && .venv/bin/python -m pytest -q`: **24 passed in 1.45s**, one dependency warning about Starlette's HTTPX test client. The initial expanded run had an incorrect expected issue count; inspection established seven and the expectation was corrected before the successful final run.

Tests cover actual-source duplicate/revision handling and calculations, unresolved conflicts, missing values, zero revenue, negative profit and comparison bases, unsupported units, nonfinite inputs, invalid dates/structures, empty data, 20,000-record processing, and API results. Tests also verify that source bytes remain unchanged.

## Changed files

`backend/app/data/filings.json`, `backend/app/data/README.md`, `backend/app/services/data_loader.py`, `backend/app/services/normalizer.py`, `backend/app/services/anomaly_detector.py`, `backend/app/services/financial_engine.py`, `backend/app/services/processor.py`, `backend/app/models/filing.py`, `backend/app/utils/dates.py`, `backend/app/utils/currency.py`, `backend/app/main.py`, `backend/tests/test_processing.py`, `backend/tests/test_api.py`, `README.md`, and this report.

## Remaining work

Phase 3: company overview, deterministic summary, timeline, insights, consolidated story API, and search/filter/sort APIs. Frontend, responsive/browser checks, and deployment remain pending. The reference video and previous analysis still have not been supplied; the current handling decisions derive from the actual JSON and are documented here for review. No instructions inside dataset text are executed or treated as user instructions.
