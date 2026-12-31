import { expect, test } from '@playwright/test'
test('desktop navigation, live charts, source inspection and keyboard dismissal', async ({ page }) => {
  await page.setViewportSize({width:1440,height:1000})
  const errors:string[]=[]
  page.on('pageerror',e=>errors.push(e.message))
  await page.goto('/')
  await expect(page.locator('h1')).toContainText('story.')
  await page.getByRole('link',{name:'Financials',exact:true}).click()
  await expect(page.getByRole('link',{name:'Financials',exact:true})).toHaveAttribute('aria-current','location')
  await expect(page.locator('.recharts-surface').first()).toBeVisible()
  await page.getByRole('checkbox',{name:'Profit / loss',exact:true}).uncheck()
  await expect(page.getByRole('checkbox',{name:'Profit / loss',exact:true})).not.toBeChecked()
  await page.getByRole('button',{name:'Table',exact:true}).click()
  await expect(page.locator('.financial-table')).toContainText('₹11,24,60,000')
  await page.getByLabel('From financial year').selectOption('2020-21')
  await page.getByLabel('To financial year').selectOption('2021-22')
  await expect(page.locator('.financial-table tbody tr')).toHaveCount(2)
  await expect(page.locator('.financial-table tbody tr').first()).toContainText('Not available')
  await page.locator('.financial-table').getByRole('button',{name:'Filing',exact:true}).click()
  await expect(page.getByRole('dialog')).toBeVisible()
  await expect(page.getByRole('dialog')).toContainText('S1171')
  await page.keyboard.press('Escape')
  await expect(page.getByRole('dialog')).toHaveCount(0)
  await expect(page.locator('.financial-table').getByRole('button',{name:'Filing',exact:true})).toBeFocused()
  expect(errors).toEqual([])
})

test('filings search, duplicate filter, raw source, pagination and no-results',async({page})=>{
  await page.goto('/#filings')
  await page.getByRole('textbox',{name:'Search filings'}).fill('S1081')
  await expect(page.locator('.pagination')).toContainText('of 2 original records')
  await page.getByLabel('Filter validation status').selectOption('duplicate')
  await expect(page.locator('.pagination')).toContainText('of 1 original records')
  await page.getByRole('button',{name:'Inspect S1081'}).click()
  await expect(page.getByRole('dialog')).toContainText('Duplicate of record-000007')
  await page.getByRole('button',{name:'Close record details'}).click()
  await page.getByRole('button',{name:'Clear all',exact:true}).click()
  await expect(page.locator('.pagination')).toContainText('of 19 original records')
  await page.getByRole('button',{name:'Next page'}).click()
  await expect(page.locator('.pagination')).toContainText('Page 2 of 4')
  await page.getByRole('textbox',{name:'Search filings'}).fill('absolutely-no-filing')
  await expect(page.getByText('No filings match this view.')).toBeVisible()
  await page.getByRole('button',{name:'Clear all filters',exact:true}).click()
  await expect(page.getByRole('textbox',{name:'Search filings'})).toHaveValue('')
})

test('quality disclosure expands, affected source fields are highlighted',async({page})=>{
  await page.goto('/#data-quality')
  const issue=page.locator('.issue-card').filter({has:page.getByRole('heading',{name:'date format',exact:true})})
  await issue.locator('summary').click()
  await expect(issue).toHaveAttribute('open','')
  await expect(issue).toContainText('29/10/2019')
  await issue.getByRole('button',{name:'Compare original & processed'}).click()
  await expect(page.locator('.affected-field')).toContainText('29/10/2019')
  await expect(page.locator('.before-after')).toContainText('2019-10-29')
})

