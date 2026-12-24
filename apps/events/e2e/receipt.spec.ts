import type { Download } from '@playwright/test';
import { expect, test } from './fixtures';

// The Who's Coming receipt page (landing/reply/index.html → events.ramseykilani.ca/reply/)
// is a static site with no build step and no auth — served locally here with
// its one API (send-response) route-mocked, so the spec never touches the
// live deployment. It pins two things: the page's Add to Other Calendars
// links (an inline vanilla-JS port of lib/calendarLinks.ts — the app's Jest
// suite pins the original, this spec pins the port against the same
// expectations) and the inert-GET rule (loading the page never writes).

const landing = process.env.E2E_LANDING_URL ?? 'http://localhost:8083';
const RECEIPT_URL = (process.env.E2E_RECEIPT_URL ?? new URL('/reply', landing).href).replace(/\/$/, '');
// Obviously-fake fixture UUID (SQL-suite style) — secret scanners flag
// real-looking UUIDs assigned to TOKEN, and this one never leaves the mock.
const TOKEN = 'ffffffff-0000-0000-0000-000000000001';

const STATE = {
  askerName: 'Alice',
  title: 'Board Game Night',
  date: '2026-09-05',
  time: '19:00:00',
  description: 'Bring a game.',
  location: 'Signal, 175 Morgan Ave',
  url: 'https://example.com/tickets',
  image_url: 'https://example.com/flyer.png',
  response: null,
};

// The card mirrors the in-app detail screen, so the image actually loads —
// stub it (1x1 png) so no external request leaves the runner.
const PIXEL = Buffer.from(
  'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==',
  'base64'
);

async function stubImage(page: import('@playwright/test').Page): Promise<void> {
  await page.route('**/example.com/flyer.png', (route) =>
    route.fulfill({ contentType: 'image/png', body: PIXEL })
  );
}

async function downloadText(download: Download): Promise<string> {
  const stream = await download.createReadStream();
  if (!stream) throw new Error('download has no stream');
  let data = '';
  for await (const chunk of stream) data += chunk;
  return data;
}

test('receipt page renders the calendar links and stays inert on load', async ({ page }) => {
  const apiMethods: string[] = [];
  await page.route('**/functions/v1/send-response**', async (route) => {
    const method = route.request().method();
    apiMethods.push(method);
    if (method === 'GET') expect(new URL(route.request().url()).searchParams.get('t')).toBe(TOKEN);
    if (method === 'GET') {
      await route.fulfill({ contentType: 'application/json', body: JSON.stringify(STATE) });
    } else {
      await route.fulfill({
        contentType: 'application/json',
        body: JSON.stringify({ response: 'yes', changed: true }),
      });
    }
  });

  await stubImage(page);
  await page.goto(`${RECEIPT_URL}/?t=${TOKEN}`);
  await expect(page.getByText('Alice asked')).toBeVisible();
  // Location feature: the venue line renders between the when and the links.
  await expect(page.getByText('Signal, 175 Morgan Ave', { exact: true })).toBeVisible();

  // Detail-screen mirror: the event image, the full description, and the
  // listing link all render from the GET's fields.
  const image = page.locator('#image');
  await expect(image).toBeVisible();
  expect(await image.getAttribute('src')).toBe(STATE.image_url);
  await expect(page.locator('#description')).toHaveText('Bring a game.');
  const listing = page.getByRole('link', { name: 'Open link' });
  await expect(listing).toBeVisible();
  // Affiliate Link Tagging: the page renders the GET's url as-is — tagging
  // happened server-side in send-response.
  expect(await listing.getAttribute('href')).toBe(STATE.url);

  // The Google link is a plain anchor pre-filled from the event.
  const google = page.getByRole('link', { name: 'Add to Google Calendar' });
  await expect(google).toBeVisible();
  const href = await google.getAttribute('href');
  expect(href).toContain('https://calendar.google.com/calendar/render?action=TEMPLATE');
  expect(href).toContain('text=Board%20Game%20Night');
  expect(href).toContain('dates=20260905T190000/20260905T200000');
  expect(href).not.toContain('ctz');
  expect(href).toContain(
    `details=${encodeURIComponent('Bring a game.\n\nhttps://example.com/tickets')}`
  );
  expect(href).toContain(`location=${encodeURIComponent('Signal, 175 Morgan Ave')}`);

  // The .ics button downloads the same snapshot (UID derives from the
  // send's token — the GET deliberately exposes no event id).
  const downloadPromise = page.waitForEvent('download');
  await page.getByRole('button', { name: 'Apple / Outlook / Other (.ics)' }).click();
  const download = await downloadPromise;
  expect(download.suggestedFilename()).toBe('board-game-night.ics');
  const ics = await downloadText(download);
  expect(ics).toContain('BEGIN:VCALENDAR');
  expect(ics).toContain(`UID:${TOKEN}@shared-events`);
  expect(ics).toContain('DTSTART:20260905T190000');
  expect(ics).toContain('DTEND:20260905T200000');
  expect(ics).not.toContain('TZID');
  expect(ics).toContain('SUMMARY:Board Game Night');
  expect(ics).toContain('DESCRIPTION:Bring a game.\\n\\nhttps://example.com/tickets');
  expect(ics).toContain('LOCATION:Signal\\, 175 Morgan Ave');

  // Loading + linking fired GETs only — the write still requires a tap.
  expect(apiMethods.every((m) => m === 'GET')).toBe(true);

  // The answer flow is unaffected by the new links.
  await page.getByRole('button', { name: 'Yes' }).click();
  await expect(page.getByRole('button', { name: 'Yes' })).toHaveAttribute('aria-pressed', 'true');
  expect(apiMethods).toContain('POST');
});

