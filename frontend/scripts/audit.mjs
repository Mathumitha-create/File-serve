import { chromium } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'
import fs from 'node:fs'
const browser = await chromium.launch({channel:'chrome',args:['--no-sandbox']})
const context = await browser.newContext({viewport:{width:1440,height:1000},reducedMotion:'reduce'})
const page = await context.newPage()
await page.goto(process.env.PLAYWRIGHT_BASE_URL || 'http://127.0.0.1:5173/',{waitUntil:'networkidle'})
for(const id of ['overview','summary','journey','financials','data-quality','filings']) {await page.locator('#'+id).scrollIntoViewIfNeeded();await page.waitForTimeout(100)}
const report = await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21aa']).analyze()
fs.writeFileSync('artifacts/accessibility.json',JSON.stringify({violations:report.violations,passes:report.passes.length,incomplete:report.incomplete.length},null,2))
console.log(JSON.stringify(report.violations.map(v=>({id:v.id,count:v.nodes.length,nodes:v.nodes.slice(0,12).map(n=>({html:n.html,target:n.target,summary:n.failureSummary}))})),null,2))
console.log('Passed rules:',report.passes.length,'manual-review items:',report.incomplete.length)
await browser.close()
process.exitCode=report.violations.length?1:0
