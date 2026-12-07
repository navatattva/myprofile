import { ArrowUpRight, Check, Copy } from 'lucide-react';
import { useState } from 'react';
import { PROFILE_CONTACT, type Locale } from '../data/profile';
import { formatWhatsAppUrl } from '../utils/portfolio';

interface ContactSectionProps {
  locale: Locale;
}

export function ContactSection({ locale }: ContactSectionProps) {
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);

  const waHref = formatWhatsAppUrl(
    PROFILE_CONTACT.phone,
    locale === 'id'
      ? 'Halo Denny, saya ingin berdiskusi mengenai proyek atau peluang kerja.'
      : 'Hi Denny, I would like to discuss a project or engineering opportunity.'
  );

  const copy =
    locale === 'id'
      ? {
          heading: '05. Kontak',
          subheading:
            'Tersedia untuk diskusi peran Technical Lead, Backend Engineering, arsitektur sistem, maupun kolaborasi proyek.',
          channelsTitle: 'Saluran Langsung',
          emailLabel: 'Email',
          phoneLabel: 'Telepon / WhatsApp',
          locationLabel: 'Lokasi',
          linkedinLabel: 'LinkedIn',
          githubLabel: 'GitHub',
          devtoLabel: 'DEV.to',
          cvLabel: 'Dokumen CV',
          cvAction: 'Unduh ATS CV (PDF)',
          copyBtn: 'Salin',
          copiedBtn: 'Tersalin',
          waTitle: 'Hubungi via WhatsApp',
          waLead:
            'Cara tercepat untuk menghubungi saya adalah langsung melalui WhatsApp atau email.',
          waNumberLabel: 'Nomor WhatsApp',
          waLinkLabel: 'Tautan Langsung',
          waTimezoneLabel: 'Zona Waktu',
          waTimezoneValue: 'WIB (UTC+7) · Jakarta, Indonesia',
          waPrimaryCta: 'Contact Me via WhatsApp',
          emailSecondaryCta: 'Kirim Email Langsung',
        }
      : {
          heading: '05. Contact',
          subheading:
            'Available for Technical Lead roles, Backend & Full-Stack Engineering discussions, and system architecture inquiries.',
          channelsTitle: 'Direct Channels',
          emailLabel: 'Email',
          phoneLabel: 'Phone / WhatsApp',
          locationLabel: 'Location',
          linkedinLabel: 'LinkedIn',
          githubLabel: 'GitHub',
          devtoLabel: 'DEV.to',
          cvLabel: 'Resume / CV',
          cvAction: 'Download ATS CV (PDF)',
          copyBtn: 'Copy',
          copiedBtn: 'Copied',
          waTitle: 'Direct WhatsApp',
          waLead:
            'The fastest way to reach me for technical leadership, backend architecture, or project inquiries is directly via WhatsApp.',
          waNumberLabel: 'WhatsApp Number',
          waLinkLabel: 'Direct Link',
          waTimezoneLabel: 'Timezone',
          waTimezoneValue: 'WIB (UTC+7) · Jakarta, Indonesia',
          waPrimaryCta: 'Contact Me on WhatsApp',
          emailSecondaryCta: 'Send Direct Email',
        };

  const handleCopy = async (field: 'email' | 'phone', value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      window.setTimeout(() => setCopiedField(null), 2000);
    } catch {
      setCopiedField(field);
      window.setTimeout(() => setCopiedField(null), 2000);
    }
  };

  return (
    <section id="contact" className="cv-auto py-12 sm:py-14 md:py-16">
      <div className="mx-auto max-w-[1120px] px-4 sm:px-6">
        <div className="border-b border-[#E2E2DE] pb-6">
          <h2 className="text-xl font-semibold tracking-tight text-[#111111] md:text-2xl">
            {copy.heading}
          </h2>
          <p className="mt-2 max-w-2xl text-xs leading-relaxed text-[#525252]">
            {copy.subheading}
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 items-stretch gap-6 sm:gap-8 lg:grid-cols-12">
          <div className="border border-[#D4D4D0] bg-white p-5 sm:p-6 lg:col-span-6">
            <h3 className="border-b border-[#E2E2DE] pb-3 text-xs font-semibold uppercase tracking-wider text-[#111111]">
              {copy.channelsTitle}
            </h3>

            <dl className="divide-y divide-[#ECECE8] text-xs">
              <div className="flex items-center justify-between gap-3 py-3.5">
                <div className="min-w-0">
                  <dt className="text-[#737373]">{copy.emailLabel}</dt>
                  <dd className="mt-1">
                    <a
                      href={`mailto:${PROFILE_CONTACT.email}`}
                      className="break-all font-medium text-[#111111] underline underline-offset-4 hover:text-[#525252]"
                    >
                      {PROFILE_CONTACT.email}
                    </a>
                  </dd>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy('email', PROFILE_CONTACT.email)}
                  aria-label={`${copy.copyBtn} ${copy.emailLabel}`}
                  className="inline-flex min-h-[34px] shrink-0 items-center gap-1.5 border border-[#D4D4D0] px-3 py-1 text-xs text-[#111111] transition-colors duration-150 hover:border-[#111111]"
                >
                  {copiedField === 'email' ? (
                    <>
                      <Check className="h-3 w-3" aria-hidden="true" />
                      <span>{copy.copiedBtn}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" aria-hidden="true" />
                      <span>{copy.copyBtn}</span>
                    </>
                  )}
                </button>
              </div>

              <div className="flex items-center justify-between gap-3 py-3.5">
                <div>
                  <dt className="text-[#737373]">{copy.phoneLabel}</dt>
                  <dd className="mt-1 tabular-nums">
                    <a
                      href={PROFILE_CONTACT.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium text-[#111111] underline underline-offset-4 hover:text-[#525252]"
                    >
                      {PROFILE_CONTACT.phone}
                    </a>
                  </dd>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy('phone', PROFILE_CONTACT.phone)}
                  aria-label={`${copy.copyBtn} ${copy.phoneLabel}`}
                  className="inline-flex min-h-[34px] shrink-0 items-center gap-1.5 border border-[#D4D4D0] px-3 py-1 text-xs text-[#111111] transition-colors duration-150 hover:border-[#111111]"
                >
                  {copiedField === 'phone' ? (
                    <>
                      <Check className="h-3 w-3" aria-hidden="true" />
                      <span>{copy.copiedBtn}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" aria-hidden="true" />
                      <span>{copy.copyBtn}</span>
                    </>
                  )}
                </button>
              </div>

              <div className="py-3.5">
                <dt className="text-[#737373]">{copy.linkedinLabel}</dt>
                <dd className="mt-1">
                  <a
                    href={PROFILE_CONTACT.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-medium text-[#111111] underline underline-offset-4 hover:text-[#525252]"
                  >
                    <span>{PROFILE_CONTACT.linkedinLabel}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </dd>
              </div>

              <div className="py-3.5">
                <dt className="text-[#737373]">{copy.githubLabel}</dt>
                <dd className="mt-1">
                  <a
                    href={PROFILE_CONTACT.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-medium text-[#111111] underline underline-offset-4 hover:text-[#525252]"
                  >
                    <span>{PROFILE_CONTACT.githubLabel}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </dd>
              </div>

              <div className="py-3.5">
                <dt className="text-[#737373]">{copy.devtoLabel}</dt>
                <dd className="mt-1">
                  <a
                    href={PROFILE_CONTACT.devtoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-medium text-[#111111] underline underline-offset-4 hover:text-[#525252]"
                  >
                    <span>{PROFILE_CONTACT.devtoLabel}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </dd>
              </div>

              <div className="py-3.5">
                <dt className="text-[#737373]">{copy.locationLabel}</dt>
                <dd className="mt-1 text-[#111111]">{PROFILE_CONTACT.location}</dd>
              </div>

              <div className="pt-3.5">
                <dt className="text-[#737373]">{copy.cvLabel}</dt>
                <dd className="mt-2">
                  <a
                    href={PROFILE_CONTACT.cvUrl}
                    download={PROFILE_CONTACT.cvFilename}
                    className="inline-flex min-h-[38px] items-center gap-1.5 border border-[#D4D4D0] bg-white px-4 py-2 text-xs font-medium text-[#111111] transition-colors duration-150 hover:border-[#111111]"
                  >
                    <span>{copy.cvAction}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </dd>
              </div>
            </dl>
          </div>

          <div className="flex flex-col justify-between border border-[#D4D4D0] bg-white p-5 sm:p-6 lg:col-span-6">
            <div>
              <h3 className="border-b border-[#E2E2DE] pb-3 text-xs font-semibold uppercase tracking-wider text-[#111111]">
                {copy.waTitle}
              </h3>

              <p className="mt-5 text-xs leading-[1.8] text-[#404040]">
                {copy.waLead}
              </p>

              <dl className="mt-6 divide-y divide-[#ECECE8] border-y border-[#ECECE8] text-xs">
                <div className="flex flex-col gap-1 py-3.5 sm:grid sm:grid-cols-12 sm:gap-2">
                  <dt className="text-[#737373] sm:col-span-5">
                    {copy.waNumberLabel}
                  </dt>
                  <dd className="font-medium tabular-nums text-[#111111] sm:col-span-7">
                    +62 897-5780-504 ({PROFILE_CONTACT.phone})
                  </dd>
                </div>
                <div className="flex flex-col gap-1 py-3.5 sm:grid sm:grid-cols-12 sm:gap-2">
                  <dt className="text-[#737373] sm:col-span-5">
                    {copy.waLinkLabel}
                  </dt>
                  <dd className="sm:col-span-7">
                    <a
                      href={PROFILE_CONTACT.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium text-[#111111] underline underline-offset-4 hover:text-[#525252]"
                    >
                      {PROFILE_CONTACT.whatsappLabel}
                    </a>
                  </dd>
                </div>
                <div className="flex flex-col gap-1 py-3.5 sm:grid sm:grid-cols-12 sm:gap-2">
                  <dt className="text-[#737373] sm:col-span-5">
                    {copy.waTimezoneLabel}
                  </dt>
                  <dd className="text-[#111111] sm:col-span-7">
                    {copy.waTimezoneValue}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="whatsapp-cta"
                className="inline-flex min-h-[42px] items-center gap-2 whitespace-nowrap border border-[#111111] bg-[#111111] px-5 py-2.5 text-xs font-medium text-[#F7F7F5] transition-colors duration-150 hover:bg-[#2E2E2E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111]"
              >
                <span>{copy.waPrimaryCta}</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>

              <a
                href={`mailto:${PROFILE_CONTACT.email}`}
                className="inline-flex min-h-[42px] items-center gap-1.5 whitespace-nowrap border border-[#D4D4D0] bg-white px-5 py-2.5 text-xs font-medium text-[#111111] transition-colors duration-150 hover:border-[#111111] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111]"
              >
                <span>{copy.emailSecondaryCta}</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