test('receipt page exports an all-day event when there is no time', async ({ page }) => {
  await page.route('**/functions/v1/send-response**', (route) =>
    route.fulfill({
      contentType: 'application/json',
      body: JSON.stringify({
        ...STATE,
        time: null,
        description: null,
        location: null,
        url: null,
        image_url: null,
      }),
    })
  );

  await page.goto(`${RECEIPT_URL}/?t=${TOKEN}`);
  // No location — the venue line stays hidden (Location).
  await expect(page.locator('#location')).toBeHidden();
  // No image, description, or listing URL — those rows stay hidden too.
  await expect(page.locator('#image')).toBeHidden();
  await expect(page.locator('#description')).toBeHidden();
  await expect(page.locator('#listing-link')).toBeHidden();
  const google = page.getByRole('link', { name: 'Add to Google Calendar' });
  await expect(google).toBeVisible();
  const href = await google.getAttribute('href');
  expect(href).toContain('dates=20260905/20260906');
  expect(href).not.toContain('details=');
  expect(href).not.toContain('location=');

  const downloadPromise = page.waitForEvent('download');
  await page.getByRole('button', { name: 'Apple / Outlook / Other (.ics)' }).click();
  const ics = await downloadText(await downloadPromise);
  expect(ics).toContain('DTSTART;VALUE=DATE:20260905');
  expect(ics).toContain('DTEND;VALUE=DATE:20260906');
  expect(ics).not.toContain('DESCRIPTION');
  expect(ics).not.toContain('LOCATION');
});

// Affiliate Link Tagging: when send-response returns a pre-tagged listing
// URL (a live program), the page uses it byte-identical for both the
// listing link and the calendar-export bodies — no logic of its own.
test('receipt page carries a pre-tagged listing URL untouched', async ({ page }) => {
  const tagged = `https://affiliate.test/click?u=${encodeURIComponent(STATE.url)}`;
  await page.route('**/functions/v1/send-response**', (route) =>
    route.fulfill({
      contentType: 'application/json',
      body: JSON.stringify({ ...STATE, url: tagged, image_url: null }),
    })
  );

  await page.goto(`${RECEIPT_URL}/?t=${TOKEN}`);
  const listing = page.getByRole('link', { name: 'Open link' });
  await expect(listing).toBeVisible();
  expect(await listing.getAttribute('href')).toBe(tagged);

  const google = page.getByRole('link', { name: 'Add to Google Calendar' });
  const href = await google.getAttribute('href');
  expect(href).toContain(
    `details=${encodeURIComponent(`Bring a game.\n\n${tagged}`)}`
  );

  const downloadPromise = page.waitForEvent('download');
  await page.getByRole('button', { name: 'Apple / Outlook / Other (.ics)' }).click();
  const ics = await downloadText(await downloadPromise);
  // Unfold first: the tagged URL pushes the DESCRIPTION line past the
  // 75-octet fold (RFC 5545 continuation lines start with a space).
  expect(ics.replace(/\r\n /g, '')).toContain(`DESCRIPTION:Bring a game.\\n\\n${tagged}`);
});
