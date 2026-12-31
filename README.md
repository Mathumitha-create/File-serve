# FileSure — Every company has a story

A complete React + FastAPI company-story demonstration built from the supplied fictional filings for **Tarangini Packaging Private Limited**. This is an independent assignment, not an official FileSure product. All company figures come from the supplied JSON; no external financial data, database, authentication, or runtime generative API is used.

Live website: not deployed. Vercel and Render configuration is included.

## Run locally

The backend virtual environment and frontend dependencies have already been installed in this workspace.

Terminal 1:

```bash
cd ~/Desktop/company_store/backend
.venv/bin/uvicorn app.main:app --reload
```

Terminal 2:

```bash
cd ~/Desktop/company_store/frontend
npm run dev
```

Open **http://localhost:5173**. API documentation: **http://127.0.0.1:8000/docs**. If your backend is already running with `--reload`, keep it running and just start the frontend. Local Vite requests are proxied to port 8000. Restart the backend after source-data changes.

For a fresh checkout, Python 3.12+ and Node 20.19+ (or Node 22+) are recommended:

```bash
cd backend
python3 -m venv .venv
.venv/bin/pip install -r requirements.lock.txt
cd ../frontend
npm ci
```

The implementation was built and tested on the workspace's Node 20.10.0. New installations should use a maintained Node release. No global Python alias or globally installed Uvicorn is needed.

## Product

- A white crosshair hero with softly drifting lavender/purple/peach lighting, mouse parallax, a gradient headline, staggered entrances and source-backed filing cards. Scroll-triggered typing remains on the story section headings.
- Company overview, deterministic 60-second summary, and source-linked business insights.
- Full-width, responsive chapters: read each page from top to bottom, then scroll again to turn one complete page to the right. Returning left lands at the previous chapter’s bottom. Chapter arrows, links, keyboard controls and mobile gestures are supported.
- Revenue/profit, consecutive-year growth, and margin charts; period filters, visibility toggles, exact INR table, and filing references.
- Data-quality centre with reconciling counts, expandable handling decisions, and immutable-source fingerprint.
- Server-filtered filings explorer with debounced search, category/year/status filters, sorting and pagination.
- Native modal source inspector with original JSON, processed fields, affected-field highlighting, keyboard dismissal and focus restoration.
- Mobile layouts, reduced-motion support, loading/empty/error states, timeout and retry behaviour.

## Architecture and stack

```mermaid
flowchart LR
    A[Immutable filings.json] --> B[JSON envelope ingestion]
    B --> C[Pydantic identity validation]
    C --> D[Date and INR normalization]
    D --> E[Duplicate and conflict handling]
    E --> F[Decimal financial engine]
    E --> G[Deterministic source-linked story]
    F --> H[Cached FastAPI responses]
    G --> H
    H --> I[TanStack Query]
    I --> J[React and TypeScript interface]
```

Frontend: Vite, React, TypeScript, Tailwind CSS and custom responsive CSS, Framer Motion, GSAP ScrollTrigger, Recharts, Lucide, and TanStack Query. Backend: Python, FastAPI, Pydantic, Decimal, and Uvicorn. Testing: Pytest, Vitest, React Testing Library, Playwright and axe-core.

The source is read and processed once per backend process at startup. Internal IDs use source positions and remain stable for unchanged ordering. Original records are never rewritten. Filtered API pages are bounded to 100 records. Initial page data comes from one story request; original-record details are fetched on demand. Charts are split into a separate bundle.

## Data findings and handling

The original Downloads file was copied byte-for-byte to `backend/app/data/filings.json`. Its SHA-256 is `ba2e47f2f4185975d3f34483f1397baf8e0a6db06c57d84d1baddd862dadff1c`.

| Finding | Handling |
| --- | --- |
| 19 source entries, including two S1081 entries equivalent after date normalization | Preserve both originals; exclude one duplicate from timeline and calculations. |
| `29/10/2019` date format | Normalize to `2019-10-29` separately. |
| Two FY 2021–22 accounts, with later S1171 explicitly marked `Revised` | Select S1171; preserve S1166 as superseded history. Later date alone is not a selection rule. |
| No FY 2020–21 accounts | Show a gap; do not interpolate or calculate YoY growth across it. |
| Mixed rupees, lakhs and crores | Normalize declared units using Decimal; mixed units are supported, not inherently erroneous. |
| FY 2023–24 revenue is explicitly 8.91 lakhs | Keep ₹891,000. Flag the sharp adjacent changes for review; never silently relabel as crores. |
| Loan repayment precedes a matching lender/amount registration | Preserve both dates and flag chronology; a loan identifier is absent, so linkage and a corrected balance cannot be asserted. |
| Source entries are not chronologically sorted | Sort a separate timeline; preserve source ordering. |

Counts: 18 accepted distinct records + 1 excluded duplicate = 19 originals. The earlier superseded accounts are accepted historical records; eight selected accounts contribute to financial calculations. Seven record issues affect seven records, and two dataset-level notes are counted separately. Review flags are not confirmed business risk. See [PHASE-2.md](PHASE-2.md) for detailed rules and source analysis.

CIN, statutory status, category, and office address are absent and remain unavailable. Director names are reconstructed only from supplied incorporation/join/leave events; they do not independently establish current statutory status.

## Financial rules

