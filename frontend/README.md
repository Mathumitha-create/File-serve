# FileSure frontend

React + TypeScript + Vite, with Tailwind CSS, Framer Motion, GSAP ScrollTrigger, Recharts, Lucide and TanStack Query. This is an independent assignment demo using fictional company records.

## Run

Start the FastAPI backend on port 8000 first, then:

```bash
cd frontend
npm install
npm run dev
```

Open http://localhost:5173. Local requests use Vite's `/api` proxy; no `.env` file is necessary. The client has no sample-data fallback. A stopped backend produces a retryable error. Restart the backend after changing source data.

To use another backend, create `.env.local` containing `VITE_API_BASE_URL=https://your-backend-origin` and restart Vite. This value is compiled into production builds. Do not include `/api` in the origin.

## Verification

```bash
npm test
npm run build
npm run test:e2e
node scripts/audit.mjs
```

Browser checks require the frontend running at http://127.0.0.1:5173 and its connected backend. They use installed Google Chrome. Set `PLAYWRIGHT_BASE_URL` to test another origin. If Chrome is unavailable, install Playwright Chromium and change the `channel` setting in `playwright.config.ts` (and the audit script) to use it. Browser tests include responsive widths, source dialogs, search, pagination, chart/table controls, API failures, reduced motion, and automated accessibility checks. Automated checks supplement manual inspection; they do not establish full accessibility compliance.

Unit tests use fixtures captured from the real backend response, not fabricated financial data.

## Deployment

On Vercel choose `frontend` as the root, `npm run build` as the build command, and `dist` as output. Set `VITE_API_BASE_URL` to the deployed backend origin before building. Set the backend's `CORS_ORIGINS` to the exact deployed frontend origin. Production requests do not default to localhost. The repository is prepared for deployment; no live deployment has been created.

## Motion

- The hero heading fades upward with staggered description/actions; important words use a slowly animated purple gradient. Other section headings keep their scroll-triggered typing reveal with intact screen-reader text.
- The latest filing appears alone as a tilted central card; the other filing cards emerge from behind it and spread into a fan in about two seconds. GSAP animates the entrance on the cards and uses separate parent wrappers to gather the fan back into a stack on scroll. Reduced-motion users see the settled fan immediately.
- Timeline progress and active-year tracking follow native vertical scrolling inside the company-journey chapter, with listener cleanup.
- Reveals and financial counts respect reduced-motion preferences. The site remains usable without animation.
- Revenue/profit charts begin drawing when their persistent chart region enters the viewport. The observer remains mounted when switching tables and filters. Charts preserve gaps; exact values and filing sources are available in Table mode.

The supplied reference video's composition and motion were inspected. No artwork, branding, audio, or video from the reference is embedded.

## Read first, then turn the page

Each chapter fits the screen width. Scroll down to read all its content; once you reach the bottom, a further scroll turns one complete page to the right. Scrolling up first reads upward in the current chapter and then returns to the previous chapter’s bottom. A wheel-gesture safeguard prevents momentum from skipping pages.

On mobile, swipe vertically to read. A new upward swipe at the bottom turns to the next chapter; a downward swipe at the top returns to the previous chapter. Horizontal swipes and the bottom arrow buttons provide direct page selection. Horizontal gestures inside financial tables remain available for reading table columns.

The indicator changes between “Read down” and “Next page”. Section links and chapter arrows can jump directly. Keyboard Up/Down and Page Up/Down read the current chapter; Left/Right choose chapters; Home/End reach the beginning/end. Reduced-motion users keep the same reading order with instant page turns. Navigation height is measured so the chapter viewport fits beneath both desktop and mobile headers.

## Ambient hero components

`AmbientBackdrop.tsx` provides the decorative crosshair grid, CSS radial-gradient light layers, spring-smoothed pointer depth and subtle within-page scroll parallax. It uses motion values rather than React state for pointer frames, pauses the light loops offscreen, and disables motion under reduced-motion preferences. Blur is static; light movement uses transforms. No videos, models, canvas render loops, external assets, or new dependencies are added. These choices target smooth compositing; a fixed frame rate is not guaranteed across devices.

`heroMotion.ts` shares entrance variants. `ScrollCue.tsx` reads farther down the hero before allowing the existing link to advance to the overview. The primary CTA directly navigates to the overview through the existing page-turn controller. Overview snapshot cards and filing totals reuse `CountUp` with API values and original-source buttons. No backend processing or dataset content changes.
