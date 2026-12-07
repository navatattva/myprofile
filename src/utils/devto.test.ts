import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildDevToArticlesApiUrl,
  formatArticleDate,
  formatCountLabel,
  isArticleCacheFresh,
  normalizeDevToArticles,
} from './devto';

test('buildDevToArticlesApiUrl encodes username and clamps perPage', () => {
  assert.equal(
    buildDevToArticlesApiUrl('danudenny', 6),
    'https://dev.to/api/articles?username=danudenny&per_page=6'
  );
  assert.equal(
    buildDevToArticlesApiUrl(' danudenny ', 100),
    'https://dev.to/api/articles?username=danudenny&per_page=30'
  );
  assert.equal(
    buildDevToArticlesApiUrl('danudenny', 0),
    'https://dev.to/api/articles?username=danudenny&per_page=1'
  );
});

test('normalizeDevToArticles parses, sanitizes URLs, normalizes tags, and sorts newest first', () => {
  const raw = [
    {
      id: 1,
      title: 'Older Article',
      description: 'First post',
      url: 'https://dev.to/danudenny/older',
      published_timestamp: '2021-01-11T07:14:48Z',
      readable_publish_date: "Jan 11 '21",
      reading_time_minutes: 2,
      public_reactions_count: 14,
      comments_count: 1,
      tags: 'TypeScript, NestJS',
    },
    {
      id: 2,
      title: 'Unsafe URL Article',
      url: 'javascript:alert(1)',
      published_timestamp: '2025-01-01T00:00:00Z',
    },
    {
      id: 3,
      title: 'Newest Article',
      description: 'Spatial indexing in Python',
      url: 'https://dev.to/danudenny/newest',
      published_timestamp: '2024-12-18T05:35:09Z',
      readable_publish_date: "Dec 18 '24",
      reading_time_minutes: 3,
      public_reactions_count: 1,
      comments_count: 0,
      tag_list: ['Python', 'Geospatial'],
    },
    null,
    { id: 'bad', title: 'Missing numeric id', url: 'https://dev.to/x' },
  ];

  const result = normalizeDevToArticles(raw);
  assert.equal(result.length, 2);
  assert.equal(result[0].id, 3);
  assert.deepEqual(result[0].tags, ['python', 'geospatial']);
  assert.equal(result[1].id, 1);
  assert.deepEqual(result[1].tags, ['typescript', 'nestjs']);
});

test('normalizeDevToArticles returns empty array for non-array input', () => {
  assert.deepEqual(normalizeDevToArticles(null), []);
  assert.deepEqual(normalizeDevToArticles({}), []);
});

test('formatArticleDate formats valid ISO strings and falls back gracefully', () => {
  const en = formatArticleDate('2024-12-18T05:35:09Z', 'en', "Dec 18 '24");
  assert.match(en, /2024/);
  assert.match(en, /Dec/);

  const id = formatArticleDate('2024-12-18T05:35:09Z', 'id', "Dec 18 '24");
  assert.match(id, /2024/);
  assert.match(id, /Des/);

  assert.equal(formatArticleDate('invalid-date', 'en', "Dec 18 '24"), "Dec 18 '24");
});

test('isArticleCacheFresh validates TTL bounds accurately', () => {
  const now = 1_000_000;
  assert.equal(isArticleCacheFresh(now - 5_000, now, 10_000), true);
  assert.equal(isArticleCacheFresh(now - 10_000, now, 10_000), false);
  assert.equal(isArticleCacheFresh(now + 1_000, now, 10_000), false);
});

test('formatCountLabel handles singular and plural counts cleanly', () => {
  assert.equal(formatCountLabel(0, 'reaction', 'reactions'), '0 reactions');
  assert.equal(formatCountLabel(1, 'reaction', 'reactions'), '1 reaction');
  assert.equal(formatCountLabel(57, 'reaction', 'reactions'), '57 reactions');
});