- INR factors: rupees × 1, lakhs × 100,000, crores × 10,000,000.
- Growth = `(current revenue − previous revenue) / previous revenue × 100`, only for consecutive periods and a positive comparison base.
- Margin = `profit / revenue × 100`, only with known values and nonzero revenue.
- Null values remain null; zero and negative values are preserved. Conflicts without a supported revision are excluded from period calculations.
- Python Decimal calculations serialize as strings. Recurring divisions use a 28-digit context; display rounding occurs in the UI. Charts convert these strings to numbers for visualization, while exact table amounts remain available.
- A review heuristic flags consecutive revenue declines of at least 90% or increases of at least 1,000%; it does not prove incorrect units.

Representative checked values: FY 2022–23 revenue ₹63,800,000; FY 2023–24 revenue ₹891,000; FY 2024–25 revenue ₹112,460,000 and profit ₹10,230,000. The unusual comparison is visibly caveated.

## API

| Endpoint | Response |
| --- | --- |
| `GET /api/health` | Process and dataset availability. |
| `GET /api/company/story` | Consolidated company, summary, timeline, financials, insights, quality, featured filings and filter options. |
| `GET /api/company` | Available company identity and metadata limitations. |
| `GET /api/company/summary` | Deterministic source-linked summary. |
| `GET /api/financials` | Period data, gaps, margins, growth and latest/peak metrics. |
| `GET /api/timeline` | Accepted events ordered by filing date, separate from reporting periods. |
| `GET /api/insights` | Evidence-linked observations and caveats. |
| `GET /api/data-quality` | Counts, issues, handling decisions and source hash. |
| `GET /api/filings` | Searchable filtered pages, including excluded originals. |
| `GET /api/filings/{record_id}` | Original, normalized data, validation status and issues. |

Explorer parameters: `search`, `financial_year`, `category`, `status` (`accepted`, `duplicate`, `excluded`, `issues`), `sort` (`source`, `date_asc`, `date_desc`), `page`, `page_size`. Missing/invalid sources return 503; unknown record IDs return 404; invalid query parameters return 422. `/docs` provides interactive OpenAPI documentation.

## Verification

```bash
cd backend
.venv/bin/python -m pytest -q
cd ../frontend
npm test
npm run build
```

With frontend/backend running:

```bash
npm run test:e2e
npm run test:a11y
```

Browser checks use installed Google Chrome; see [frontend/README.md](frontend/README.md) for browser setup and alternate origins. Automated accessibility audits complement manual keyboard and visual inspection; they are not a claim of universal compliance. Latest executed results are recorded in [IMPLEMENTATION.md](IMPLEMENTATION.md).

## Design and motion

The supplied 43-second reference was inspected for overlapping cards, editorial typography, stacked compositions, and scroll-driven movement. The interface adapts those motifs to company records and financial evidence. No reference artwork, branding, audio, or footage is embedded. The earlier generated illustration was removed from the rendered hero at the user’s request; the current backdrop uses CSS gradients and a small inline SVG pattern. A decorative cursor halo and additional hover effects are disabled or simplified for touch and reduced motion.

Framer Motion owns letter/reveal/count transforms. GSAP choreographs the central filing card into a fan, and uses separate hero wrappers to gather the fan into a stack on scroll. The vertical company timeline follows scrolling inside its own chapter; the libraries do not compete over the same element's transform. ScrollTrigger instances are cleaned up. At every screen size, the current chapter scrolls vertically first. At its bottom, a further scroll turns to the next complete chapter on the right; at its top, reverse scrolling returns to the previous chapter’s bottom. Anchors, focus, financial controls, and source dialogs remain functional. Long chapters remain in place until their lower content has been displayed. A gesture safeguard prevents rapid wheel input from skipping multiple pages. Each chapter fits the viewport width, including on mobile, with no oversized mobile slides. Reduced motion keeps the horizontal layout and disables animated movement and entrances. Google Fonts are optional with local fallbacks; the app remains functional if font delivery fails.

## Deployment

1. Deploy the backend using `render.yaml`, or choose root directory `backend`, build `pip install -r requirements.lock.txt`, and start `uvicorn app.main:app --host 0.0.0.0 --port $PORT`.
2. Deploy Vercel with root directory `frontend`, build `npm run build`, output `dist`.
3. Set Vercel's `VITE_API_BASE_URL` to the public backend origin, without `/api`.
4. Set backend `CORS_ORIGINS` to the exact public frontend origin. Multiple origins are comma-separated.
5. Redeploy the frontend after changing its API origin. Verify `/api/health` and the public page.

No production URL is hardcoded. A sleeping backend receives a clear loading/retry experience. `.env.example` files document variables; the backend expects process environment variables and does not automatically load `.env`. Publishing and GitHub upload have not been performed.

## Limitations

This is a single fictional-company dataset, not an MCA search service. Records do not establish the causes of financial changes, current legal status, or a loan balance. Data is cached until restart. Search scans cached records; it is paginated but does not use a database index. The grouped timeline renders all supplied events; very large timelines may benefit from virtualization. Browser verification targets Chrome, with responsive checks at 360, 390, 768, 1024, and 1440 pixels. Additional cross-browser and assistive-technology testing would broaden coverage.

`ai-chats/` is reserved for the user's complete, unedited conversation exports. No conversation logs have been fabricated.
# File-serve
