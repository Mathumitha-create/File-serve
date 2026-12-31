import {expect,test} from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'
test.use({viewport:{width:390,height:844},isMobile:true,hasTouch:true})

test('touch lifts a filing above the fan and tapping outside restores it',async({page})=>{
  await page.goto('/')
  const button=page.getByRole('button',{name:/Highlight filing S1266/})
  await button.waitFor()
  await page.waitForTimeout(2200)
  await button.tap()
  await expect(button).toHaveAttribute('aria-pressed','true')
  const card=page.locator('.parallax-2')
  await expect(card).toHaveClass(/is-raised/)
  await expect(card).toHaveCSS('z-index','30')
  await expect.poll(()=>card.locator('.card-hover').evaluate(el=>new DOMMatrixReadOnly(getComputedStyle(el).transform).m42)).toBeLessThan(-20)
  await page.locator('.hero-description').tap()
  await expect(button).toHaveAttribute('aria-pressed','false')
  await expect.poll(()=>card.locator('.card-hover').evaluate(el=>getComputedStyle(el).transform)).toBe('none')
})

test('scrolling clears a tapped filing without leaving a sticky lift',async({page})=>{
  await page.goto('/')
  const button=page.getByRole('button',{name:/Highlight filing S1266/})
  await button.waitFor();await page.waitForTimeout(2200)
  await button.tap()
  await expect(button).toHaveAttribute('aria-pressed','true')
  await page.locator('#top').evaluate(el=>{el.scrollTop+=40})
  await expect(button).toHaveAttribute('aria-pressed','false')
})

test('reduced motion keeps touch selection visible without moving the card',async({page})=>{
  await page.emulateMedia({reducedMotion:'reduce'})
  await page.goto('/')
  const button=page.getByRole('button',{name:/Highlight filing S1266/})
  await button.tap()
  await expect(button).toHaveAttribute('aria-pressed','true')
  await expect(page.locator('.parallax-2 .card-hover')).toHaveCSS('transform','none')
  const result=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21aa']).analyze()
  expect(result.violations).toEqual([])
})
