import type { Locale } from '../data/profile';

export interface DevToArticle {
  id: number;
  title: string;
  description: string;
  url: string;
  publishedAt: string;
  readablePublishDate: string;
  readingTimeMinutes: number;
  reactionsCount: number;
  commentsCount: number;
  tags: string[];
}

interface RawDevToArticle {
  id?: unknown;
  title?: unknown;
  description?: unknown;
  url?: unknown;
  published_timestamp?: unknown;
  published_at?: unknown;
  readable_publish_date?: unknown;
  reading_time_minutes?: unknown;
  public_reactions_count?: unknown;
  positive_reactions_count?: unknown;
  comments_count?: unknown;
  tag_list?: unknown;
  tags?: unknown;
}

export function buildDevToArticlesApiUrl(username: string, perPage = 6): string {
  const cleanUser = encodeURIComponent(username.trim());
  const clampedCount = Math.min(Math.max(1, Math.floor(perPage)), 30);
  return `https://dev.to/api/articles?username=${cleanUser}&per_page=${clampedCount}`;
}

function isSafeHttpUrl(value: string): boolean {
  try {
    const parsed = new URL(value);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

function parseTags(tagList: unknown, tagsString: unknown): string[] {
  if (Array.isArray(tagList)) {
    return tagList
      .filter((t): t is string => typeof t === 'string')
      .map((t) => t.trim().toLowerCase())
      .filter(Boolean);
  }
  if (typeof tagsString === 'string') {
    return tagsString
      .split(',')
      .map((t) => t.trim().toLowerCase())
      .filter(Boolean);
  }
  return [];
}

export function normalizeDevToArticles(raw: unknown): DevToArticle[] {
  if (!Array.isArray(raw)) {
    return [];
  }

  const normalized: DevToArticle[] = [];

  for (const item of raw) {
    if (!item || typeof item !== 'object') {
      continue;
    }

    const record = item as RawDevToArticle;
    const id = typeof record.id === 'number' ? record.id : Number.NaN;
    const title = typeof record.title === 'string' ? record.title.trim() : '';
    const url = typeof record.url === 'string' ? record.url.trim() : '';

    if (!Number.isFinite(id) || !title || !isSafeHttpUrl(url)) {
      continue;
    }

    const description =
      typeof record.description === 'string' ? record.description.trim() : '';
    const publishedAt =
      typeof record.published_timestamp === 'string' && record.published_timestamp
        ? record.published_timestamp
        : typeof record.published_at === 'string'
          ? record.published_at
          : '';
    const readablePublishDate =
      typeof record.readable_publish_date === 'string'
        ? record.readable_publish_date.trim()
        : '';
    const readingTimeMinutes =
      typeof record.reading_time_minutes === 'number' &&
      record.reading_time_minutes > 0
        ? Math.round(record.reading_time_minutes)
        : 1;
    const reactionsCount =
      typeof record.public_reactions_count === 'number'
        ? record.public_reactions_count
        : typeof record.positive_reactions_count === 'number'
          ? record.positive_reactions_count
          : 0;
    const commentsCount =
      typeof record.comments_count === 'number' ? record.comments_count : 0;

    normalized.push({
      id,
      title,
      description,
      url,
      publishedAt,
      readablePublishDate,
      readingTimeMinutes,
      reactionsCount,
      commentsCount,
      tags: parseTags(record.tag_list, record.tags),
    });
  }

  return normalized.sort((a, b) => {
    const timeA = a.publishedAt ? Date.parse(a.publishedAt) : 0;
    const timeB = b.publishedAt ? Date.parse(b.publishedAt) : 0;
    return (Number.isNaN(timeB) ? 0 : timeB) - (Number.isNaN(timeA) ? 0 : timeA);
  });
}

export function formatArticleDate(
  isoDate: string,
  locale: Locale,
  fallbackLabel = ''
): string {
  if (!isoDate) {
    return fallbackLabel;
  }

  const parsed = new Date(isoDate);
  if (Number.isNaN(parsed.getTime())) {
    return fallbackLabel;
  }

  return new Intl.DateTimeFormat(locale === 'id' ? 'id-ID' : 'en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  }).format(parsed);
}

export const DEVTO_CACHE_TTL_MS = 10 * 60 * 1000;

interface CachedArticlesPayload {
  fetchedAt: number;
  articles: DevToArticle[];
}

export function isArticleCacheFresh(
  fetchedAt: number,
  now = Date.now(),
  ttlMs = DEVTO_CACHE_TTL_MS
): boolean {
  return Number.isFinite(fetchedAt) && now >= fetchedAt && now - fetchedAt < ttlMs;
}

export function readCachedArticles(
  username: string,
  ttlMs = DEVTO_CACHE_TTL_MS
): DevToArticle[] | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.sessionStorage.getItem(`devto-articles:${username}`);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<CachedArticlesPayload>;
    if (
      typeof parsed.fetchedAt === 'number' &&
      Array.isArray(parsed.articles) &&
      isArticleCacheFresh(parsed.fetchedAt, Date.now(), ttlMs)
    ) {
      return parsed.articles;
    }
    return null;
  } catch {
    return null;
  }
}

export function writeCachedArticles(
  username: string,
  articles: DevToArticle[]
): void {
  if (typeof window === 'undefined') return;
  try {
    const payload: CachedArticlesPayload = {
      fetchedAt: Date.now(),
      articles,
    };
    window.sessionStorage.setItem(
      `devto-articles:${username}`,
      JSON.stringify(payload)
    );
  } catch {
    // Ignore storage quota or privacy-mode errors.
  }
}

export function formatCountLabel(
  count: number,
  singular: string,
  plural: string
): string {
  return `${count} ${count === 1 ? singular : plural}`;
}

