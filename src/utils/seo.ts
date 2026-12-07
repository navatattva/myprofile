import type { Locale } from '../data/profile';

export interface SeoMetadata {
  title: string;
  description: string;
  ogLocale: string;
  ogLocaleAlternate: string;
}

export function getLocalizedSeoMetadata(locale: Locale): SeoMetadata {
  if (locale === 'id') {
    return {
      title: 'Denny Danuwijaya — Software Developer & Technical Lead',
      description:
        'Portofolio teknis Denny Danuwijaya, Technical Lead & Backend Engineer di Jakarta dengan 10+ tahun pengalaman Node.js, FastAPI, Laravel, GIS, dan AI e-commerce.',
      ogLocale: 'id_ID',
      ogLocaleAlternate: 'en_US',
    };
  }

  return {
    title: 'Denny Danuwijaya — Software Developer & Technical Lead',
    description:
      'Technical portfolio of Denny Danuwijaya, Technical Lead & Backend Engineer in Jakarta with 10+ years in Node.js, FastAPI, Laravel, GIS, and AI ecommerce.',
    ogLocale: 'en_US',
    ogLocaleAlternate: 'id_ID',
  };
}

export function buildCanonicalUrl(origin: string, pathname: string): string {
  const cleanOrigin = origin.replace(/\/+$/, '');
  const cleanPath = pathname.startsWith('/') ? pathname : `/${pathname}`;
  return `${cleanOrigin}${cleanPath}`;
}

function upsertMeta(attr: 'name' | 'property', key: string, content: string): void {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export function syncDocumentSeo(locale: Locale): void {
  if (typeof document === 'undefined' || typeof window === 'undefined') {
    return;
  }

  const meta = getLocalizedSeoMetadata(locale);
  const canonicalUrl = buildCanonicalUrl(
    window.location.origin,
    window.location.pathname
  );

  document.documentElement.lang = locale;
  document.title = meta.title;

  upsertMeta('name', 'description', meta.description);
  upsertMeta('property', 'og:title', meta.title);
  upsertMeta('property', 'og:description', meta.description);
  upsertMeta('property', 'og:locale', meta.ogLocale);
  upsertMeta('property', 'og:locale:alternate', meta.ogLocaleAlternate);
  upsertMeta('property', 'og:url', canonicalUrl);
  upsertMeta('name', 'twitter:title', meta.title);
  upsertMeta('name', 'twitter:description', meta.description);

  let canonicalLink = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!canonicalLink) {
    canonicalLink = document.createElement('link');
    canonicalLink.setAttribute('rel', 'canonical');
    document.head.appendChild(canonicalLink);
  }
  canonicalLink.setAttribute('href', canonicalUrl);
}