for(const width of [360,390,768,1024,1440]){
  test(`responsive layout at ${width}px without horizontal overflow`,async({page})=>{
    await page.setViewportSize({width,height:900})
    await page.goto('/')
    await expect(page.locator('h1')).toBeVisible()
    if(width<768){
      await page.getByRole('button',{name:'Open navigation'}).click()
      await page.locator('#mobile-menu').getByRole('link',{name:'Financials',exact:true}).click()
      await expect(page.getByRole('button',{name:'Open navigation'})).toHaveAttribute('aria-expanded','false')
    }
    for(const section of ['#overview','#summary','#journey','#financials','#data-quality','#filings']){
      await page.locator(section).scrollIntoViewIfNeeded()
      expect(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth)).toBe(true)
    }
    if(width===390){
      await expect(page.locator('.filings-table thead')).toBeHidden()
      await page.screenshot({path:'artifacts/mobile-filings.png'})
    }
  })
}

test('reduced motion keeps the story visible without letter or scroll animation',async({page})=>{
  await page.emulateMedia({reducedMotion:'reduce'})
  await page.goto('/')
  await expect(page.locator('h1')).toBeVisible()
  const transforms=await page.locator('.letter-word>span').evaluateAll(elements=>elements.map(el=>getComputedStyle(el).transform))
  expect(transforms.every(value=>value==='none'||value==='matrix(1, 0, 0, 1, 0, 0)')).toBe(true)
  await page.locator('#financials').scrollIntoViewIfNeeded()
  await expect(page.locator('.kpi-card').first()).toContainText('₹11.25 Cr')
})

test('initial network failure offers a working retry',async({page})=>{
  await page.route('**/api/company/story',route=>route.abort())
  await page.goto('/')
  await expect(page.getByRole('alert')).toBeVisible({timeout:10000})
  await expect(page.getByRole('button',{name:'Try again'})).toBeVisible()
  await page.unroute('**/api/company/story')
  await page.getByRole('button',{name:'Try again'}).click()
  await expect(page.locator('h1')).toContainText('story.')
})

test('hero opens from one central filing into a fan, then gathers on scroll', async ({page}) => {
  await page.setViewportSize({width:1440,height:1000})
  await page.emulateMedia({reducedMotion:'no-preference'})
  // Hold the data until the page is ready, then control the opening's clock.
  let release=()=>{}
  const gate=new Promise<void>(resolve=>{release=resolve})
  await page.route('**/api/company/story',async route=>{
    const response=await route.fetch()
    await gate
    await route.fulfill({response})
  })
  await page.clock.install()
  await page.goto('/')
  await page.clock.pauseAt(await page.evaluate(()=>Date.now()+100))
  const ready=page.waitForResponse('**/api/company/story')
  release();await ready
  await page.clock.runFor(50)
  await page.locator('.latest-art').waitFor({state:'attached'})
  await page.clock.runFor(350)
  const visible = await page.locator('.filing-art').evaluateAll(cards => cards.filter(card => Number(getComputedStyle(card).opacity) > .5).length)
  expect(visible).toBe(1)
  await page.screenshot({path:'artifacts/hero-opening-stack.png'})
  await page.clock.runFor(1900)
  const spread = () => page.locator('.filing-art').evaluateAll(cards => {
    const centers=cards.map(card=>{const rect=card.getBoundingClientRect();return rect.left+rect.width/2})
    return Math.max(...centers)-Math.min(...centers)
  })
  const fanWidth=await spread()
  expect(fanWidth).toBeGreaterThan(450)
  await page.screenshot({path:'artifacts/hero-opening-fan.png'})
  await page.clock.resume()
  await page.locator('.document-stage').evaluate(el=>{
    const rail=document.querySelector<HTMLElement>('.story-rail')
    if(document.documentElement.dataset.storyScroll==='horizontal'&&rail)rail.scrollTo({left:window.innerWidth,behavior:'instant'})
    else window.scrollTo({top:window.scrollY+el.getBoundingClientRect().bottom,behavior:'instant'})
  })
  await page.waitForTimeout(1200)
  expect(await spread()).toBeLessThan(fanWidth*.3)
})
