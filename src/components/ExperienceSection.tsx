import { ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';
import { EXPERIENCES, type Locale } from '../data/profile';
import { getVisibleExperiences } from '../utils/portfolio';

interface ExperienceSectionProps {
  locale: Locale;
}

export function ExperienceSection({ locale }: ExperienceSectionProps) {
  const [showAll, setShowAll] = useState(false);
  const visibleExperiences = getVisibleExperiences(EXPERIENCES, showAll, 5);

  const copy =
    locale === 'id'
      ? {
          heading: '02. Riwayat Kerja',
          subheading:
            'Rekam jejak profesional dari posisi GIS dan sistem spasial hingga Backend Engineer dan Technical Lead (2011 — Sekarang).',
          stackLabel: 'Stack:',
          showAll: `Tampilkan semua ${EXPERIENCES.length} riwayat (2011 — Sekarang)`,
          showRecent: 'Tampilkan 5 riwayat terbaru',
          countLabel: (shown: number, total: number) => `${shown} / ${total} posisi`,
        }
      : {
          heading: '02. Work History',
          subheading:
            'Chronological engineering record from GIS foundations to Senior Backend Engineer and Technical Lead (2011 — Present).',
          stackLabel: 'Stack:',
          showAll: `Show all ${EXPERIENCES.length} roles (2011 — Present)`,
          showRecent: 'Show recent 5 roles',
          countLabel: (shown: number, total: number) => `${shown} / ${total} roles`,
        };

  return (
    <section
      id="experience"
      className="cv-auto border-b border-[#E2E2DE] py-12 sm:py-14 md:py-16"
    >
      <div className="mx-auto max-w-[1120px] px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 border-b border-[#E2E2DE] pb-6 md:flex-row md:items-end">
          <div>
            <h2 className="text-xl font-semibold tracking-tight text-[#111111] md:text-2xl">
              {copy.heading}
            </h2>
            <p className="mt-2 max-w-2xl text-xs leading-relaxed text-[#525252]">
              {copy.subheading}
            </p>
          </div>
          <p
            data-testid="experience-count"
            className="shrink-0 text-xs tabular-nums text-[#737373]"
          >
            {copy.countLabel(visibleExperiences.length, EXPERIENCES.length)}
          </p>
        </div>

        <div className="divide-y divide-[#E2E2DE]">
          {visibleExperiences.map((role) => (
            <article
              key={role.id}
              data-testid="experience-row"
              className="grid grid-cols-1 gap-4 py-8 md:grid-cols-12 md:gap-8"
            >
              <div className="md:col-span-4">
                <p className="text-xs font-medium tabular-nums text-[#111111]">
                  {role.period[locale]}
                </p>
                <p className="mt-1.5 text-sm font-semibold text-[#111111]">
                  {role.company}
                </p>
                <p className="mt-1 text-xs text-[#737373]">{role.location}</p>
              </div>

              <div className="md:col-span-8">
                <h3 className="text-base font-semibold text-[#111111]">
                  {role.role}
                </h3>

                <ul className="mt-3 space-y-2 text-xs leading-[1.7] text-[#3F3F46]">
                  {role.highlights[locale].map((bullet, index) => (
                    <li key={index} className="flex gap-3">
                      <span aria-hidden="true" className="shrink-0 text-[#737373]">
                        —
                      </span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                <p className="mt-4 text-xs text-[#525252]">
                  <span className="text-[#737373]">{copy.stackLabel} </span>
                  {role.stack.join(' · ')}
                </p>
              </div>
            </article>
          ))}
        </div>

        <div className="border-t border-[#E2E2DE] pt-6">
          <button
            type="button"
            onClick={() => setShowAll((prev) => !prev)}
            className="inline-flex min-h-[42px] items-center gap-2 border border-[#D4D4D0] bg-white px-5 py-2.5 text-xs font-medium text-[#111111] transition-colors duration-150 hover:border-[#111111] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111]"
          >
            <span>{showAll ? copy.showRecent : copy.showAll}</span>
            {showAll ? (
              <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>
    </section>
  );
}
