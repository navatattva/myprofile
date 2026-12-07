import {
  CERTIFICATIONS,
  EDUCATION,
  LANGUAGES,
  SKILL_GROUPS,
  type Locale,
} from '../data/profile';
import { TechIcon } from './TechIcon';

interface SkillsSectionProps {
  locale: Locale;
}

export function SkillsSection({ locale }: SkillsSectionProps) {
  const copy =
    locale === 'id'
      ? {
          heading: '03. Keahlian Teknis & Latar Belakang',
          subheading:
            'Perangkat teknis, database, infrastruktur cloud, serta latar belakang pendidikan dan sertifikasi.',
          educationTitle: 'Pendidikan',
          certificationsTitle: 'Sertifikasi',
          languagesTitle: 'Bahasa',
        }
      : {
          heading: '03. Technical Stack & Background',
          subheading:
            'Production technologies, data systems, geospatial tooling, formal education, and certifications.',
          educationTitle: 'Education',
          certificationsTitle: 'Certifications',
          languagesTitle: 'Languages',
        };

  return (
    <section
      id="skills"
      className="cv-auto border-b border-[#E2E2DE] py-12 sm:py-14 md:py-16"
    >
      <div className="mx-auto max-w-[1120px] px-4 sm:px-6">
        <div className="border-b border-[#E2E2DE] pb-6">
          <h2 className="text-xl font-semibold tracking-tight text-[#111111] md:text-2xl">
            {copy.heading}
          </h2>
          <p className="mt-2 max-w-2xl text-xs leading-relaxed text-[#525252]">
            {copy.subheading}
          </p>
        </div>

        <dl className="divide-y divide-[#E2E2DE] border-b border-[#E2E2DE]">
          {SKILL_GROUPS.map((group) => (
            <div
              key={group.id}
              className="grid grid-cols-1 gap-3 py-5 md:grid-cols-12 md:gap-8"
            >
              <dt className="text-xs font-semibold text-[#111111] md:col-span-4 md:pt-0.5">
                {group.label[locale]}
              </dt>
              <dd className="md:col-span-8">
                <ul className="flex flex-wrap gap-x-5 gap-y-2.5 text-xs text-[#262626]">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      data-testid="tech-stack-item"
                      className="inline-flex items-center gap-2 whitespace-nowrap"
                    >
                      <TechIcon
                        name={item}
                        className="h-3.5 w-3.5 shrink-0 text-[#404040]"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          ))}
        </dl>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          <div className="border border-[#D4D4D0] bg-white p-6">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#737373]">
              {copy.educationTitle}
            </h3>
            <p className="mt-3 text-sm font-semibold text-[#111111]">
              {EDUCATION.institution}
            </p>
            <p className="mt-1.5 text-xs leading-relaxed text-[#404040]">
              {EDUCATION.degree[locale]}
            </p>
            <p className="mt-2 text-xs tabular-nums text-[#737373]">
              {EDUCATION.period}
            </p>
          </div>

          <div className="border border-[#D4D4D0] bg-white p-6">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#737373]">
              {copy.certificationsTitle}
            </h3>
            <ul className="mt-3 space-y-2 text-xs leading-relaxed text-[#262626]">
              {CERTIFICATIONS.map((cert) => (
                <li key={cert} className="flex gap-2.5">
                  <span aria-hidden="true" className="text-[#737373]">
                    —
                  </span>
                  <span>{cert}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="border border-[#D4D4D0] bg-white p-6">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#737373]">
              {copy.languagesTitle}
            </h3>
            <ul className="mt-3 space-y-2 text-xs leading-relaxed text-[#262626]">
              {LANGUAGES[locale].map((langItem) => (
                <li key={langItem} className="flex gap-2.5">
                  <span aria-hidden="true" className="text-[#737373]">
                    —
                  </span>
                  <span>{langItem}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
