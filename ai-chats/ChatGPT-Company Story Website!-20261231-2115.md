# Company Story Website!

**User:** Anonymous  
**Created:** 12/28/2026 21:01:06  
**Updated:** 12/31/2026 20:53:05  
**Exported:** 12/31/2026 21:15:16  
**Link:** [https://chatgpt.com/c/6b3280b9-13e4-83e8-b20a-512e0fe8379b](https://chatgpt.com/c/6b3280b9-13e4-83e8-b20a-512e0fe8379b)  

## Prompt:
12/28/2026, 9:01:17 PM

# A company’s story

Thank you for applying to FileSure. This is your take-home project: one task, about 3 hours.

FileSure (filesure.in) holds the official records of every Indian company and LLP: master data, directors, financials,

&#x20;filings and the original MCA documents. A small team builds it with the best AI tools available.

**Use AI. We expect it.** Claude, ChatGPT, Cursor, Copilot, anything you like. We are not testing whether you can work without AI. We are testing how well you work with it: how you prompt it, how you check it, and what you make with it.

There is one task. It takes about 3 hours. Send everything from the [Send your work](https://careers.filesure.in/project/send) tab by **Thursday, 31 December at 11:59 pm India time**.

## The task: tell a company’s story

Companies file forms every year, and the raw list is hard to read. Build a page that turns one made-up company’s filings into a story a business owner understands in a minute. It should:

- Show what happened to the company, year by year
- Show how revenue and profit changed
- Find the problems hidden in the data, and tell the reader how you handled them
- Make it work as well on a phone as on a laptop

[**Download the filings (JSON)**](https://careers.filesure.in/public/data/filings.json)

Then put the page online on any free host (GitHub Pages, Vercel, Netlify, …).

**How we assess the project.** AI steering 35 points, system architecture 20, functionality 20, presentation 15 and design 10. We use automated checks and AI to assess submissions and rank qualified projects for interview slots. Design it as if it were going live on filesure.in tomorrow, for CAs, lawyers and business owners. We will judge:

- How clear and pleasant it is to use, the first time, with no instructions
- Layout, typography, spacing and colour
- How it looks and works on a phone as well as on a laptop
- What it shows when the input is empty, wrong, or very long

## What to send

1. **Live link to the page.** It must open for anyone, without signing in.
2. **Code repository.** A public GitHub link, with all your code pushed.
3. **Your full AI chats.** Every conversation you had with AI for this task, unedited. We read them to see how you prompt. For Claude.ai or ChatGPT, share links to the chats, **and also save each chat as a Markdown file (.md)** in a folder named **ai-chats** in your repository. Use a chat-export browser extension: it saves the whole chat as Markdown in one click. We need Markdown, not PDF or screenshots. Open the file and check it shows your own messages in full. Don’t ask the AI to write out the chat for you: that is a rewrite, not the chat. We can’t always open share links, and a chat we can’t read counts as not sent. For Claude Code, Cursor or another editor, export the chat history into that same folder.
4. **A video where you show us your project,** as you would in a live interview. About 5 minutes, 10 at most. How to make it is just below.

**Without the AI chats and the video, the project is not reviewed.**

## The video: show us your project, as you would in a live interview

Imagine we are sitting across from you and we say, “Show us what you built.” Share your screen, turn your camera on, and talk us through it. About 5 minutes is enough, 10 at most.

We’d like to hear the story of your project:

- **What you built.** Open the page and use it, the way a customer would.
- **How the parts connect.** Trace one example from input to result. What could go wrong and how would you check it? You can use AI throughout. You don’t need to write or explain individual lines of code.
- **The decisions you made.** What did you choose, and why? What did you decide against?
- **How you steered the AI.** What did you ask for, and where did you have to change its direction?
- **What the AI got wrong.** Show us a real example.
- **How you fixed it.** How did you notice, and what did you do?

**Talk to us, don’t read to us.** In an interview you wouldn’t read your answers from a page, so please don’t do it here, and don’t ask AI to write a script. A few points on paper are fine. So are pauses, small mistakes and simple English. You built this, so nobody can explain it better than you.

**If you read from a script, we can’t take your project forward, because we can’t tell what you understand.**

## The next round: live, with your AI tools

If we shortlist you, we meet for 30 minutes on a video call. You share your screen, and we ask you to change something in your own page, live, using whatever AI tools you like, while you talk us through it.

## What we look at

- **Does it work?** We know every problem we put in the data. We’ll check which ones you found.
- **Is it well designed?** Would a first-time visitor understand it and enjoy it?
- **How do you prompt?** Clear asks, good context, steering the AI when it goes wrong, not just accepting its first answer.
- **Do you understand what you built?** Can you explain it simply?

explain

## Response:
12/28/2026, 9:01:19 PM · gpt-6-2

## 1\. What is FileSure?

FileSure is a platform that provides official information about Indian companies and LLPs, collected from the Ministry of Corporate Affairs (MCA).

It provides information such as company registration details, directors, revenue, profit, annual filings and official documents.

The problem is that these records are usually technical and difficult for an ordinary business owner to understand.

## 2\. What is your problem statement?

**Convert raw company filing data into an interactive, understandable company story.**

FileSure provides a JSON dataset containing the filings of a fictional company.

[careers.filesure.in](https://careers.filesure.in/public/data/filings.json?utm_source=chatgpt.com)

Your responsibility is to build a website that converts this raw data into meaningful information, so that a business owner, CA or lawyer can understand the company's history, financial performance and important events within one minute.

## 3\. What should your website look like?

I recommend building a product called **Company Story - FileSure**\.

## FileSure

Company intelligence

---

COMPANY OVERVIEW

# Aarohan Technologies Pvt. Ltd.

(Active) Incorporated in 2020

Latest revenue

# ₹2.4 Cr

↑ 20% YoY

Latest profit

# ₹32 L

↑ 28% YoY

**Financial journey**

Revenue and profit in ₹ lakh

**Company journey**

1. **2025 - Business expansion**
   
   Revenue increased by 20% compared to the previous year.
2. **2024 - Leadership change**
   
   A new director joined the company.
3. **2023 - Annual filing**
   
   Financial statements submitted.
4. **2020 - Company incorporated**
   
   The company began its registered journey.

---

**Data quality report**

Duplicate filings detected

Handled

Missing financial information

Flagged

Inconsistent date formats

Normalized

Illustrative UI concept only. The company name, financial values, events and data issues above are examples, not verified contents of the supplied JSON.

## 4\. Main modules to implement

| Module | Functionality |
|--------|--------|
| Company overview | Display company name, status and available registration information. |
| Executive summary | Explain the company's overall journey in simple English. |
| Financial dashboard | Revenue, profit, growth percentage and financial charts. |
| Company timeline | Display important events year by year. |
| Filing explorer | View, search and filter original filing records. |
| Data quality report | Identify data problems and explain how they were handled. |
| Responsive interface | Work properly on mobile, tablet and desktop. |
| Error handling | Handle empty, invalid and very large datasets. |

## 5\. Most important part - hidden data problems

They have intentionally introduced problems into the JSON dataset. They already know what those problems are and will evaluate how many you identify.

Potential problems to investigate include\:

| Possible problem | How to handle it |
|--------|--------|
| Duplicate filings | Identify duplicates without double-counting financial values. |
| Missing revenue | Display unavailable instead of zero. |
| Incorrect date format | Validate and normalize dates. |
| Unsorted records | Arrange events chronologically. |
| Invalid financial values | Flag them and exclude invalid values from calculations. |
| Conflicting financial records | Identify conflicts and explain the selection rule. |
| Missing financial years | Display gaps instead of inventing values. |
| Empty JSON | Display a meaningful empty state. |
| Very large JSON | Use pagination or virtualized lists. |
| Incorrect JSON structure | Display a clear validation error. |

These are potential issues, not confirmed issues. We need to inspect the actual JSON before deciding the cleaning rules.

**Don't silently correct everything.** Show the user what was wrong, how it was handled and whether it affects the financial analysis.

## 6\. Recommended tech stack

Since you already have experience with React and Tailwind CSS, I recommend keeping the architecture simple.

| Technology | Purpose |
|--------|--------|
| React.js + Vite | Frontend application |
| TypeScript | Type safety and reliable data processing |
| Tailwind CSS | Professional responsive UI |
| Recharts | Financial visualization |
| Zod | JSON schema validation |
| Lucide React | Icons |
| Vitest | Automated data-processing tests |
| Vercel | Free deployment |
| GitHub | Source code and AI chat history |

You don't need Spring Boot, FastAPI, PostgreSQL or authentication for this task. A frontend-only application is sufficient for the provided requirements.

## 7\. System architecture

Keep data processing separate from UI components. This makes the application easier to test, maintain and modify during your live interview.

## 8\. How they evaluate your project

---

**Total**

**100 marks**

### AI steering - 35 marks

This is the highest-scoring category. They don't simply want you to give one large prompt to AI and accept the generated project.

They want to see you actively involved in development\:

- Ask AI to analyze the dataset before writing code.
- Ask it to identify anomalies with evidence.
- Decide the architecture and justify your choices.
- Review the generated code and challenge incorrect assumptions.
- Test the financial calculations manually.
- Identify actual AI mistakes and correct them.
- Improve the UI through multiple iterations.

Keep every AI conversation, including unsuccessful attempts.

## 9\. Three-hour development plan

| Duration | Task |
|--------|--------|
| 0-25 minutes | Analyze JSON and identify data anomalies. |
| 25-40 minutes | Plan architecture and UI. |
| 40-75 minutes | Implement validation and data processing. |
| 75-120 minutes | Build dashboard, charts and timeline. |
| 120-145 minutes | Mobile responsiveness and edge-case testing. |
| 145-160 minutes | Deploy to Vercel and push to GitHub. |
| 160-180 minutes | Export AI chats and record demonstration video. |

## 10\. Final submission checklist

### Submission progress

/ completed

**Deadline\:** Thursday, 31 December 2026, 11:59 PM IST.

[careers.filesure.in](https://careers.filesure.in/project/send?utm_source=chatgpt.com)

## 11\. How to stand out from other candidates

Rather than building another ordinary analytics dashboard, focus on these differentiators\:

- **60-second company story\:** Automatically generate a simple business summary from verified data.
- **Explainable insights\:** Allow users to see which original filing supports each important insight.
- **Financial year comparison\:** Show how the business has grown or declined.
- **Transparent data quality\:** Explain anomalies, corrections and limitations.
- **Story mode and detailed view\:** Simple information for business owners and detailed records for CAs and lawyers.
- **Deterministic insights\:** Generate financial explanations from validated calculations rather than relying on an LLM that might hallucinate numbers.

You don't need to integrate an AI API into the website. They are evaluating how you use AI during development, not whether your final application contains a chatbot.

## 12\. What we should do first

**Do not start coding immediately.**

The correct development order is\:

Dataset analysis → Anomaly detection → Architecture → UI design → Implementation → Testing → Deployment.

Download the `filings.json` file and upload it here. We can analyze every record, identify the actual hidden problems, decide the exact functionality and then prepare the development prompts step by step.

That will also help demonstrate strong AI steering, which carries the highest marks in this assessment.

## Prompt:
12/28/2026, 9:10:15 PM

Use each chat’s Share button and paste that link, one on each line, up to 10. The address in your browser bar is private. Also save each chat as a Markdown file (.md) in a folder named ai-chats in your repository, with a chat-export browser extension. We don’t accept a project without it: we can’t always open share links, and a chat we can’t read counts as not sent
i need to do this also

## Response:
12/28/2026, 9:10:16 PM · gpt-6-2

Yes, this is **mandatory for your FileSure submission**\. Even if your project works perfectly, they will not review it without the AI chat history and demonstration video.

You need to submit your AI conversations in two formats.

## Step 1: Generate ChatGPT share links

For every conversation related to the FileSure project\:

1. Open the ChatGPT conversation.
2. Click **Share** at the top-right corner.
3. Create the share link.
4. Copy the generated link.
5. Paste it into the FileSure submission form.

The link should look like\:

`https://chatgpt.com/share/xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx`

Do not copy the normal conversation URL from your browser address bar.

You can submit up to 10 share links, one per line.

## Step 2: Install a chat-export extension

Since you are using Chrome, you can use a browser extension that supports exporting ChatGPT conversations to Markdown.

[chromewebstore.google.com](https://chromewebstore.google.com/search/chatgpt%20markdown%20export?utm_source=chatgpt.com)

After installing an extension\:

1. Open your FileSure ChatGPT conversation.
2. Click the extension icon.
3. Select Markdown (.md) as the export format.
4. Save the complete conversation.
5. Open the downloaded file and verify that both your prompts and AI responses are included in full.

Do not edit, shorten or remove unsuccessful prompts.

## Step 3: Create the `ai-chats` folder

Inside your project repository, maintain a structure like this\:

**filesure-company-story/**

ai-chats/

01-requirement-analysis.md

02-dataset-analysis.md

03-architecture-planning.md

04-ui-development.md

05-debugging-and-testing.md

src/

public/

tests/

README.md

package.json

.gitignore

These filenames are suggested examples. Each Markdown file should contain an actual exported conversation, not an AI-generated summary.

## Step 4: Push the chats to GitHub

After adding the exported files to your project, run\:

```bash
git add ai-chats/
git commit -m "Add complete AI development conversations"
git push origin main
```

## Step 5: Plan your AI conversations properly

Since **AI steering carries 35 out of 100 marks**, your conversations are important evidence of your development skills.

| Conversation | Purpose |
|--------|--------|
| Chat 1 - Current conversation | Understanding requirements |
| Chat 2 | Dataset analysis and hidden anomalies |
| Chat 3 | System architecture and technical decisions |
| Chat 4 | UI/UX design and implementation |
| Chat 5 | Data processing and financial calculations |
| Chat 6 | Testing, debugging and correcting AI mistakes |
| Chat 7 | Responsive design improvements |
| Chat 8 | Deployment and final verification |

You don't have to create eight separate conversations. You can continue in fewer chats, provided you export every conversation used for the task, including conversations in Cursor, Claude or other AI tools.

Before making your repository public, ensure your conversations do not contain API keys, passwords or other private credentials.

**Important\:** Save this current conversation too, because we have already started discussing your FileSure project. Throughout development, we should work step by step, validate the AI's output and make genuine technical decisions instead of generating the entire project with a single prompt.

## Prompt:
12/28/2026, 9:14:11 PM

no let me start from first ..give me first prompt to share fisrt link

## Response:
12/28/2026, 9:14:13 PM · gpt-6-2

Start a new ChatGPT conversation and upload the original `filings.json` along with the FileSure problem statement.

Your first conversation should focus on **requirement understanding and dataset analysis**, not code generation. This demonstrates that you are directing the AI rather than blindly accepting its output.

### Chat 1 - Requirement understanding and dataset analysis

Copy and paste this prompt\:

**standard: **

I am working on a take-home assignment for FileSure, a platform that provides official Indian company records and MCA filings.

My task is to build a responsive web page that transforms a fictional company's raw filing records into a meaningful story that business owners, CAs and lawyers can understand within one minute.

The main requirements are:
- Present the company's journey year by year.
- Visualize revenue and profit changes.
- Identify hidden data quality problems and explain how they are handled.
- Support both mobile and desktop screens.
- Handle empty, invalid and very large datasets.

I have attached the original filings.json dataset and the assignment requirements.

Before starting implementation, I want to understand the data and requirements thoroughly.

Please perform the following:

1. Explain the dataset structure and the purpose of each field.
2. Identify the different filing types and their business significance.
3. Examine every record and identify actual data anomalies, inconsistencies, duplicates, missing values and conflicting information.
4. Provide evidence for each identified issue, including the relevant record and field.
5. Suggest a reliable handling strategy for each issue without modifying the original dataset.
6. Explain how these issues could affect financial calculations and the company timeline.
7. Identify which meaningful business insights can be derived from the available data.
8. Separate confirmed findings from assumptions and potential issues.

Do not generate any implementation code yet. Do not invent missing information or silently correct financial records.

I want to review your findings and make the technical decisions before moving to architecture and implementation.

The assignment has a three-hour development timeframe, so prioritize accuracy, simplicity, usability and maintainability over unnecessary complexity.

### After receiving the response

- Cross-check the identified anomalies against the original JSON.
- Question any incorrect assumptions.
- Ask follow-up questions wherever necessary.
- Finalize the data-handling decisions.
- Generate the conversation's share link.
- Export the complete conversation as `01-requirements-and-data-analysis.md`\.

**Don't immediately move to the second chat.** Complete the dataset analysis first, because the entire project's accuracy depends on it.

Also retain this planning conversation, since FileSure requires every AI conversation used for the assignment.

## Prompt:
12/28/2026, 9:17:48 PM

what is the first step

## Response:
12/28/2026, 9:17:50 PM · gpt-6-2

## Step 1 - Download and understand the dataset

Before starting any coding\:

1. Download the original [careers.filesure.in](https://careers.filesure.in/public/data/filings.json?utm_source=chatgpt.com)\.
2. Create a new ChatGPT conversation.
3. Upload the downloaded JSON file.
4. Paste the complete FileSure assignment requirements.
5. Send the dataset analysis prompt I provided above.

### Why are we doing this first?

FileSure has intentionally included hidden problems in the dataset. We need to identify\:

- Company details and filing types.
- Year-wise company events.
- Revenue and profit records.
- Duplicate or conflicting records.
- Missing and invalid values.
- Other hidden data inconsistencies.

**Expected outcome\:** A complete understanding of the dataset and a clear strategy for handling each problem before writing any code.

Once the analysis is complete, export that conversation as `01-dataset-analysis.md` and generate its share link.

For now, just download the JSON file and start the analysis.

## Prompt:
12/30/2026, 8:53:43 PM

analyzed next step

## Response:
12/30/2026, 8:53:45 PM · gpt-6-2

## Step 2 - System architecture and technical planning

Now that you have analyzed the dataset, decide how the application should work technically before generating code.

System architecture carries **20 marks**, so your technical decisions should be clear and justified.

### Recommended tech stack

| Technology | Purpose |
|--------|--------|
| React + Vite | Frontend development |
| TypeScript | Type safety |
| Tailwind CSS | Responsive UI |
| Recharts | Revenue and profit visualization |
| Zod | Dataset validation |
| Vitest | Automated testing |
| Vercel | Deployment |

I recommend a frontend-only architecture because the assignment uses a static JSON dataset and does not require authentication, a database or a backend.

### Second prompt - Copy and paste

Continue in the dataset analysis conversation so that the AI has access to its previous findings.

**standard: **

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

### Expected architecture

**Original filings.json**

Immutable source data

**Validation layer**

Schema and field validation

**Data processing engine**

Normalization, duplicates and anomalies

**Analytics engine**

Financial calculations and timeline

**Insight generation**

Evidence-based business explanations

Financial dashboard

Company timeline

Data quality report

Proposed architecture - subject to the actual dataset findings

### Overall development progress

Step 1 - Dataset analysis

**Step 2 - System architecture (current)**

Step 3 - UI/UX planning

Step 4 - Core implementation

Step 5 - Testing and AI mistake correction

Step 6 - UI refinement

Step 7 - Deployment

Step 8 - AI chat export and video submission

Once you receive the architecture response, review it and understand how each module connects. This will also help you explain your technical decisions during the video and live interview.

## Prompt:
12/30/2026, 9:02:59 PM

next

## Response:
12/30/2026, 9:03:00 PM · gpt-6-2

## Step 3 - UI/UX design and planning

Now that the dataset analysis and architecture are completed, focus on designing a professional interface that allows a business owner to understand the company's story within **60 seconds**\.

Avoid making it look like a generic admin dashboard. It should feel like a professional company intelligence platform.

### Recommended page layout

## FileSure

Company Intelligence

---

# Company Name

Registration details · Incorporation date · Company status

**Your company in 60 seconds**

A concise, evidence-based summary of the company's journey, financial performance and significant changes.

Latest revenue

# ₹ -

Latest profit

# ₹ -

Revenue growth

# ₹ -

Profit margin

# ₹ -

**Financial performance**

● Revenue ● Profit

---

**Year-by-year company journey**

1. **Latest year**
   
   Significant events and supporting filings
2. **Previous year**
   
   Significant events and supporting filings
3. **Earlier years**
   
   Significant events and supporting filings
4. **Incorporation**
   
   Significant events and supporting filings

---

**Data quality and transparency**

Detected issues, handling decisions and impact on calculations.

---

**Original filing records**

Proposed wireframe only. Actual values, events and charts must come from the validated dataset.

## Third prompt - Copy and paste

**standard: **

Now that the dataset analysis and system architecture are finalized, I want to design the UI/UX of the FileSure company story application.

The target users are business owners, Chartered Accountants and lawyers. A first-time visitor should understand the company's journey and financial performance within 60 seconds without any instructions.

I do not want a generic admin dashboard. I want a premium, professional, modern company intelligence platform that feels ready for production on filesure.in.

Design the interface with the following sections:

1. Company overview with available registration details.
2. A 60-second executive summary generated from validated data.
3. Financial KPI cards displaying revenue, profit, growth and profit margin wherever available.
4. Interactive revenue and profit charts with year-wise comparisons, tooltips and clearly labelled units.
5. A chronological company journey with expandable events and supporting filing references.
6. Key business insights highlighting significant changes, risks and financial trends supported by the data.
7. A transparent data quality report showing detected anomalies, affected records, handling decisions and their impact on calculations.
8. A searchable and filterable original filing explorer.
9. Appropriate loading, empty, invalid-data and large-dataset states.

Design requirements:

- Clean white background with navy blue and subtle teal accents.
- Professional typography and consistent spacing.
- Clear visual hierarchy.
- Meaningful icons and minimal animations.
- Mobile-first responsive design.
- Accessible colours, keyboard navigation and readable chart labels.
- No unnecessary decorative elements or excessive empty space.
- Avoid excessive cards and unnecessary navigation.
- Display unavailable information honestly instead of inventing values.
- Use the actual dataset rather than hardcoded sample financial figures.

Provide the desktop and mobile layouts, component hierarchy, design system, user journey and interaction behaviour.

Explain how the design helps each target user understand the company quickly.

Do not implement the application yet. I want to review and finalize the design before proceeding to development.

## Development progress

Step 1 - Dataset analysis

Step 2 - System architecture

**Step 3 - UI/UX design (current)**

Step 4 - Core implementation

Step 5 - Testing and debugging

Step 6 - UI refinement

Step 7 - Deployment

Step 8 - Final submission

Review the generated design and give your own feedback before proceeding. This demonstrates genuine AI steering, rather than simply accepting the AI's first suggestion.

## Prompt:
12/30/2026, 9:03:32 PM

next

## Response:
12/30/2026, 9:03:33 PM · gpt-6-2

## Step 4 - Core implementation

Now you can start developing the actual application using the finalized dataset analysis, architecture and UI design.

At this stage, prioritize **working functionality and accurate financial calculations** over animations and visual effects.

### Fourth prompt - Complete project implementation

Copy and paste this prompt into your AI coding tool, such as Cursor, Claude Code or Antigravity. Provide the original JSON and the finalized analysis and architecture.

**standard: **

Act as a senior full-stack developer and implement the FileSure Company Story application based on our finalized dataset analysis, system architecture and UI/UX design.

## Objective

Build a production-quality, responsive web application that transforms raw MCA company filings into an understandable company story within 60 seconds.

## Technology stack

- React.js with Vite
- TypeScript
- Tailwind CSS
- Recharts
- Zod
- Lucide React
- Vitest

Use a frontend-only architecture. Do not introduce an unnecessary backend, database, authentication system or external AI API.

## 1. Data processing engine

- Read the original filings.json file.
- Preserve the original dataset without modifying it.
- Implement schema and field-level validation.
- Normalize supported date and financial formats.
- Detect and handle all confirmed anomalies identified during our previous analysis.
- Prevent duplicate financial records from affecting calculations.
- Distinguish missing values from actual zero values.
- Preserve negative financial values when valid.
- Handle conflicting records using the previously agreed resolution strategy.
- Maintain references to original records for traceability.
- Generate a structured data quality report.

## 2. Financial analytics engine

Implement reusable, independently testable functions for:

- Year-wise revenue.
- Year-wise profit or loss.
- Year-over-year revenue growth.
- Profit growth where meaningful.
- Profit margins.
- Highest and lowest financial performance.
- Significant financial changes.
- Missing financial years.

Ensure calculations are mathematically correct. Handle division by zero, missing values and negative base values appropriately. Do not generate misleading growth percentages.

Use consistent Indian currency formatting, including lakh and crore where appropriate.

## 3. Company story engine

Generate a concise, deterministic company story from validated records.

Include:

- Company incorporation and registration details.
- Important year-wise events.
- Financial performance.
- Leadership changes, if available.
- Significant filing events.
- Business growth or decline.
- Relevant data limitations.

Every factual insight must be supported by the dataset. Do not invent business events or claim that one event caused another without evidence.

## 4. Frontend implementation

Build the following functional components:

- Company overview.
- 60-second executive summary.
- Financial KPI cards.
- Interactive revenue and profit charts.
- Year-by-year company timeline.
- Key business insights.
- Data quality and transparency report.
- Searchable and filterable filing explorer.
- Expandable original record details.

Implement meaningful interactions rather than decorative or non-functional buttons.

## 5. Data quality transparency

For each detected anomaly, display:

- Issue category.
- Affected filing record.
- Original value.
- Handling strategy.
- Impact on calculations.
- Whether the issue was resolved, excluded or remains uncertain.

Allow users to inspect the original evidence.

## 6. UI/UX requirements

Follow the finalized design system.

- Premium financial intelligence interface.
- Clean white background, navy blue and subtle teal accents.
- Professional typography.
- Consistent spacing and alignment.
- Responsive charts and timeline.
- Accessible tooltips and interactive components.
- Mobile-friendly navigation.
- Minimal, purposeful animations.
- No unnecessary empty space.
- No hardcoded financial figures.
- No generic placeholder content in the final application.

## 7. Edge-case handling

The application must gracefully handle:

- Empty datasets.
- Invalid JSON.
- Incorrect data structures.
- Missing fields.
- Invalid dates.
- Duplicate records.
- Conflicting records.
- Zero revenue.
- Negative profit.
- Missing financial years.
- Unsorted filings.
- Very large datasets.

Use pagination or virtualization for large filing lists where appropriate. Avoid application crashes and misleading financial results.

## 8. Automated testing

Use Vitest to test:

- Data validation.
- Normalization.
- Duplicate detection.
- Confirmed dataset anomalies.
- Financial calculations.
- Missing and invalid values.
- Timeline ordering.
- Insight generation.
- Large dataset handling.

Include expected results calculated independently from representative input records.

## 9. Code quality

- Follow the finalized modular folder structure.
- Separate business logic from presentation components.
- Use reusable functions and components.
- Maintain strict TypeScript typing.
- Avoid unnecessary dependencies.
- Remove unused code.
- Never silently suppress data quality problems.

## 10. Implementation process

Implement the project in the following order:

Phase 1: Project initialization and data ingestion.
Phase 2: Validation, normalization and anomaly detection.
Phase 3: Financial analytics and company story generation.
Phase 4: Frontend components and responsive design.
Phase 5: Automated testing and integration.

After each phase:

- Explain what was implemented.
- List the files created or modified.
- Explain important technical decisions.
- Run the relevant tests.
- Report actual test results and unresolved issues.
- Identify assumptions requiring my approval.

Do not proceed to the next phase until I review the current implementation.

## 11. Final deliverables

- Complete working application.
- Original, unchanged filings.json.
- Modular source code.
- Automated test suite.
- README with installation instructions, architecture, data-handling decisions and limitations.
- Production-ready build suitable for Vercel deployment.

Start with Phase 1. Do not generate the entire application in one uncontrolled step. I want to review and validate the implementation throughout development.

## How the implementation should work

## Development progress

Step 1 - Dataset analysis

Step 2 - System architecture

Step 3 - UI/UX design

**Step 4 - Core implementation (current)**

Step 5 - Testing and AI mistake correction

Step 6 - UI refinement

Step 7 - Deployment

Step 8 - Final submission

**Important for your FileSure assessment\:** Whenever the AI generates an incorrect calculation, overlooks an anomaly or makes an unsupported assumption, investigate it and provide a corrective prompt. Preserve those genuine interactions in your AI chat history.

They will be valuable evidence for your AI steering score and your demonstration video.

## Prompt:
12/30/2026, 9:12:52 PM

keep this as refernece and please make animated aattractive frontend for this website..give me the complete prompt includig ui and backend implementation

[Attachment: 143bd2a4187d066b0ce121f6fff8579d_720w.mp4]

## Response:
12/30/2026, 9:12:56 PM · gpt-6-2

> **Previewed video frames over time**
>
> 
>
> **Previewing video frames over time**
>
>
> Worked for 18s

I reviewed your reference video. It uses a premium, modern website design with bold typography, floating cards, overlapping visual elements, colourful accents, smooth section transitions and an editorial-style layout.

We can adapt this design style to FileSure instead of creating a traditional financial dashboard.

## 1\. Design concept - Every company has a story

The website should visually transform scattered company filings into an organized, meaningful business journey.

[![Cashlix FinTech Landing Page by Drewl on Dribbble](https://images.openai.com/static-rsc-4/MYRM1bNLxZx4kv2BaiKts1OgV-UNpf3Yor3kAGzOhqCMcBaBL2YSVX3WZBquuoTYrZ3Z12307hHqc5n8GyylwlIrbQPwOJnc7Z3RbGvKxaGnAC-x0M8Hw3kzSw8erVURR3Aw4xLvY5AH6MjIY4V-NSPnl0eR7bm9lKTFCgNPTXaK9M6VhGkDntr0orAG5ScF?purpose=fullsize)](https://dribbble.com/shots/19510430-Cashlix-FinTech-Landing-Page)

**Animated hero section**

Floating documents transform into meaningful company information.

[![Financial Analytics | Modern Fintech Solutions for Singapore's International Businesses](https://images.openai.com/static-rsc-4/rflv6H2yKj6rETul3iZYkHMhD74HPisITyXlmfL4yyBEkHi4J0shspV24YG_WAbXDLe8CzJnlT7aeNWf_3yazVu22lXjZ47sI6x0fZJpUGA6L4YJlPb78YW8Y9hsEe4uPuNtzfAugIj4B2yfuM1x8figSgTwfDqNDgd5-dj-7ePLrG4Nn3p0CL5h8a3plqa-?purpose=fullsize)](https://finedge-sg.com/financial-analytics/)

**Financial intelligence**

Animated financial charts and KPI cards.

[![Safran | Corporate website :: Behance](https://images.openai.com/static-rsc-4/x-X7uRoJR0s0mA7oaOY-u5YEgfgc_YPYhyVzXYwc4OdzcCrSCC0A5JOsQ0QV5fEKjlpOOZ3FP7CnVvH8zNRzz-qP7VOksREbDmp7mEUgE_JCI9O1Lj9889QpdnfHMq8QQPGnnhbvO4Yfgj4itBypFZuRuwr36vu3GAw1P9jKyCpmdOU6UuXjXKLAHY6BM9HF?purpose=fullsize)](https://www.behance.net/gallery/153194225/Safran-Corporate-website)

**Company journey**

Scroll-driven year-by-year storytelling.

[![Bento Grids | Aceternity UI Blocks](https://images.openai.com/static-rsc-4/CMLpvMN9QfatsX3J-1Ui1kOuepJZJRLw7IkXxjwofWEpIqyrkRXYmkpzTSd0lAqu_5cUSPtH3EJzk8BmYAyTEZBompgcO-FNzyfyMJ7NrhBZSYotySvAAYgYCPpzlt5DijsCwbsuaVwKxFQeg3kfS-17uPibW-vMlTeghxtY3QqvvbBCpAbyP0WPUHRp-yuh?purpose=fullsize)](https://ui.aceternity.com/blocks/bento-grids)

**Business insights**

Interactive cards with meaningful financial information.

Additional visual inspiration for adapting the uploaded reference to a financial intelligence platform.

## 2\. Animated website storytelling

Conceptual animation sequence, not actual financial data.

The transformation should happen through smooth web animations rather than a compulsory introductory video. Users should be able to access the actual company information immediately.

## 3\. Complete development prompt

I have selected **React with TypeScript for the frontend and FastAPI for the backend** because you specifically requested full-stack implementation. A database is unnecessary for this static dataset assignment.

Upload the reference video, original `filings.json`, and your previous analysis along with this prompt to your coding tool.

**standard: **

# Project: FileSure - Every Company Has a Story

Act as an expert full-stack developer, creative frontend engineer, motion designer, financial data analyst and UI/UX designer.

Build a complete, fully functional, production-quality web application for the FileSure take-home assignment.

## 1. Project objective

FileSure provides official Indian company records, financial information and MCA filings.

The objective is to transform a fictional company's raw filing records into a visually attractive, interactive and meaningful company story that business owners, Chartered Accountants and lawyers can understand within 60 seconds.

This should not look like a generic admin dashboard, a basic college project or a standard AI-generated website.

Build a premium financial storytelling experience that combines creative frontend design with reliable backend data processing.

## 2. Design reference

Use the attached reference video as the primary visual and motion-design inspiration.

Adapt its following characteristics:

- Bold editorial typography.
- Floating and overlapping cards.
- Smooth entrance animations.
- Creative visual compositions.
- Modern minimalistic navigation.
- Colourful visual accents against clean backgrounds.
- Smooth section transitions.
- Interactive card layouts.
- Balanced typography and spacing.
- Premium product website presentation.

Do not copy the reference website's artwork, branding, marketplace functionality or unrelated content.

Transform its visual language into a professional financial intelligence platform.

## 3. Technology stack

### Frontend

- React.js with Vite.
- TypeScript.
- Tailwind CSS.
- Framer Motion for component animations.
- GSAP and ScrollTrigger for carefully selected scroll-based storytelling effects.
- Recharts for interactive financial charts.
- Lucide React for icons.
- TanStack Query for API requests and caching.
- React Router only if separate routes are necessary.
- Vitest and React Testing Library.

### Backend

- Python FastAPI.
- Pydantic for schema and field validation.
- Python Decimal for accurate financial calculations.
- Uvicorn.
- Pytest for backend testing.
- Standard Python JSON processing.
- Environment-based CORS configuration.

### Deployment

- Frontend: Vercel.
- Backend: Render free tier or a compatible free serverless deployment.
- Source control: GitHub.

Do not introduce a database, authentication system, paid API or unnecessary microservices.

The supplied JSON is the immutable source of truth.

## 4. Creative storytelling concept

Main theme:

"Every company has a story. Discover it beyond the filings."

The website should visually communicate this transformation:

Raw filings → Validated records → Financial intelligence → Company story.

The visitor should feel that complex corporate documents are being transformed into clear, understandable business information.

## 5. Navigation bar

Create a clean, sticky navigation bar.

Include:

- FileSure-inspired wordmark.
- Overview.
- Company Journey.
- Financials.
- Data Quality.
- Filings.
- View Company Story button.

Features:

- Smooth scrolling to corresponding sections.
- Active section indicator.
- Subtle glass effect when scrolling.
- Responsive mobile navigation.
- Functional keyboard navigation.
- No unnecessary menu items.

Identify the website as an independent assignment demonstration rather than an official FileSure product.

## 6. Animated hero section

Create a premium editorial hero section inspired by the reference video.

Main headline:

"Every company has a story."

Supporting headline:

"Discover it beyond the filings."

Description:

"Transform complex corporate records into clear financial insights, meaningful milestones and a complete company journey."

Hero animation:

1. Multiple filing document cards appear from different directions.
2. Cards float with subtle rotation and depth.
3. Filing cards contain actual available filing identifiers, years and types from the dataset.
4. Cards arrange themselves into an organized composition.
5. Selected financial and company information appears.
6. A subtle visual connection illustrates how filings become insights.
7. The composition settles into a clean company overview.

Use Framer Motion staggered animations, transforms and subtle parallax.

Include:

- Explore Company Story button.
- View Original Filings button.
- Actual company identity when available.
- A visible fictional dataset disclosure.

Keep the initial animation short, approximately 2-3 seconds.

Do not block users with a loading video, forced animation or long splash screen.

The main information must remain accessible immediately.

## 7. Company overview section

Create a premium bento-grid layout.

Display actual available information:

- Company name.
- CIN or relevant registration identifier.
- Incorporation date.
- Company status.
- Company category.
- Available director information.
- Latest available financial year.
- Total original filings.

Do not invent company information.

For unavailable fields, display "Not available in the supplied filings."

Animations:

- Staggered card entrance.
- Subtle hover elevation.
- Smooth layout transitions.
- Count-up animations for valid numeric values.
- Restrained accent colours.

## 8. Company in 60 seconds

Create a prominent executive summary section.

Generate a concise, understandable company summary from validated records.

Include:

- How the company began.
- How it developed over time.
- Financial performance.
- Important recorded milestones.
- Significant changes.
- Relevant data limitations.

Use deterministic templates and validated calculations rather than an external LLM.

Highlight important figures within the summary.

Provide source references that allow users to inspect the supporting filing.

Do not claim causation or business expansion unless supported by the records.

## 9. Animated company journey

Create an immersive year-by-year storytelling section.

Desktop layout:

- Sticky year indicator on the left.
- Vertical timeline in the centre.
- Animated event cards on the right.

Mobile layout:

- Compact single-column timeline.
- Expandable year sections.
- Readable event descriptions.

Scroll-based animations:

- Timeline progress fills as the user scrolls.
- Year labels transition smoothly.
- Filing cards reveal progressively.
- Active year receives subtle emphasis.
- Important events have appropriate icons.

Display relevant available events such as:

- Incorporation.
- Annual filings.
- Financial statements.
- Director appointments or resignations.
- Registered office changes.
- Other significant events supported by the dataset.

Separate filing dates from financial reporting periods.

Allow each event to expand and display the original filing reference.

Do not generate fictional events to fill missing years.

## 10. Financial performance section

Create an attractive financial intelligence section.

Display KPI cards for:

- Latest available revenue.
- Latest available profit or loss.
- Revenue growth.
- Profit margin.
- Highest recorded revenue.
- Other meaningful supported metrics.

Every metric must be calculated dynamically from validated records.

Animations:

- Count-up effect for financial values.
- Smooth chart line drawing.
- Animated bar chart entrances.
- Hover tooltips.
- Smooth chart transitions when changing filters.

Charts:

- Revenue trend.
- Profit and loss trend.
- Year-over-year revenue comparison.
- Profit margin trend when supported.

Provide:

- Financial year filters.
- Revenue and profit visibility toggles.
- Clear currency units.
- Accessible chart legends.
- Original filing references.
- A tabular alternative to charts.

Use Indian currency formatting with lakh and crore where appropriate.

Preserve negative profits and valid zero values.

Represent missing financial years as gaps, not invented values or misleading zeroes.

Avoid misleading dual-axis charts.

## 11. Business insights section

Create an editorial-style bento grid inspired by the reference video.

Generate evidence-based insights such as:

- Strongest recorded financial year.
- Revenue growth or decline.
- Profitability changes.
- Loss-making periods.
- Significant filing activity.
- Missing reporting periods.
- Important company events.

Each insight must include:

- Clear headline.
- Short explanation.
- Supporting financial value or event.
- Relevant reporting period.
- Original filing reference.
- Any applicable limitation.

Use subtle semantic colours for positive, negative and neutral information.

Do not present incomplete data as confirmed business risk.

## 12. Data quality and transparency section

This is one of the most important sections of the assignment.

Build a professional data quality centre that clearly explains the hidden problems identified in the original dataset.

Include:

- Total original records.
- Accepted records.
- Excluded records.
- Duplicate records.
- Detected anomalies.
- Unresolved conflicts.
- Records with incomplete information.

Ensure all counts have clearly defined meanings and reconcile where appropriate.

For each confirmed anomaly, display:

- Issue type.
- Affected record.
- Original field and value.
- Reason it was flagged.
- Handling strategy.
- Effect on calculations.
- Resolution status.
- Original record reference.

Possible anomaly categories to investigate:

- Duplicate records.
- Missing fields.
- Invalid dates.
- Conflicting financial values.
- Inconsistent financial formats.
- Incorrect units.
- Unsorted records.
- Missing reporting periods.
- Invalid record structures.

Use the actual dataset analysis to determine which issues exist.

Do not claim that every possible issue is present.

Provide an expandable before-and-after comparison showing the original record and the processed representation.

The original JSON must remain unchanged.

Use restrained animations for issue cards and expandable explanations.

## 13. Original filings explorer

Build a fully functional filing explorer.

Features:

- Search by filing type, year, identifier or available text.
- Filter by financial year.
- Filter by filing category.
- Filter by validation status.
- Sort by available dates.
- Pagination or virtualization.
- Expandable filing details.
- Original JSON record viewer.
- Highlight affected fields for anomalous records.
- Clear all filters functionality.
- Meaningful no-results state.

On desktop, use a clean responsive table.

On mobile, transform the table into readable filing cards.

Ensure all displayed records are traceable to the original dataset.

## 14. Backend architecture

Build a modular FastAPI backend.

Data flow:

Original filings.json
→ JSON ingestion
→ Schema validation
→ Field-level validation
→ Normalization
→ Anomaly detection
→ Conflict and duplicate handling
→ Financial calculations
→ Timeline generation
→ Insight generation
→ API responses
→ React frontend.

Keep each responsibility separate.

Recommended backend structure:

    backend/
        app/
            main.py
            config.py
            api/
                company.py
                financials.py
                timeline.py
                filings.py
                data_quality.py
            models/
                filing.py
                financial.py
                company.py
                anomaly.py
            services/
                data_loader.py
                validator.py
                normalizer.py
                anomaly_detector.py
                financial_engine.py
                timeline_engine.py
                insight_engine.py
            utils/
                currency.py
                dates.py
            data/
                filings.json
        tests/
        requirements.txt
        .env.example

Adapt the models to the actual dataset schema.

Do not invent fields that are not present.

## 15. Backend API endpoints

Implement functional REST APIs.

GET /api/health

Return backend health and dataset availability.

GET /api/company

Return validated company overview.

GET /api/company/summary

Return the deterministic executive summary.

GET /api/financials

Return year-wise financial information and calculated metrics.

GET /api/timeline

Return chronologically organized company events.

GET /api/insights

Return evidence-based business insights.

GET /api/data-quality

Return anomaly details, handling decisions and processing statistics.

GET /api/filings

Support search, filtering, sorting and pagination.

GET /api/filings/{record_id}

Return the original record, normalized representation and associated issues.

GET /api/company/story

Return the consolidated information needed for the initial frontend experience, reducing unnecessary network requests.

Use stable record identifiers. Generate internal identifiers when necessary without modifying the original records.

Return consistent response schemas and appropriate HTTP status codes.

## 16. Financial calculation requirements

Implement accurate and reusable financial calculation functions.

Revenue growth:

(Current revenue - Previous revenue) / Previous revenue × 100.

Calculate only when the comparison is meaningful and the required periods are available.

Profit margin:

Profit / Revenue × 100.

Handle:

- Missing financial information.
- Division by zero.
- Negative values.
- Negative or zero comparison bases.
- Inconsistent units.
- Conflicting financial records.
- Missing reporting periods.

Do not treat missing values as zero.

Do not calculate year-over-year growth across non-consecutive financial years without clearly labelling the comparison.

Use Decimal for backend calculations.

Preserve precision in API responses and apply display rounding only where appropriate.

## 17. Data processing requirements

Preserve the supplied original JSON file.

Create separate processed representations.

Use the previously confirmed dataset anomalies and agreed handling strategies.

For duplicates:

- Identify true duplicates using relevant record identity and content.
- Avoid removing legitimate separate filings.
- Prevent double-counting.

For conflicting records:

- Apply a documented selection rule only when supported by the dataset.
- Preserve all original records.
- Flag unresolved conflicts.
- Exclude ambiguous values from affected calculations when necessary.

For dates:

- Parse supported date formats.
- Flag invalid dates.
- Preserve the original date value.
- Distinguish reporting period from filing date.

For missing values:

- Preserve null or unavailable status.
- Explain how missing information affects the story.

Every transformation must be transparent and traceable.

## 18. Error handling and resilience

The application must handle:

- Empty JSON datasets.
- Malformed JSON.
- Incorrect top-level structure.
- Missing required fields.
- Invalid records.
- Invalid financial values.
- Duplicate and conflicting records.
- Missing financial years.
- Very large datasets.
- Backend unavailability.
- Network failures.
- API timeouts.

Create meaningful frontend states:

- Skeleton loading.
- Empty dataset.
- Partial data available.
- Invalid dataset.
- Backend unavailable.
- Retry action.
- No matching filings.

Process the dataset once where practical and cache the validated result.

Avoid recalculating the entire dataset on every API request.

Use efficient indexing and pagination for large datasets.

Do not crash the entire application because of one invalid record.

## 19. Frontend folder structure

Use a modular architecture:

    frontend/
        src/
            components/
                navigation/
                hero/
                company/
                financials/
                timeline/
                insights/
                data-quality/
                filings/
                common/
            animations/
            hooks/
            services/
                api.ts
            types/
            utils/
            pages/
            styles/
            App.tsx
            main.tsx
        tests/
        public/
        package.json
        .env.example

Keep animation logic separate from financial and business logic.

## 20. Visual design system

Create a premium editorial financial website.

Colour palette:

- Background: #F8F9FC
- Surface: #FFFFFF
- Primary text: #101828
- Secondary text: #667085
- Primary blue: #315CF5
- Teal: #0D9488
- Soft blue: #E8EEFF
- Soft lavender: #F0EAFF
- Soft mint: #E6F7F0
- Warning: #D97706
- Error: #DC2626

Typography:

- Headings: Manrope or Plus Jakarta Sans.
- Body: Inter.
- Financial values: Tabular numeric formatting.

Design characteristics:

- Large editorial headlines.
- Strong visual hierarchy.
- Clean backgrounds.
- Soft shadows.
- Rounded cards.
- Subtle borders.
- Asymmetrical compositions where appropriate.
- Balanced whitespace.
- Professional financial charts.
- High readability.

Avoid:

- Generic purple-gradient AI dashboards.
- Excessive glassmorphism.
- Excessive decorative icons.
- Large unnecessary blank spaces.
- Distracting animations.
- Unrelated stock photographs.
- Fake statistics.
- Non-functional buttons.

Use custom SVG document illustrations and data-driven cards for the hero section.

## 21. Animation system

Use Framer Motion for:

- Hero card entrances.
- Staggered content reveals.
- Hover interactions.
- Expandable panels.
- Layout transitions.
- KPI count-up animations.
- Mobile menu transitions.

Use GSAP ScrollTrigger selectively for:

- Scroll-driven timeline progress.
- Sticky storytelling elements.
- Document-to-insight transformations.
- Section reveal effects.

Do not apply both animation libraries to the same transform simultaneously.

Ensure animations:

- Remain smooth on mobile.
- Do not block navigation.
- Do not hide important information.
- Do not cause layout shifts.
- Clean up animation instances correctly.
- Respect prefers-reduced-motion.
- Degrade gracefully on low-powered devices.

Prefer transform and opacity animations for performance.

## 22. Mobile responsiveness

Design for:

- 360px mobile.
- 390px mobile.
- 768px tablet.
- 1024px laptop.
- 1440px desktop.

Requirements:

- No horizontal page overflow.
- Readable financial figures.
- Responsive charts.
- Touch-friendly controls.
- Single-column mobile storytelling.
- Collapsible filing records.
- Simplified mobile animations.
- Accessible mobile navigation.

Test all major interactions on mobile and desktop.

## 23. Accessibility and performance

Implement:

- Semantic HTML.
- Keyboard-accessible controls.
- Visible focus indicators.
- Accessible labels.
- Sufficient colour contrast.
- Reduced-motion support.
- Text alternatives for chart information.
- Lazy loading for non-critical components.
- Efficient rendering of long lists.
- Optimized SVG assets.
- API caching.
- Minimal dependency usage.

The website must remain useful even when animations are disabled.

## 24. Testing requirements

Backend tests using Pytest:

- Dataset validation.
- Confirmed anomalies.
- Duplicate handling.
- Conflicting records.
- Financial calculations.
- Missing values.
- Zero revenue.
- Negative profit.
- Invalid dates.
- Timeline ordering.
- Empty and malformed datasets.
- Large dataset processing.
- API responses and pagination.

Frontend tests:

- Loading and error states.
- Navigation.
- Financial rendering.
- Chart filters.
- Filing search and filtering.
- Expandable data quality records.
- Responsive behaviour.
- Reduced-motion behaviour.

Independently verify representative financial calculations against the original records.

Report actual test results. Never claim tests passed unless they were executed successfully.

## 25. Deployment requirements

Prepare the frontend for Vercel deployment.

Frontend environment variable:

VITE_API_BASE_URL

Prepare the backend for Render or a compatible free deployment.

Include:

- requirements.txt.
- Appropriate start command.
- Environment-based CORS settings.
- Health endpoint.
- Production configuration.

Account for free-tier backend cold starts using clear loading and retry states.

Ensure the deployed website opens publicly without authentication.

Do not hardcode localhost in production API requests.

## 26. Documentation

Create a professional README containing:

- Project overview.
- Live website link once deployed.
- Architecture diagram.
- Technology stack.
- Installation instructions.
- API documentation.
- Data processing strategy.
- Actual confirmed dataset anomalies.
- Financial calculation rules.
- Testing instructions and results.
- Design decisions.
- Known limitations.
- Deployment instructions.

Create an ai-chats directory.

Do not generate fake AI conversation logs or rewrite existing chats.

I will manually export my complete, unedited AI conversations into this directory.

## 27. Implementation workflow

Before writing code, inspect the original dataset, reference video and previous analysis.

Implement in phases:

Phase 1: Project setup and backend data ingestion.

Phase 2: Validation, anomaly detection and financial processing.

Phase 3: Backend API implementation and testing.

Phase 4: Premium frontend layout and animated hero.

Phase 5: Company timeline, charts and business insights.

Phase 6: Data quality centre and filing explorer.

Phase 7: API integration, responsiveness and accessibility.

Phase 8: Automated testing, bug fixes and deployment preparation.

After each phase:

- Explain the implementation.
- List modified files.
- Report actual tests executed.
- Identify unresolved problems.
- Explain assumptions and technical trade-offs.
- Allow me to review and correct the implementation.

Do not silently replace existing architectural decisions.

## 28. Final acceptance criteria

The final application must:

- Transform the original dataset into a meaningful company story.
- Present accurate year-by-year events.
- Display accurate revenue and profit information.
- Identify and explain actual hidden data quality problems.
- Preserve the original dataset.
- Provide a premium animated frontend inspired by the reference video.
- Have a fully working backend and API integration.
- Handle empty, invalid and large datasets.
- Work on mobile and desktop.
- Provide evidence for displayed insights.
- Be publicly deployable.
- Contain no fake financial data or fabricated business events.

Build this as a professional product that could realistically be presented to the FileSure engineering team.

Prioritize functionality, financial accuracy, transparent data handling and first-time usability over decorative complexity.

Begin with inspecting the supplied files and confirming the implementation plan, then start development.

## 4\. Final website flow

## 5\. What will make your project stand out?

| Ordinary submission | Your proposed submission |
|--------|--------|
| Static dashboard | Animated financial storytelling |
| Basic financial cards | Interactive financial intelligence |
| List of filing records | Scroll-driven company journey |
| Silent data cleaning | Transparent anomaly explanations |
| Hardcoded summaries | Evidence-based dynamic insights |
| Basic frontend | Modular frontend and backend |
| Generic design | Reference-inspired editorial design |
| Financial figures alone | Traceable supporting evidence |

**One important consideration\:** FileSure gives only 10 marks for design, while AI steering, architecture and functionality together carry 75 marks. The full-stack architecture and animation libraries are my proposed choices, not assignment requirements. If development time becomes limited, simplify the animations or backend deployment rather than compromising data accuracy, testing or submission requirements.

The goal is to impress them visually in the first five seconds and technically within the next minute.

## Prompt:
12/30/2026, 10:38:13 PM

the website should have what..whether i need to concentrate on one company or what

## Response:
12/30/2026, 10:38:15 PM · gpt-6-2

**Yes, you need to concentrate on only ONE company** - the fictional company provided in the `filings.json` dataset.

FileSure explicitly states\:

> Build a page that turns one made-up company’s filings into a story a business owner understands in a minute.

You are not expected to recreate the entire FileSure platform. You are building a **single-company intelligence and storytelling page**\.

## 1\. What exactly should your website contain?

## FileSure

Company Story

---

COMPANY PROFILE

# Company Name

CIN · Incorporation date · Company status

**The company in 60 seconds**

A simple summary of how the company started, its financial journey and significant recorded events.

---

**Financial journey**

---

**Company history**

1. **Incorporation**
   
   How the company started.
2. **Annual filings**
   
   Year-wise financial and corporate events.
3. **Significant changes**
   
   Important events supported by filing records.
4. **Latest reporting year**
   
   Most recent available company information.

---

**Key business insights**

**Financial growth**

Revenue and profitability trends

**Important findings**

Evidence-based observations

---

**Data quality report**

Detected problems, original values and how they were handled.

---

**Original filing records**

Illustrative website wireframe. Chart values are examples, not figures from your dataset.

## 2\. Mandatory features

| Feature | Purpose | Priority |
|--------|--------|--------|
| Company overview | Understand which company is being analyzed | Essential |
| Company story | Understand the business within one minute | Essential |
| Year-wise timeline | Understand what happened each year | Essential |
| Revenue and profit charts | Understand financial performance | Essential |
| Data anomaly detection | Identify hidden problems | Essential |
| Data handling explanation | Explain how problems were resolved | Essential |
| Mobile responsiveness | Support mobile and laptop users | Essential |
| Edge-case handling | Support empty, invalid and large datasets | Essential |
| Filing explorer | Inspect original records | Recommended |
| Animated storytelling | Improve presentation and experience | Recommended |
| Source references | Verify displayed information | Recommended |

## 3\. What you do NOT need to build

| Feature | Required? |
|--------|--------|
| Multiple company profiles | No |
| Company search engine | No |
| Login and registration | No |
| Admin dashboard | No |
| Subscription plans | No |
| Payment gateway | No |
| Live MCA API integration | No |
| AI chatbot | No |
| Database | No |
| Company comparison | No |
| Separate marketing landing page | No |

## 4\. How should the animation work?

Instead of creating a generic landing page about FileSure, make the animation tell the story of the **specific company**\.

[![Dockal](https://images.openai.com/static-rsc-4/kQ7_LqKV84nL8WlWjKS5iMHRshYBJCKbZ3tGQD4_KRBri-FFzK6MwClviCSy8lqHeB2ZZ6f5ifNvH9ugS7sVjryEAwq-5cv-d_hU75b-1Wp5-mNHUrvxhpjKktu-UEMrRjHDzDCT4n3TFXxlyN76bu023gWxvJXkWAv980PoHszgGKwVw_Ng4ZQ2yT39qXxz?purpose=fullsize)](https://dockal.org/)

**Scene 1 - Raw filings**

Original filing documents appear as floating cards.

[![Modern business infographic for company milestones timeline template with line icons - blue version](https://images.openai.com/static-rsc-4/LZ7us6kag16s5ZrRr825BANNl5AFfmA27Mx1J5F8nGO9LBr9CpRbYiLNIOWX4mxR1u0k9mKUw0wYYR72Rkh476ugOib5FymGmfpGAoWWqcdpXhgxixPN_g1SjI3EG46ANibd1fdPnH34jAf7VztQyCOQxnzRretPFsY03Yu0oGPtX-Fk7w9fMhTANoBEOf6d?purpose=fullsize)](https://media.gettyimages.com/id/1199212831/vector/modern-business-infographic-for-company-milestones-timeline-template-with-line-icons-blue.jpg?b=1&s=612x612&w=0&k=20&c=enhMBzQCWE19N2fPAiOb1kzWDeU0Tcr8r_6OvQVepqM=)

**Scene 2 - Company formation**

Documents organize themselves into a chronological company journey.

[![BETTRO — Business Systems for Growth](https://images.openai.com/static-rsc-4/SJdkfny9z89scMv4p6MWafdjpMNKrBOKYe3zzS-RVxES7OCRdEfrJ5MRXCMevLjEjQYTGQBGdWNCZrQAISIq312aUJqVh_su447KPEQciA3sZ_uZu-EYn_2Nmn_BmppDmcLG7RZMUyTkKvX6PXlG6KwxiNF3pwO7ZnKdqE18NHFYNl72mrJPzea99_nu9HeR?purpose=fullsize)](https://bettro.com/)

**Scene 3 - Financial journey**

Revenue and profit charts animate using actual financial values.

[![Document files with a magnifying glass 3D vector illustration. Concept for data research, file analysis, business audit, information search, and document review. Modern minimalist design](https://images.openai.com/static-rsc-4/OZYzN4PKk7sMjdUdqKLJIrgsT06pZVpTlkYd7TfxVLS5j5ncJaQIhHvolrJi9cHBN38nDYlbIW80vLfPTuiBCPVR9KFzmNKb3H6ajEBfoKG41xhbIc03gPmo6xB4h8Y_1M4uBtWa9VkMfhfWwAlKZK6kTaj05Incj7KioUfqPou6N_-ziSNuux5DED_Csqzu?purpose=fullsize)](https://media.gettyimages.com/id/2269673208/vector/document-files-with-a-magnifying-glass-3d-vector-illustration-concept-for-data-research-file.jpg?b=1&s=612x612&w=0&k=20&c=KUtbyHr4SkoXk0ytqnlXC5sfnc890j5Uk6Z6-P1AK6g=)

**Scene 4 - Behind the data**

Reveal hidden data problems and explain how they were handled.

These animations should enhance the story, not delay access to information.

## 5\. How should the backend work?

Although your website displays only one company, your processing logic should be reusable and dynamic.

Do not hardcode the company name, revenue, profit or timeline into your React components. If the evaluator replaces the JSON with another compatible dataset, your application should dynamically process and display it.

A separate FastAPI backend is optional, not mandatory. Since your deadline is approaching, a well-structured frontend data-processing engine is also sufficient.

## 6\. Where should you concentrate?

Don't spend most of your time creating animations. Design accounts for only 10 marks.

## 7\. My recommended final scope

**Project name\:** FileSure - A Company's Story

**Website type\:** Single-company interactive financial storytelling website.

**Number of pages\:** One main scrolling page with seven sections\:

1. Animated company overview.
2. 60-second company summary.
3. Financial performance.
4. Year-by-year company journey.
5. Key business insights.
6. Data quality and transparency.
7. Original filings explorer.

The moment someone opens your website, they should see the company's identity and story - not a general marketing page asking them to search for a company.

**Build for one company, but design the data-processing architecture to support any compatible company dataset.** That is the best balance between fulfilling the assignment and demonstrating your technical skills.



---
Powered by [ChatGPT Exporter](https://www.chatgptexporter.com)