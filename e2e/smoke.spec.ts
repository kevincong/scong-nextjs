import { expect, test } from '@playwright/test'

test('home page lists social links', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Welcome to scong.ca')
  await expect(page.getByRole('link', { name: 'GitHub' })).toBeVisible()
})

test('company page renders sections and nav anchors resolve', async ({ page }) => {
  await page.goto('/company')
  await expect(page).toHaveTitle(/Photography & Design Services/)
  for (const id of ['hero', 'design-section', 'photography-section', 'contact-section']) {
    await expect(page.locator(`#${id}`)).toHaveCount(1)
  }
  await expect(page.getByRole('link', { name: 'Email Us' })).toHaveAttribute('href', /^mailto:/)
})

test('images load without errors', async ({ page }) => {
  const failed: string[] = []
  page.on('response', (r) => {
    if (r.status() >= 400) failed.push(`${r.status()} ${r.url()}`)
  })
  for (const route of ['/', '/company', '/resume'])
    await page.goto(route, { waitUntil: 'networkidle' })
  expect(failed).toEqual([])
})

test('unknown route shows the 404 page', async ({ page }) => {
  await page.goto('/does-not-exist')
  await expect(page.getByRole('heading', { name: 'Page not found' })).toBeVisible()
})

test('no horizontal overflow on any route', async ({ page }) => {
  for (const route of ['/', '/company', '/resume']) {
    await page.goto(route, { waitUntil: 'networkidle' })
    const [scrollWidth, innerWidth] = await page.evaluate(() => [
      document.documentElement.scrollWidth,
      window.innerWidth,
    ])
    expect(scrollWidth, route).toBeLessThanOrEqual(innerWidth)
  }
})

test('company links and buttons are comfortable tap targets', async ({ page }) => {
  await page.goto('/company')
  const targets = page.locator('header a, main a')
  const count = await targets.count()
  for (let i = 0; i < count; i++) {
    const box = await targets.nth(i).boundingBox()
    expect(box?.height ?? 0, `target #${i}`).toBeGreaterThanOrEqual(40)
  }
})

test('home social links stay on one row with 44px+ tap targets', async ({ page }) => {
  await page.goto('/')
  const links = page.locator('main ul a')
  const boxes = await Promise.all((await links.all()).map(async (l) => (await l.boundingBox())!))
  expect(boxes).toHaveLength(5)
  for (const b of boxes) {
    expect(b.width).toBeGreaterThanOrEqual(44)
    expect(b.y).toBeCloseTo(boxes[0]!.y, 0)
  }
})

test('company panels keep breathing room on short landscape screens', async ({ page }) => {
  await page.setViewportSize({ width: 844, height: 390 })
  await page.goto('/company')
  for (const id of ['design-section', 'photography-section']) {
    const section = (await page.locator(`#${id}`).boundingBox())!
    const heading = (await page.locator(`#${id} h2`).boundingBox())!
    const button = (await page.locator(`#${id} a`).last().boundingBox())!
    expect(heading.y - section.y, `${id} heading top gap`).toBeGreaterThanOrEqual(24)
    expect(
      section.y + section.height - (button.y + button.height),
      `${id} bottom gap`,
    ).toBeGreaterThanOrEqual(24)
  }
})
