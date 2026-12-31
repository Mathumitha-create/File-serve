import { expect, test } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'
for (const width of [390,1440]) {
  test(`automated accessibility checks at ${width}px`,async({page})=>{
    await page.setViewportSize({width,height:900})
    await page.emulateMedia({reducedMotion:'reduce'})
    await page.goto('/')
    for(const section of ['#overview','#summary','#journey','#financials','#data-quality','#filings']) await page.locator(section).scrollIntoViewIfNeeded()
    const result=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21aa']).analyze()
    expect(result.violations).toEqual([])
    await page.getByRole('button',{name:'Inspect S1266'}).click()
    await expect(page.getByRole('dialog')).toContainText('S1266')
    const dialog=await new AxeBuilder({page}).include('.record-dialog').withTags(['wcag2a','wcag2aa','wcag21aa']).analyze()
    expect(dialog.violations).toEqual([])
  })
}
