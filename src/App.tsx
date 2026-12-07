import { lazy, Suspense, useEffect, useState } from 'react';
import { ContactSection } from './components/ContactSection';
import { ExperienceSection } from './components/ExperienceSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ProjectsSection } from './components/ProjectsSection';
import type { Locale } from './data/profile';
import { syncDocumentSeo } from './utils/seo';

const SkillsSection = lazy(() =>
  import('./components/SkillsSection').then((m) => ({ default: m.SkillsSection }))
);
const BlogSection = lazy(() =>
  import('./components/BlogSection').then((m) => ({ default: m.BlogSection }))
);

const LOCALE_STORAGE_KEY = 'denny-portfolio-locale';

function SectionFallback({ id, minHeight }: { id: string; minHeight: string }) {
  return (
    <section
      id={id}
      aria-hidden="true"
      className={`border-b border-[#E2E2DE] py-14 md:py-16 ${minHeight}`}
    />
  );
}

export default function App() {
  const [locale, setLocale] = useState<Locale>(() => {
    if (typeof window === 'undefined') return 'en';
    const saved = window.localStorage.getItem(LOCALE_STORAGE_KEY);
    return saved === 'id' ? 'id' : 'en';
  });

  useEffect(() => {
    window.localStorage.setItem(LOCALE_STORAGE_KEY, locale);
    syncDocumentSeo(locale);
  }, [locale]);

  const skipLabel =
    locale === 'id' ? 'Langsung ke konten utama' : 'Skip to main content';

  return (
    <div className="min-h-screen bg-[#F7F7F5] text-[#111111] font-mono">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:border focus:border-[#111111] focus:bg-[#111111] focus:px-4 focus:py-2 focus:text-xs focus:font-medium focus:text-[#F7F7F5]"
      >
        {skipLabel}
      </a>
      <Header locale={locale} />
      <main id="main-content" tabIndex={-1} className="focus:outline-none">
        <HeroSection locale={locale} onLocaleChange={setLocale} />
        <ProjectsSection locale={locale} />
        <ExperienceSection locale={locale} />
        <Suspense fallback={<SectionFallback id="skills" minHeight="min-h-[420px]" />}>
          <SkillsSection locale={locale} />
        </Suspense>
        <Suspense fallback={<SectionFallback id="blog" minHeight="min-h-[360px]" />}>
          <BlogSection locale={locale} />
        </Suspense>
        <ContactSection locale={locale} />
      </main>
      <Footer locale={locale} />
    </div>
  );
}
