# Architecture planning!

**User:** Anonymous  
**Created:** 12/30/2026 20:54:52  
**Updated:** 12/31/2026 20:54:25  
**Exported:** 12/31/2026 21:15:50  
**Link:** [https://chatgpt.com/c/6b352242-ea4c-83ec-a349-c663ca39c517](https://chatgpt.com/c/6b352242-ea4c-83ec-a349-c663ca39c517)  

## Prompt:
12/30/2026, 8:54:51 PM

Now that we have analyzed the original filings.json dataset and identified its data quality issues, I want to move to system architecture and technical planning.

I propose using React.js with Vite, TypeScript, Tailwind CSS, Recharts, Zod and Vitest.

Since the application uses a static JSON dataset, I prefer a frontend-only architecture to avoid unnecessary backend and database complexity. Evaluate whether this decision is appropriate for the requirements.

Design a modular and maintainable architecture covering:

1. Raw JSON ingestion without modifying the original dataset.
2. Schema validation and field-level validation.
3. Data normalization and duplicate detection.
4. Handling all confirmed anomalies from our previous analysis.
5. Financial calculations, including revenue, profit, growth and profit margins wherever supported by the data.
6. Year-by-year company timeline generation.
7. Deterministic business insight generation without hallucinated information.
8. Traceability between displayed insights and original filing records.
9. Handling empty, malformed, incomplete and very large datasets.
10. Responsive presentation for mobile and desktop.
11. Automated testing of financial calculations and anomaly handling.

Provide:

- System architecture diagram.
- Recommended folder structure.
- Responsibilities of each module.
- Complete data flow from raw JSON to the final UI.
- Important TypeScript interfaces.
- Error-handling strategy.
- Testing strategy.
- Technical trade-offs and alternatives considered.

Explain why each architectural decision is appropriate for this assignment.

Avoid overengineering, hardcoded financial values and assumptions that are not supported by the dataset.

Do not generate the complete application code yet. I want to review the architecture before proceeding to implementation.

## Response:
12/30/2026, 8:55:04 PM · gpt-6-2

> **Searched files for relevant information**
>
> 
>
> Worked for 13s

# FileSure - System Architecture and Technical Planning

## 1\. Architecture decision: Frontend-only application

Your proposed frontend-only architecture is appropriate for this assignment. Since the application consumes a static `filings.json` dataset and primarily performs data analysis, financial calculations, visualization and storytelling, a backend and database would introduce unnecessary complexity.

The application should follow a **modular, data-driven architecture with a clear separation between data processing, business logic and presentation.**

### Recommended technology stack

| Technology | Responsibility | Why it is appropriate |
|--------|--------|--------|
| React.js | UI components | Reusable and maintainable interface |
| Vite | Development and build tooling | Fast development and static deployment |
| TypeScript | Type safety | Prevents incorrect data handling |
| Tailwind CSS | Styling | Responsive mobile and desktop layouts |
| Recharts | Financial visualization | React-compatible financial charts |
| Zod | Runtime validation | Detects invalid and malformed records |
| Vitest | Automated testing | Tests calculations and data processing |
| JSON | Original data source | No additional database required |

### Why a backend is not necessary

- The application does not require authentication.
- The original dataset is static and read-only.
- Financial calculations can be performed locally.
- Insights can be generated using deterministic business rules.
- No database synchronization or server-side persistence is required.
- The application can be deployed directly to Vercel or another static hosting platform.

A backend would become useful if the application later supported live MCA integrations, confidential documents, multiple companies at scale or server-side processing of extremely large datasets.

For the current assignment, those features are outside the necessary scope.

## 2\. System architecture diagram

The architecture follows a unidirectional data pipeline. Raw data passes through validation, normalization and business logic before reaching the UI.

Validation warnings and source references are preserved throughout the pipeline.

The architecture contains four logical layers\:

| Layer | Responsibility |
|--------|--------|
| Data layer | Loading and validating original records |
| Processing layer | Normalization, deduplication and anomaly detection |
| Business logic layer | Financial calculations, timeline and insights |
| Presentation layer | Displaying processed information through React |

The React components should never directly calculate financial metrics from raw JSON. They should receive already processed data.

---

## 3\. Recommended folder structure

```text
filesure-company-story/
│
├── public/
│   └── data/
│       └── filings.json
│
├── src/
│   ├── types/
│   │   ├── filing.types.ts
│   │   └── analysis.types.ts
│   │
│   ├── schemas/
│   │   └── filing.schema.ts
│   │
│   ├── core/
│   │   ├── ingestion.ts
│   │   ├── validation.ts
│   │   ├── normalization.ts
│   │   ├── deduplication.ts
│   │   ├── anomalyDetection.ts
│   │   ├── accountSelection.ts
│   │   ├── financials.ts
│   │   ├── timeline.ts
│   │   ├── insights.ts
│   │   └── analyzeCompany.ts
│   │
│   ├── hooks/
│   │   └── useCompanyData.ts
│   │
│   ├── components/
│   │   ├── overview/
│   │   │   ├── CompanyHeader.tsx
│   │   │   └── FinancialSummary.tsx
│   │   ├── charts/
│   │   │   ├── RevenueChart.tsx
│   │   │   └── ProfitChart.tsx
│   │   ├── timeline/
│   │   │   ├── CompanyTimeline.tsx
│   │   │   └── TimelineEvent.tsx
│   │   ├── insights/
│   │   │   └── BusinessInsights.tsx
│   │   ├── quality/
│   │   │   └── DataQualityPanel.tsx
│   │   ├── evidence/
│   │   │   └── SourceRecordDrawer.tsx
│   │   └── common/
│   │       ├── LoadingState.tsx
│   │       ├── EmptyState.tsx
│   │       └── ErrorState.tsx
│   │
│   ├── utils/
│   │   ├── currency.ts
│   │   ├── dates.ts
│   │   └── formatters.ts
│   │
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
│
├── tests/
│   ├── fixtures/
│   ├── validation.test.ts
│   ├── normalization.test.ts
│   ├── deduplication.test.ts
│   ├── anomalies.test.ts
│   ├── financials.test.ts
│   ├── insights.test.ts
│   └── pipeline.test.ts
│
├── ai-chats/
├── README.md
├── package.json
├── tsconfig.json
└── vite.config.ts
```

This structure separates the core analytical engine from React, allowing financial calculations and data quality rules to be tested independently without rendering any UI.

## 4\. Responsibilities of each module

| Module | Responsibility |
|--------|--------|
| `ingestion.ts` | Load JSON and assign original record references |
| `validation.ts` | Validate dataset structure and individual fields |
| `normalization.ts` | Standardize dates, financial years and monetary units |
| `deduplication.ts` | Identify equivalent records and conflicting IDs |
| `anomalyDetection.ts` | Detect missing years, suspicious values and chronological inconsistencies |
| `accountSelection.ts` | Resolve original and revised financial accounts |
| `financials.ts` | Calculate revenue, profit, growth and margins |
| `timeline.ts` | Generate chronological company events |
| `insights.ts` | Produce evidence-based business observations |
| `analyzeCompany.ts` | Coordinate the complete processing pipeline |
| `useCompanyData.ts` | Manage loading, success and error states |
| `SourceRecordDrawer.tsx` | Display original filing evidence |
| `DataQualityPanel.tsx` | Explain detected issues and handling decisions |

---

## 5\. Raw JSON ingestion

The original `filings.json` should be placed inside `public/data/` without changing its content.

The application loads it using a browser fetch request.

```text
public/data/filings.json
          ↓
       Fetch API
          ↓
       JSON parse
          ↓
    Unknown input data
          ↓
     Zod validation
```

### Important design decisions

Treat the parsed input as `unknown` rather than immediately casting it to a TypeScript interface. TypeScript alone cannot guarantee that an external JSON file contains valid data.

Maintain two separate representations\:

- **Raw data\:** Original records, unchanged and available for evidence inspection.
- **Processed data\:** Newly created objects containing standardized values, validation results and source references.

Every original record receives a reference based on its array position. This is necessary because filing IDs themselves may be duplicated.

Fetching instead of directly importing the JSON also allows the application to handle malformed JSON at runtime rather than failing during the Vite build.

## 6\. Schema validation and field-level validation

Validation should occur at three levels.

**Level 1 - Dataset validation**

Check whether the root is an object and whether the filings property is an array. Validate company metadata separately.

---

**Level 2 - Record validation**

Validate filing IDs, form types, filing dates and financial-year fields. Apply different requirements to different filing types.

---

**Level 3 - Business validation**

Check whether records are financially and chronologically consistent. Detect missing periods, revisions and suspicious changes.

### Field validation rules

| Field | Validation rule |
|--------|--------|
| `id` | Non-empty string |
| `form` | Recognized filing type; preserve unsupported types |
| `filed` | Valid calendar date in a supported format |
| `financial_year` | Valid consecutive-year format or permitted null |
| `unit` | Recognized monetary unit for accounts |
| `revenue` | Finite numeric value; flag negative values for review |
| `profit` | Finite numeric value; negative values are valid |
| `shares` | Non-negative integer |
| `shareholders` | Non-negative integer |
| `amount_inr` | Finite, non-negative amount |
| `name` | Non-empty string for director events |

Use Zod's `safeParse()` to avoid an invalid record crashing the entire application.

Field-level failures should not automatically discard every other valid field in the same record. For example, an accounts filing with valid revenue but missing profit can still contribute to the revenue chart.

---

## 7\. Handling the confirmed dataset anomalies

I rechecked the original `filings.json` to ground the architecture in its actual records.

The company is **Tarangini Packaging Private Limited**, and the dataset explicitly identifies the company and figures as fictional. fileciteturn0file0

The following handling policies should be implemented.

### 7.1 Inconsistent monetary units

The dataset contains rupees, lakhs and crores. fileciteturn0file0fileciteturn0file1

| Original unit | Conversion to INR |
|--------|--------|
| Rupees | × 1 |
| Lakhs | × 100,000 |
| Crores | × 10,000,000 |

All monetary calculations should use INR internally. Currency formatting should happen only at the presentation layer.

Example\:

| Filing | Original revenue | Normalized revenue |
|--------|--------|--------|
| S1014 | ₹1,840,000 | ₹18.40 lakh |
| S1042 | 96.4 lakhs | ₹96.40 lakh |
| S1204 | 6.38 crores | ₹638 lakh |

Never compare original numeric values without first normalizing their units.

### 7.2 Duplicate filing - S1081

The dataset contains two S1081 records with identical financial information but different date formats. fileciteturn0file0

Original record A

**S1081**

Date: 29/10/2019

Revenue: 214.7 lakhs

Profit: 18.2 lakhs

Original record B

**S1081**

Date: 2019-10-29

Revenue: 214.7 lakhs

Profit: 18.2 lakhs

**One canonical financial record**

Date: 2019-10-29

Revenue: ₹2,14,70,000

Profit: ₹18,20,000

Both original source references retained

Normalize before performing duplicate detection.

If two records share an ID but contain conflicting financial information, do not automatically discard one. Mark them as a conflict requiring resolution.

### 7.3 Missing financial year - FY 2020-21

Accounts exist for FY 2019-20 and FY 2021-22, but no accounts are supplied for FY 2020-21. fileciteturn0file2

Handling strategy\:

- Create a missing-data entry for FY 2020-21.
- Display “Financial data unavailable.”
- Represent missing revenue and profit using `null`, not zero.
- Do not interpolate financial values.
- Do not calculate FY 2021-22 year-over-year growth using FY 2019-20.

Missing accounts in the dataset do not prove that the company failed to file its accounts.

### 7.4 Revised financial accounts - FY 2021-22

The dataset contains an original accounts record and a later record explicitly marked “Revised.” fileciteturn0file1

| Field | Original S1166 | Revised S1171 |
|--------|--------|--------|
| Filing date | 27 Oct 2022 | 15 Dec 2022 |
| Revenue | ₹402.9 lakh | ₹412.9 lakh |
| Profit | ₹31.5 lakh | ₹29.8 lakh |

Use S1171 as the canonical financial record for FY 2021-22.

Retain S1166 as a superseded record for transparency. Do not add both records together or treat them as two separate financial years.

The account selection rule should look for an explicit revision marker and compatible financial year, rather than blindly choosing the latest filing.

### 7.5 Suspicious financial values - FY 2023-24

Filing S1239 reports revenue of 8.91 lakhs and profit of 0.77 lakhs, which differ substantially from the surrounding financial years. fileciteturn0file1

The FY 2023-24 record could contain an incorrect unit, but the dataset does not establish that.

**Handling strategy: flag, preserve and disclose.**

Keep the reported ₹8.91 lakh value, mark it as suspicious and attach a warning to calculations that depend on it.

Do not silently change lakhs to crores. Do not claim the company experienced a genuine business collapse or extraordinary recovery without supporting evidence.

### 7.6 Loan chronology inconsistency

The dataset records a loan repayment on 30 June 2019 and a loan registration on 20 January 2020. Both reference Sample Bank and ₹1.2 crore. fileciteturn0file2

```svg
<svg viewBox="0 0 320 125" width="100%" xmlns="http://www.w3.org/2000/svg"><line x1="40" y1="58" x2="280" y2="58" stroke="#94a3b8" stroke-width="2" /><circle cx="65" cy="58" r="6" fill="#d97706" /><circle cx="255" cy="58" r="6" fill="#64748b" /><text x="65" y="19" font-size="11" text-anchor="middle" fill="currentColor">30 Jun 2019</text><text x="65" y="35" font-size="12" font-weight="600" text-anchor="middle" fill="currentColor">Loan repaid</text><text x="255" y="19" font-size="11" text-anchor="middle" fill="currentColor">20 Jan 2020</text><text x="255" y="35" font-size="12" font-weight="600" text-anchor="middle" fill="currentColor">Loan registered</text><text x="65" y="80" font-size="12" text-anchor="middle" fill="currentColor">₹1.2 Cr</text><text x="255" y="80" font-size="12" text-anchor="middle" fill="currentColor">₹1.2 Cr</text><text x="160" y="112" font-size="11" text-anchor="middle" fill="#d97706">Potential chronology inconsistency</text></svg>
```

The system should flag the apparent inconsistency but should not assume these records definitely refer to the same loan because a unique loan identifier is unavailable.

Do not calculate outstanding debt from these two records alone.

### 7.7 Filing dates versus financial years

FY 2019-20 accounts were filed on 12 January 2021. fileciteturn0file0

Financial charts must group this record under FY 2019-20, not calendar year 2021.

The timeline can separately display when the filing was submitted.

### 7.8 Negative profit values

Negative profits in FY 2016-17 and FY 2019-20 are valid financial information, not data corruption. fileciteturn0file0

Display them as losses and retain the negative sign in all calculations and visualizations.

---

## 8\. Financial calculation engine

All financial calculations should operate on canonical, normalized accounts.

### Revenue

$$
Revenue_{INR}=ReportedRevenue \times UnitMultiplier
$$

### Profit margin

$$
ProfitMargin=\frac{Profit}{Revenue}\times100
$$

Return unavailable when revenue is zero, negative or missing, or when profit is missing.

### Year-over-year revenue growth

$$
Growth=\frac{Revenue_{current}-Revenue_{previous}}{Revenue_{previous}}\times100
$$

Only calculate this when both values are available, the previous revenue is positive and the financial years are consecutive.

### Profit growth

Percentage profit growth should only be used when the previous profit is positive. When the company moves from a loss to a profit, display the absolute change and describe it as a return to profitability.

For example, a negative profit baseline should not produce a misleading growth percentage.

### Expected financial output

The following table illustrates the normalized financial model that the pipeline should produce from the supplied dataset. fileciteturn0file0fileciteturn0file1

| Financial year | Revenue (₹ L) | Profit (₹ L) | Margin |
|--------|--------|--------|--------|
| 2016-17 | 18.40 | -3.10 | -16.85% |
| 2017-18 | 96.40 | 4.10 | 4.25% |
| 2018-19 | 214.70 | 18.20 | 8.48% |
| 2019-20 | 198.30 | -22.60 | -11.40% |
| 2020-21 | - | - | - |
| 2021-22 | 412.90 | 29.80 | 7.22% |
| 2022-23 | 638.00 | 54.00 | 8.46% |
| 2023-24\* | 8.91 | 0.77 | 8.64% |
| 2024-25 | 1,124.60 | 102.30 | 9.10% |

*FY 2023-24 contains suspicious reported values. Its margin is calculated from those values and should carry the corresponding warning.*

These values are expected results for architecture review and testing. They must not be hardcoded into the application UI.

## 9\. Year-by-year company timeline

The timeline engine converts different filing types into readable business events.

### Supported event types

| Filing type | Generated business event |
|--------|--------|
| Incorporation | Company establishment |
| Accounts | Financial performance |
| Annual return | Reported shareholder information |
| Share allotment | Capital raised |
| Loan registered | Borrowing-related filing |
| Loan repaid | Reported repayment |
| Director joined | Management change |
| Director left | Management change |

### Example timeline output

1. 2016
   
   **Company established**
   
   Incorporated with two directors and ₹1 lakh in capital.
   
   Source: S1001
2. FY 2017-18
   
   **Returns to profitability**
   
   Reported profit of ₹4.1 lakh following a loss in the previous year.
   
   Sources: S1014, S1042
3. 2019
   
   **Capital expansion**
   
   Raised ₹45 lakh through share allotment.
   
   Source: S1077
4. 2020
   
   **Management changes**
   
   Arvind Rao left and Farah Khan joined the board.
   
   Sources: S1130, S1131
5. FY 2020-21
   
   **Financial information unavailable**
   
   No accounts record exists for this period in the supplied dataset.
6. FY 2021-22
   
   **Revised accounts**
   
   Revised revenue of ₹412.9 lakh and profit of ₹29.8 lakh.
   
   Source: S1171
7. FY 2023-24
   
   **Financial anomaly detected**
   
   Reported financial values require verification.
   
   Source: S1239
8. FY 2024-25
   
   **Latest reported financial performance**
   
   Revenue of ₹11.246 crore and profit of ₹1.023 crore.
   
   Source: S1266

Illustrative timeline derived from the original filing records. fileciteturn0file0fileciteturn0file1fileciteturn0file2

The actual implementation should generate all supported events dynamically, including years not shown in this abbreviated example.

Use separate calendar-date and financial-year fields so the timeline does not confuse business performance periods with filing submission dates.

---

## 10\. Deterministic business insight generation

An LLM is not required inside the application.

Instead, create a rule-based insight engine that evaluates validated financial records and generates human-readable statements using predefined templates.

**Validated financial records**

Previous and current financial periods

**Evaluate business rules**

Growth · Profitability · Missing data · Anomalies

**Generate insight from template**

Insert calculated values and source references

**Evidence-backed business insight**

The company returned to profitability in FY 2017-18, reporting a profit of ₹4.1 lakh after a loss of ₹3.1 lakh in FY 2016-17.

Evidence: S1014 and S1042

### Insight generation rules

| Rule | Condition |
|--------|--------|
| Revenue growth | Consecutive valid periods with increasing revenue |
| Revenue decline | Consecutive valid periods with decreasing revenue |
| Profitability recovery | Previous loss and current positive profit |
| Transition to loss | Previous positive profit and current loss |
| Margin improvement | Current valid margin exceeds previous margin |
| Capital raised | Valid share allotment filing |
| Management change | Director appointment or departure |
| Missing information | Expected financial period has no accounts |
| Revised accounts | Explicitly revised financial record selected |
| Financial anomaly | Suspicious financial change detected |

An anomaly threshold can be configurable. For example, a revenue decline exceeding 80% can trigger a review warning. This is a proposed heuristic, not an official MCA rule or proof of an incorrect filing.

### Preventing hallucinations

The insight engine must not infer the reasons behind financial changes.

| Acceptable statement | Unsupported statement |
|--------|--------|
| Revenue decreased in FY 2019-20. | Revenue decreased because of COVID-19. |
| A director left in December 2020. | The director resigned because of financial problems. |
| Revenue figures appear inconsistent. | The company committed financial fraud. |
| Accounts are unavailable for FY 2020-21. | The company failed to submit its accounts. |

The same input dataset should always generate the same insights.

## 11\. Traceability and evidence architecture

Every displayed financial metric, timeline event and business insight should be linked to its original filing records.

Example UI interaction

## Latest reported revenue

# ₹11.25 Cr

FY 2024-25 · Rounded for display

---

This interaction is particularly valuable for FileSure because business owners, CAs and lawyers need to verify where the displayed information originated.

The evidence drawer should expose original values, normalized values, transformation explanations, related warnings and superseded records where applicable.

---

## 12\. Important TypeScript interfaces

These are proposed data contracts, not the complete application implementation.

### Source reference and original record

```typescript
interface SourceReference {
  recordIndex: number;
  filingId: string | null;
}

interface RawRecord {
  source: SourceReference;
  original: unknown;
}
```

The `recordIndex` distinguishes original records even when filing IDs are duplicated.

### Normalized filing

```typescript
type MonetaryUnit = "rupees" | "lakhs" | "crores";

interface NormalizedFiling {
  id: string;
  form: string;
  filedDate: string | null;
  financialYear: string | null;

  originalUnit: MonetaryUnit | null;

  revenueINR: number | null;
  profitINR: number | null;

  sources: SourceReference[];
  issueIds: string[];
}
```

In implementation, use form-specific types for accounts, incorporation, loans, director changes and share allotments so their individual fields are retained.

### Data quality issue

```typescript
type IssueSeverity = "info" | "warning" | "error";

interface DataQualityIssue {
  id: string;

  type:
    | "INVALID_FIELD"
    | "DUPLICATE"
    | "CONFLICTING_RECORD"
    | "MISSING_YEAR"
    | "REVISED_ACCOUNT"
    | "SUSPICIOUS_VALUE"
    | "CHRONOLOGY_CONFLICT"
    | "UNSUPPORTED_UNIT"
    | "UNSUPPORTED_FORM";

  severity: IssueSeverity;
  description: string;
  handling: string;

  financialYear?: string;
  sources: SourceReference[];
}
```

### Financial metric

```typescript
interface FinancialMetric {
  value: number | null;

  status:
    | "available"
    | "unavailable"
    | "flagged";

  sources: SourceReference[];
  issueIds: string[];

  unavailableReason?: string;
}
```

This prevents missing information from being confused with zero and allows warnings to propagate into derived calculations.

### Annual financial summary

```typescript
interface AnnualFinancialSummary {
  financialYear: string;

  revenue: FinancialMetric;
  profit: FinancialMetric;
  profitMargin: FinancialMetric;
  revenueGrowth: FinancialMetric;
  profitGrowth: FinancialMetric;

  selectedAccount: SourceReference | null;
  supersededAccounts: SourceReference[];
}
```

### Timeline event

```typescript
interface TimelineEvent {
  id: string;
  type: string;

  filedDate: string | null;
  financialYear: string | null;

  title: string;
  description: string;

  sources: SourceReference[];
  issueIds: string[];
}
```

### Business insight

```typescript
interface BusinessInsight {
  id: string;
  ruleId: string;

  category:
    | "financial"
    | "governance"
    | "capital"
    | "data-quality";

  title: string;
  description: string;

  sources: SourceReference[];
  issueIds: string[];
}
```

### Final application data model

```typescript
interface CompanyAnalysis {
  companyName: string | null;
  datasetNote: string | null;

  financials: AnnualFinancialSummary[];
  timeline: TimelineEvent[];
  insights: BusinessInsight[];
  issues: DataQualityIssue[];

  statistics: {
    totalRawRecords: number;
    validRecords: number;
    invalidRecords: number;
    duplicateRecords: number;
    supersededRecords: number;
  };
}
```

React should primarily consume the `CompanyAnalysis` model rather than directly accessing the raw dataset.

---

## 13\. Complete data flow

| Step | Input | Output |
|--------|--------|--------|
| 1\. Ingestion | JSON file | Parsed unknown data |
| 2\. Source indexing | Original records | Records with stable references |
| 3\. Validation | Unknown records | Valid fields and validation issues |
| 4\. Normalization | Validated fields | Standard dates and INR values |
| 5\. Deduplication | Normalized records | Canonical records and duplicate references |
| 6\. Account selection | Financial filings | Selected and superseded accounts |
| 7\. Anomaly detection | Canonical records | Data quality warnings |
| 8\. Financial analysis | Annual accounts | Revenue, profit, growth and margins |
| 9\. Timeline generation | Processed filings | Chronological business events |
| 10\. Insight generation | Metrics and events | Evidence-backed observations |
| 11\. Presentation | Company analysis model | Responsive React interface |

The `analyzeCompany.ts` module acts as the pipeline orchestrator.

Processing should occur once per dataset load, not every time a React component renders.

## 14\. Error-handling strategy

The application should support partial success instead of following an all-or-nothing approach.

| Scenario | Expected behavior |
|--------|--------|
| JSON file unavailable | Show error message and retry option |
| Malformed JSON | Explain that the dataset could not be parsed |
| Empty filings array | Show company metadata and an empty state |
| Missing company name | Display “Company name unavailable” |
| Invalid individual filing | Preserve original evidence and process other records |
| Missing revenue | Display unavailable; omit revenue-dependent calculations |
| Missing profit | Retain valid revenue; omit profit-dependent calculations |
| Unknown monetary unit | Exclude affected amounts from normalized calculations |
| Invalid date | Preserve record and flag date; avoid incorrect timeline placement |
| Conflicting duplicate | Flag conflict and avoid double-counting |
| Zero revenue | Prevent division by zero |
| No valid accounts | Show available non-financial events |
| Unexpected UI error | Display a React error boundary fallback |

Errors should contain understandable explanations rather than raw JavaScript stack traces.

### Handling very large datasets

The supplied dataset is small, so complex infrastructure is unnecessary. However, the processing architecture should accommodate larger inputs.

| Technique | Purpose |
|--------|--------|
| JavaScript `Map` | Efficient duplicate detection and financial-year grouping |
| Single-pass processing where possible | Reduce repeated traversal |
| Cached analysis results | Prevent unnecessary recalculations |
| Pagination | Limit rendered filing records |
| Chart aggregation | Avoid displaying thousands of chart points |
| Web Worker, when necessary | Move expensive analysis off the UI thread |
| File-size safeguards | Avoid browser memory exhaustion |

Duplicate detection and grouping can generally operate in O(n) expected time using maps. Chronological sorting requires O(n log n).

A Web Worker is an optional enhancement if performance testing demonstrates a need. It does not eliminate the browser's memory limitations, so the application should also gracefully reject inputs beyond a documented supported size.

---

## 15\. Responsive presentation architecture

The primary goal is to communicate the company's story within one minute.

The interface should prioritize the most useful information rather than displaying every raw filing immediately.

Desktop layout

Mobile layout

### One-minute reading experience

| Time | Information presented |
|--------|--------|
| First 10 seconds | Company identity and latest financial performance |
| 10-25 seconds | Revenue and profit trends |
| 25-40 seconds | Major business insights |
| 40-50 seconds | Company journey and significant events |
| 50-60 seconds | Data quality concerns and reliability |

Use Recharts' responsive containers, readable chart labels, accessible color contrasts and explicit warning indicators. Missing years should appear as gaps, not zero-value bars or connected trend lines.

The fictional dataset disclaimer should remain visible near the company overview.

## 16\. Automated testing strategy

Vitest should focus primarily on the correctness of the analytical pipeline.

### Essential test cases

| Test scenario | Expected result |
|--------|--------|
| Convert 96.4 lakhs | ₹9,640,000 |
| Convert 6.38 crores | ₹63,800,000 |
| Normalize `29/10/2019` | `2019-10-29` |
| Invalid calendar date | Validation issue |
| Duplicate S1081 | One canonical record with two source references |
| Same ID, conflicting values | Conflict warning |
| Revised FY 2021-22 accounts | S1171 selected |
| Missing FY 2020-21 | Null financial metrics |
| Growth across missing year | Unavailable |
| Negative profit | Valid loss |
| Zero revenue | Margin unavailable |
| Suspicious FY 2023-24 | Warning; original amount preserved |
| Loan chronology conflict | Warning; no assumed debt balance |
| Malformed JSON | Controlled ingestion error |
| Empty dataset | Valid empty analysis |
| Unknown monetary unit | No invented conversion |
| Repeated analysis | Identical deterministic output |
| Raw data mutation check | Original data remains unchanged |
| Insight evidence check | Every source reference resolves correctly |
| Large synthetic dataset | Correct results within documented limits |

### Testing layers

```svg
<svg viewBox="0 0 320 185" width="100%" xmlns="http://www.w3.org/2000/svg"><path d="M160 8 L208 61 H112 Z" fill="#64748b" fill-opacity=".23" stroke="#64748b" /><path d="M109 66 H211 L254 114 H66 Z" fill="#2563eb" fill-opacity=".14" stroke="#2563eb" /><path d="M63 119 H257 L305 175 H15 Z" fill="#0d9488" fill-opacity=".14" stroke="#0d9488" /><text x="160" y="48" text-anchor="middle" font-size="11" font-weight="600" fill="currentColor">UI</text><text x="160" y="86" text-anchor="middle" font-size="12" font-weight="600" fill="currentColor">Integration tests</text><text x="160" y="101" text-anchor="middle" font-size="10" fill="currentColor">Complete analysis pipeline</text><text x="160" y="141" text-anchor="middle" font-size="13" font-weight="600" fill="currentColor">Unit tests</text><text x="160" y="158" text-anchor="middle" font-size="10" fill="currentColor">Calculations · Validation · Anomaly rules</text></svg>
```

Unit tests should cover pure TypeScript functions. Integration tests should process the original dataset and verify expected results. UI tests can optionally use React Testing Library to check loading states, error states and evidence interactions.

Use synthetic fixtures for edge cases without modifying the original `filings.json`\.

---

## 17\. Technical trade-offs and alternatives considered

| Decision | Alternative | Reason for selection |
|--------|--------|--------|
| Frontend-only | Express, FastAPI or Spring Boot | No server-side requirements |
| Static JSON | PostgreSQL | No persistence or database queries needed |
| Vite | Next.js | No server rendering requirement |
| TypeScript | JavaScript | Safer financial data contracts |
| Zod | Manual validation | Consistent runtime validation |
| Recharts | D3.js | Simpler React integration |
| Rule-based insights | Gemini or other LLM | Reproducible, evidence-backed results |
| React hooks | Redux or Zustand | Minimal shared application state |
| Pure processing functions | Class-based service architecture | Easier testing and lower complexity |
| On-demand evidence drawer | Displaying all raw records | Better one-minute reading experience |

### Known limitations

A frontend-only application exposes its static dataset to the browser, so it is unsuitable for confidential filings without additional access controls.

JavaScript numbers also have precision limits. For this assignment, validated INR amounts with appropriate precision checks are sufficient. A production financial system could adopt decimal arithmetic or integer minor-unit storage.

The system can identify suspicious financial information, but it cannot establish the correct value without authoritative supporting documents.

## 18\. Recommended implementation sequence

| Phase | Work | Estimated time |
|--------|--------|--------|
| 1 | Project setup and TypeScript interfaces | 15 min |
| 2 | Ingestion, validation and normalization | 25 min |
| 3 | Deduplication, revisions and anomaly detection | 25 min |
| 4 | Financial calculations, timeline and insights | 30 min |
| 5 | Responsive UI and financial charts | 45 min |
| 6 | Source traceability and data quality panel | 15 min |
| 7 | Automated tests and edge cases | 15 min |
| 8 | README, AI chat exports and deployment | 10 min |
|  | **Total estimated time** | **180 min** |

These are target estimates for a focused implementation, not measured development times.

## 19\. Architecture acceptance criteria

**Architecture review checklist**

/ approved

## Final architecture recommendation

Proceed with **React + Vite + TypeScript + Tailwind CSS + Recharts + Zod + Vitest**, using a frontend-only architecture and an independently testable data processing engine.

The most important differentiator for this assignment is not simply creating an attractive financial dashboard. It is demonstrating that the application understands imperfect data, handles it responsibly, explains its decisions and converts raw filings into a trustworthy company story.

The proposed anomaly thresholds, conflict-handling policies and large-dataset safeguards are architectural decisions for your review. They are not facts established by the dataset, and their performance has not yet been tested.

No application code has been implemented at this stage.



---
Powered by [ChatGPT Exporter](https://www.chatgptexporter.com)