import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

const source = await readFile(new URL('../apps/events/public/_worker.js', import.meta.url));
const { default: worker } = await import('data:text/javascript;base64,' + source.toString('base64'));

test('old app links retain paths and queries, including direct legal redirects', async () => {
  const app = 'https://app.events.ramseykilani.ca';
  const site = 'https://events.ramseykilani.ca';
  for (const [path, target] of [
    ['/', app + '/'], ['/event/123', app + '/event/123'],
    ['//example.org', app + '//example.org'], ['/terms.html', site + '/terms'],
    ['/opt-in/', site + '/opt-in'], ['/privacy', site + '/privacy'],
    ['/opt-in-signin.png', site + '/opt-in-signin.png'],
  ]) {
    const query = '?next=one%2Ftwo&ref=test';
    const response = await worker.fetch(new Request('https://shared-events.pages.dev' + path + query));
    assert.equal(response.status, 301);
    assert.equal(response.headers.get('location'), target + query);
  }
});

test('app and staging hosts serve their own assets', async () => {
  for (const host of ['app.events.ramseykilani.ca', 'staging.shared-events.pages.dev']) {
    const request = new Request('https://' + host + '/event/123');
    assert.equal(await worker.fetch(request, { ASSETS: { fetch: r => r } }), request);
  }
});
