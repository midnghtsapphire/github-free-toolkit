import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

const useSample = !process.env.QA_BASE_URL;
const pagePath = process.env.QA_BROWSER_PATH || '/';
const apiPath = process.env.QA_API_PATH || '/api/health';
const heading = process.env.QA_HEADING || (useSample ? 'Toolkit QA sample' : '');

test('browser smoke: page loads and displays content', async ({ page }) => {
  const response = await page.goto(pagePath, { waitUntil: 'domcontentloaded' });
  expect(response?.ok(), `Expected a successful response at ${pagePath}`).toBe(true);
  await expect(page.locator('body')).toBeVisible();
  if (heading) {
    await expect(page.getByRole('heading', { name: heading, exact: true })).toBeVisible();
  }
});

test('API: health endpoint responds successfully', async ({ request }) => {
  const response = await request.get(apiPath);
  await expect(response).toBeOK();
  if (useSample) {
    expect(response.headers()['content-type']).toContain('application/json');
    expect(await response.json()).toEqual({ status: 'ok' });
  }
});

test('accessibility: axe finds no WCAG 2.0 or 2.1 A/AA violations', async ({ page }) => {
  const response = await page.goto(pagePath, { waitUntil: 'domcontentloaded' });
  expect(response?.ok(), `Expected a successful response at ${pagePath}`).toBe(true);

  const { violations } = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
    .analyze();

  const details = violations.map(({ id, helpUrl, nodes }) => ({
    id,
    helpUrl,
    selectors: nodes.map(({ target }) => target),
  }));
  expect(details).toEqual([]);
});
