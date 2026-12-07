import { ArrowUpRight, RefreshCw } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import { PROFILE_CONTACT, type Locale } from '../data/profile';
import {
  buildDevToArticlesApiUrl,
  formatArticleDate,
  formatCountLabel,
  normalizeDevToArticles,
  readCachedArticles,
  writeCachedArticles,
  type DevToArticle,
} from '../utils/devto';

interface BlogSectionProps {
  locale: Locale;
}

type FetchStatus = 'loading' | 'success' | 'error';

export function BlogSection({ locale }: BlogSectionProps) {
  const [articles, setArticles] = useState<DevToArticle[]>(
    () => readCachedArticles(PROFILE_CONTACT.devtoUsername) ?? []
  );
  const [status, setStatus] = useState<FetchStatus>(() =>
    readCachedArticles(PROFILE_CONTACT.devtoUsername) ? 'success' : 'loading'
  );

  const fetchArticles = useCallback(
    async (options?: { signal?: AbortSignal; force?: boolean }) => {
      if (!options?.force) {
        const cached = readCachedArticles(PROFILE_CONTACT.devtoUsername);
        if (cached) {
          setArticles(cached);
          setStatus('success');
          return;
        }
      }

      setStatus('loading');
      try {
        const endpoint = buildDevToArticlesApiUrl(PROFILE_CONTACT.devtoUsername, 6);
        const response = await fetch(endpoint, { signal: options?.signal });
        if (!response.ok) {
          throw new Error(`Dev.to API returned ${response.status}`);
        }
        const data: unknown = await response.json();
        const normalized = normalizeDevToArticles(data);
        writeCachedArticles(PROFILE_CONTACT.devtoUsername, normalized);
        setArticles(normalized);
        setStatus('success');
      } catch (error) {
        if (error instanceof DOMException && error.name === 'AbortError') {
          return;
        }
        setStatus('error');
      }
    },
    []
  );

  useEffect(() => {
    const controller = new AbortController();
    void fetchArticles({ signal: controller.signal });
    return () => controller.abort();
  }, [fetchArticles]);

  const copy =
    locale === 'id'
      ? {
          heading: '04. Tulisan Terbaru',
          subheading:
            'Catatan teknis seputar backend engineering, geospasial, dan arsitektur perangkat lunak yang dipublikasikan langsung dari DEV.to.',
          viewAll: 'Lihat semua di dev.to/danudenny',
          readArticle: 'Baca Artikel',
          minRead: 'mnt baca',
          reactionSingular: 'reaksi',
          reactionPlural: 'reaksi',
          commentSingular: 'komentar',
          commentPlural: 'komentar',
          articleSingular: 'artikel',
          articlePlural: 'artikel',
          loadingLabel: 'Memuat artikel dari dev.to/danudenny...',
          emptyTitle: 'Belum ada artikel yang dipublikasikan.',
          errorTitle: 'Gagal memuat artikel terbaru dari DEV.to.',
          errorHint: 'Silakan coba lagi atau buka profil DEV.to secara langsung.',
          retry: 'Coba Lagi',
          openProfile: 'Buka dev.to/danudenny',
        }
      : {
          heading: '04. Latest Blogs',
          subheading:
            'Technical notes on backend engineering, geospatial pipelines, and software architecture synced directly from DEV.to.',
          viewAll: 'View all on dev.to/danudenny',
          readArticle: 'Read Article',
          minRead: 'min read',
          reactionSingular: 'reaction',
          reactionPlural: 'reactions',
          commentSingular: 'comment',
          commentPlural: 'comments',
          articleSingular: 'article',
          articlePlural: 'articles',
          loadingLabel: 'Loading articles from dev.to/danudenny...',
          emptyTitle: 'No published articles yet.',
          errorTitle: 'Unable to load latest articles from DEV.to.',
          errorHint: 'Please retry or visit the DEV.to profile directly.',
          retry: 'Retry',
          openProfile: 'Open dev.to/danudenny',
        };

  return (
    <section
      id="blog"
      className="cv-auto border-b border-[#E2E2DE] py-12 sm:py-14 md:py-16"
    >
      <div className="mx-auto max-w-[1120px] px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 border-b border-[#E2E2DE] pb-6 sm:flex-row sm:items-end">
          <div>
            <h2 className="text-xl font-semibold tracking-tight text-[#111111] md:text-2xl">
              {copy.heading}
            </h2>
            <p className="mt-2 max-w-2xl text-xs leading-relaxed text-[#525252]">
              {copy.subheading}
            </p>
          </div>

          <div className="flex shrink-0 flex-wrap items-center gap-x-4 gap-y-2 text-xs">
            {status === 'success' && articles.length > 0 && (
              <span className="tabular-nums text-[#737373]">
                {formatCountLabel(
                  articles.length,
                  copy.articleSingular,
                  copy.articlePlural
                )}
              </span>
            )}
            <a
              href={PROFILE_CONTACT.devtoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[36px] items-center gap-1 whitespace-nowrap font-medium text-[#111111] underline underline-offset-4 transition-colors duration-150 hover:text-[#525252] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#111111]"
            >
              <span>{copy.viewAll}</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        {status === 'loading' && (
          <div
            aria-busy="true"
            aria-label={copy.loadingLabel}
            className="divide-y divide-[#E2E2DE] border-b border-[#E2E2DE]"
          >
            {[0, 1, 2].map((slot) => (
              <div
                key={slot}
                className="grid grid-cols-1 gap-4 py-6 md:grid-cols-12 md:gap-6"
              >
                <div className="space-y-2 md:col-span-3">
                  <div className="h-3 w-24 animate-pulse bg-[#E8E8E4]" />
                  <div className="h-3 w-16 animate-pulse bg-[#ECECE8]" />
                </div>
                <div className="space-y-2.5 md:col-span-7">
                  <div className="h-4 w-3/4 animate-pulse bg-[#E2E2DE]" />
                  <div className="h-3 w-full animate-pulse bg-[#ECECE8]" />
                  <div className="h-3 w-40 animate-pulse bg-[#ECECE8]" />
                </div>
                <div className="md:col-span-2 md:flex md:justify-end">
                  <div className="h-3 w-24 animate-pulse bg-[#ECECE8]" />
                </div>
              </div>
            ))}
          </div>
        )}

        {status === 'error' && (
          <div
            role="status"
            className="mt-8 border border-[#D4D4D0] bg-white p-5 text-xs sm:p-6"
          >
            <p className="font-medium text-[#111111]">{copy.errorTitle}</p>
            <p className="mt-1.5 text-[#525252]">{copy.errorHint}</p>
            <div className="mt-4 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => void fetchArticles({ force: true })}
                className="inline-flex min-h-[40px] items-center gap-1.5 border border-[#111111] bg-[#111111] px-4 py-2 text-xs font-medium text-[#F7F7F5] transition-colors duration-150 hover:bg-[#2E2E2E]"
              >
                <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{copy.retry}</span>
              </button>
              <a
                href={PROFILE_CONTACT.devtoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center gap-1.5 border border-[#D4D4D0] bg-white px-4 py-2 text-xs font-medium text-[#111111] transition-colors duration-150 hover:border-[#111111]"
              >
                <span>{copy.openProfile}</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        )}

        {status === 'success' && articles.length === 0 && (
          <div className="mt-8 border border-[#D4D4D0] bg-white p-5 text-xs text-[#525252] sm:p-6">
            <p>{copy.emptyTitle}</p>
            <a
              href={PROFILE_CONTACT.devtoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex min-h-[36px] items-center gap-1 font-medium text-[#111111] underline underline-offset-4 hover:text-[#525252]"
            >
              <span>{copy.openProfile}</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        )}

        {status === 'success' && articles.length > 0 && (
          <div className="divide-y divide-[#E2E2DE] border-b border-[#E2E2DE]">
            {articles.map((article, idx) => {
              const indexLabel = String(idx + 1).padStart(2, '0');
              const formattedDate = formatArticleDate(
                article.publishedAt,
                locale,
                article.readablePublishDate
              );

              return (
                <article
                  key={article.id}
                  data-testid="blog-article-row"
                  className="grid grid-cols-1 gap-3 py-6 transition-colors duration-150 md:grid-cols-12 md:items-baseline md:gap-6"
                >
                  <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 text-xs tabular-nums text-[#737373] md:col-span-3 md:flex-col md:gap-y-1">
                    <span className="font-medium text-[#111111]">
                      {indexLabel} ·{' '}
                      <time dateTime={article.publishedAt || undefined}>
                        {formattedDate}
                      </time>
                    </span>
                    <span>
                      {article.readingTimeMinutes} {copy.minRead}
                    </span>
                    <span>
                      {formatCountLabel(
                        article.reactionsCount,
                        copy.reactionSingular,
                        copy.reactionPlural
                      )}{' '}
                      ·{' '}
                      {formatCountLabel(
                        article.commentsCount,
                        copy.commentSingular,
                        copy.commentPlural
                      )}
                    </span>
                  </div>

                  <div className="min-w-0 md:col-span-7">
                    <h3 className="text-sm font-semibold leading-snug tracking-tight text-[#111111] md:text-base">
                      <a
                        href={article.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="transition-colors duration-150 hover:underline hover:underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#111111]"
                      >
                        {article.title}
                      </a>
                    </h3>

                    {article.description && (
                      <p className="mt-2 text-xs leading-relaxed text-[#404040]">
                        {article.description}
                      </p>
                    )}

                    {article.tags.length > 0 && (
                      <p className="mt-2.5 text-[11px] text-[#737373]">
                        {article.tags.map((tag) => `#${tag}`).join(' · ')}
                      </p>
                    )}
                  </div>

                  <div className="pt-1 md:col-span-2 md:pt-0 md:text-right">
                    <a
                      href={article.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${copy.readArticle}: ${article.title}`}
                      className="inline-flex min-h-[40px] items-center gap-1 whitespace-nowrap text-xs font-medium text-[#111111] underline underline-offset-4 transition-colors duration-150 hover:text-[#525252] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#111111] md:min-h-[32px]"
                    >
                      <span>{copy.readArticle}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
