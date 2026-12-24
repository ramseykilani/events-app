import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import type { Page } from '@playwright/test';
import { expect, test } from './fixtures';

test.use({ storageState: { cookies: [], origins: [] } });

const landing = process.env.E2E_LANDING_URL ?? 'http://localhost:8083';
const candidate = process.env.E2E_LANDING_V2_URL ?? 'http://localhost:8084';
const logo = readFileSync(join(__dirname, '../assets/favicon.png'));
const favicon = readFileSync(join(__dirname, '../landing/favicon.png'));
const touchIcon = readFileSync(join(__dirname, '../public/apple-touch-icon.png'));

async function expectTouchIcon(page: Page) {
  const link = page.locator('head link[rel="apple-touch-icon"]');
  await expect(link).toHaveAttribute('href', '/apple-touch-icon.png');
  const image = await page.request.get(new URL('/apple-touch-icon.png', page.url()).href);
  expect((await image.body()).equals(touchIcon)).toBe(true);
}

test('sign-in displays the Events logo alongside the accessible title', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { name: 'Events', exact: true })).toBeVisible();
  const mark = page.getByTestId('events-logo');
  await expect(mark).toBeVisible();
  const src = await mark.locator('img').evaluate(async (img: HTMLImageElement) => {
    await img.decode();
    return img.currentSrc;
  });
  const image = await page.request.get(src);
  expect((await image.body()).equals(logo)).toBe(true);
  await expectTouchIcon(page);
});

test('all public pages use the same local artwork, favicon and home-screen icon', async ({ page }) => {
  const pages = ['/', '/signup', '/faq', '/terms', '/privacy', '/opt-in', '/reply/'];
  // The app host redirects /privacy.html to the landing site. The SPA test
  // server ignores Cloudflare redirects, so check its fallback file directly.
  expect(readFileSync(join(__dirname, '../public/privacy.html'), 'utf8'))
    .toBe(readFileSync(join(__dirname, '../landing/privacy.html'), 'utf8'));
  for (const url of [...pages.map((path) => landing + path), candidate]) {
    await test.step(url, async () => {
      await page.goto(url);
      const mark = page.locator('img.events-logo');
      await expect(mark).toBeVisible();
      const src = await mark.evaluate(async (img: HTMLImageElement) => {
        await img.decode();
        return img.currentSrc;
      });
      expect(src).toBe(new URL('/icon.png', page.url()).href);
      await expectTouchIcon(page);
      await expect(page.locator('link[rel="icon"]')).toHaveAttribute('href', '/favicon.png');
      const image = await page.request.get(src);
      const tab = await page.request.get(new URL('/favicon.png', src).href);
      expect((await image.body()).equals(logo)).toBe(true);
      expect((await tab.body()).equals(favicon)).toBe(true);
    });
  }
});
