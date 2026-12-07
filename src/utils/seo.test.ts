import test from 'node:test';
import assert from 'node:assert/strict';
import { buildCanonicalUrl, getLocalizedSeoMetadata } from './seo';

test('getLocalizedSeoMetadata keeps titles and descriptions within SEO length budgets', () => {
  for (const locale of ['en', 'id'] as const) {
    const meta = getLocalizedSeoMetadata(locale);
    assert.ok(
      meta.title.length >= 30 && meta.title.length <= 60,
      `${locale} title length (${meta.title.length}) should be 30–60 chars`
    );
    assert.ok(
      meta.description.length >= 120 && meta.description.length <= 160,
      `${locale} description length (${meta.description.length}) should be 120–160 chars`
    );
  }
});

test('buildCanonicalUrl strips trailing slash on origin and normalizes pathname', () => {
  assert.equal(
    buildCanonicalUrl('https://danudenny.dev/', '/'),
    'https://danudenny.dev/'
  );
  assert.equal(
    buildCanonicalUrl('https://danudenny.dev', 'about'),
    'https://danudenny.dev/about'
  );
});
