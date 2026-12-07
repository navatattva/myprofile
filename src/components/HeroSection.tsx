import { Check, Copy, ArrowUpRight } from 'lucide-react';
import { useState } from 'react';
import {
  EXPERIENCES,
  PROFILE_CONTACT,
  PROFILE_SUMMARY,
  PROJECTS,
  type Locale,
} from '../data/profile';
import { getCareerSummaryMetrics } from '../utils/portfolio';

interface HeroSectionProps {
  locale: Locale;
  onLocaleChange: (locale: Locale) => void;
}

export function HeroSection({ locale, onLocaleChange }: HeroSectionProps) {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const metrics = getCareerSummaryMetrics(EXPERIENCES, PROJECTS);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE_CONTACT.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    }
  };

  const copy =
    locale === 'id'
      ? {
          kicker: 'Central Jakarta, Indonesia · Profil Teknis & Portofolio',
          primaryCta: 'Hubungi Saya',
          copyEmail: 'Salin Email',
          copied: 'Email Tersalin',
          dossierTitle: 'Ringkasan Teknis',
          focusLabel: 'Fokus Utama',
          focusValue: 'Backend, REST API, GIS & Full-Stack',
          currentLabel: 'Posisi Saat Ini',
          currentValue: 'Technical Lead — Stylo',
          stackLabel: 'Teknologi Inti',
          stackValue: 'Node.js, NestJS, FastAPI, Laravel, React, PostgreSQL',
          emailLabel: 'Email Langsung',
          cvLabel: 'Dokumen CV',
          cvLinkText: 'Denny_Danuwijaya_CV_ATS.pdf',
          statYearsLabel: 'Rentang Karir',
          statRolesLabel: 'Riwayat Kerja',
          statProjectsLabel: 'Studi Kasus · 8 Live · 7 Private',
          statBaseLabel: 'Basis Lokasi',
        }
      : {
          kicker: 'Central Jakarta, Indonesia · Technical Profile & Portfolio',
          primaryCta: 'Contact Me',
          copyEmail: 'Copy Email',
          copied: 'Email Copied',
          dossierTitle: 'Technical Dossier',
          focusLabel: 'Primary Focus',
          focusValue: 'Backend, REST APIs, GIS & Full-Stack',
          currentLabel: 'Current Role',
          currentValue: 'Technical Lead — Stylo',
          stackLabel: 'Core Stack',
          stackValue: 'Node.js, NestJS, FastAPI, Laravel, React, PostgreSQL',
          emailLabel: 'Direct Email',
          cvLabel: 'Curriculum Vitae',
          cvLinkText: 'Denny_Danuwijaya_CV_ATS.pdf',
          statYearsLabel: 'Career Span',
          statRolesLabel: 'Work History',
          statProjectsLabel: 'Case Studies · 8 Live · 7 Private',
          statBaseLabel: 'Location Base',
        };

  return (
    <section id="top" className="border-b border-[#E2E2DE] py-10 sm:py-12 md:py-16">
      <div className="mx-auto max-w-[1120px] px-4 sm:px-6">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-[#E2E2DE] pb-4">
          <p className="text-xs text-[#525252]">{copy.kicker}</p>

          <div
            role="group"
            aria-label={locale === 'id' ? 'Pilih bahasa' : 'Language selector'}
            className="inline-flex border border-[#D4D4D0] bg-white p-0.5"
          >
            <button
              type="button"
              onClick={() => onLocaleChange('en')}
              aria-pressed={locale === 'en'}
              className={`whitespace-nowrap px-3 py-1 text-xs transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#111111] ${
                locale === 'en'
                  ? 'bg-[#111111] font-medium text-[#F7F7F5]'
                  : 'text-[#525252] hover:text-[#111111]'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => onLocaleChange('id')}
              aria-pressed={locale === 'id'}
              className={`whitespace-nowrap px-3 py-1 text-xs transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#111111] ${
                locale === 'id'
                  ? 'bg-[#111111] font-medium text-[#F7F7F5]'
                  : 'text-[#525252] hover:text-[#111111]'
              }`}
            >
              ID
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <h1 className="text-[clamp(2rem,4vw,3.15rem)] font-semibold leading-[1.1] tracking-tight text-[#111111] [text-wrap:balance]">
                {PROFILE_CONTACT.name}
              </h1>
              <p className="mt-3 text-sm font-medium text-[#3F3F46]">
                {PROFILE_CONTACT.headline[locale]}
              </p>
              <p className="mt-6 max-w-2xl text-sm leading-[1.75] text-[#404040]">
                {PROFILE_SUMMARY[locale]}
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#contact"
                className="inline-flex min-h-[42px] items-center whitespace-nowrap border border-[#111111] bg-[#111111] px-5 py-2.5 text-xs font-medium text-[#F7F7F5] transition-colors duration-150 hover:bg-[#2E2E2E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111]"
              >
                {copy.primaryCta}
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex min-h-[42px] items-center gap-2 whitespace-nowrap border border-[#D4D4D0] bg-white px-5 py-2.5 text-xs font-medium text-[#111111] transition-colors duration-150 hover:border-[#111111] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111]"
              >
                {copiedEmail ? (
                  <>
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{copy.copied}</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{copy.copyEmail}</span>
                  </>
                )}
              </button>
            </div>
          </div>

          <aside
            aria-label={copy.dossierTitle}
            className="flex flex-col justify-between border border-[#D4D4D0] bg-white p-5 sm:p-6 lg:col-span-5"
          >
            <div className="border-b border-[#E2E2DE] pb-3">
              <h2 className="text-xs font-semibold uppercase tracking-wider text-[#111111]">
                {copy.dossierTitle}
              </h2>
            </div>

            <dl className="divide-y divide-[#ECECE8] text-xs">
              <div className="flex flex-col gap-1 py-3 sm:grid sm:grid-cols-12 sm:gap-2">
                <dt className="text-[#737373] sm:col-span-4">{copy.focusLabel}</dt>
                <dd className="text-[#111111] sm:col-span-8">{copy.focusValue}</dd>
              </div>
              <div className="flex flex-col gap-1 py-3 sm:grid sm:grid-cols-12 sm:gap-2">
                <dt className="text-[#737373] sm:col-span-4">{copy.currentLabel}</dt>
                <dd className="text-[#111111] sm:col-span-8">{copy.currentValue}</dd>
              </div>
              <div className="flex flex-col gap-1 py-3 sm:grid sm:grid-cols-12 sm:gap-2">
                <dt className="text-[#737373] sm:col-span-4">{copy.stackLabel}</dt>
                <dd className="leading-relaxed text-[#111111] sm:col-span-8">
                  {copy.stackValue}
                </dd>
              </div>
              <div className="flex flex-col gap-1 py-3 sm:grid sm:grid-cols-12 sm:gap-2">
                <dt className="text-[#737373] sm:col-span-4">{copy.emailLabel}</dt>
                <dd className="min-w-0 sm:col-span-8">
                  <a
                    href={`mailto:${PROFILE_CONTACT.email}`}
                    className="break-all text-[#111111] underline underline-offset-4 hover:text-[#525252]"
                  >
                    {PROFILE_CONTACT.email}
                  </a>
                </dd>
              </div>
              <div className="flex flex-col gap-1 pt-3 sm:grid sm:grid-cols-12 sm:gap-2">
                <dt className="text-[#737373] sm:col-span-4">{copy.cvLabel}</dt>
                <dd className="min-w-0 sm:col-span-8">
                  <a
                    href={PROFILE_CONTACT.cvUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 break-all text-[#111111] underline underline-offset-4 hover:text-[#525252]"
                  >
                    <span>{copy.cvLinkText}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  </a>
                </dd>
              </div>
            </dl>
          </aside>
        </div>

        <div className="mt-10 grid grid-cols-2 border border-[#E2E2DE] bg-white md:grid-cols-4">
          <div className="border-b border-r border-[#E2E2DE] p-3.5 sm:p-4 md:border-b-0">
            <p className="text-base font-semibold tabular-nums text-[#111111] sm:text-lg">
              {metrics.yearsSpan}
            </p>
            <p className="mt-1 text-[11px] leading-snug text-[#525252] sm:text-xs">
              {copy.statYearsLabel}
            </p>
          </div>
          <div className="border-b border-[#E2E2DE] p-3.5 sm:p-4 md:border-b-0 md:border-r">
            <p className="text-base font-semibold tabular-nums text-[#111111] sm:text-lg">
              {metrics.totalRoles}
            </p>
            <p className="mt-1 text-[11px] leading-snug text-[#525252] sm:text-xs">
              {copy.statRolesLabel}
            </p>
          </div>
          <div className="border-r border-[#E2E2DE] p-3.5 sm:p-4">
            <p className="text-base font-semibold tabular-nums text-[#111111] sm:text-lg">
              {metrics.totalProjects}
            </p>
            <p className="mt-1 text-[11px] leading-snug text-[#525252] sm:text-xs">
              {copy.statProjectsLabel}
            </p>
          </div>
          <div className="p-3.5 sm:p-4">
            <p className="text-base font-semibold tabular-nums text-[#111111] sm:text-lg">
              {metrics.baseCity}
            </p>
            <p className="mt-1 text-[11px] leading-snug text-[#525252] sm:text-xs">
              {copy.statBaseLabel}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
