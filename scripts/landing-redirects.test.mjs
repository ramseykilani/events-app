import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

const source = await readFile(new URL('../apps/events/landing/_worker.js', import.meta.url));
const { default: worker } = await import('data:text/javascript;base64,' + source.toString('base64'));

test('legacy links keep query parameters and use canonical paths', async () => {
  for (const [from, to] of [
    ['/', '/'], ['/index.html', '/'], ['/signup.html', '/signup'],
    ['/faq/', '/faq'], ['/privacy', '/privacy'], ['/terms.html', '/terms'], ['/opt-in/', '/opt-in'], ['/og-image.png', '/og-image.png'],
    ['//other.example/path', '//other.example/path'],
  ]) {
    const query = '?source=invite&next=a%2Fb';
    const response = await worker.fetch(new Request('https://events-landing.pages.dev' + from + query));
    assert.equal(response.status, 301);
    assert.equal(response.headers.get('location'), 'https://events.ramseykilani.ca' + to + query);
  }
});

test('custom domain and preview requests pass through unchanged', async () => {
  for (const host of ['events.ramseykilani.ca', 'preview.events-landing.pages.dev']) {
    const request = new Request('https://' + host + '/faq');
    assert.equal(await worker.fetch(request, { ASSETS: { fetch: r => r } }), request);
  }
});
