import { ArrowRight, ArrowUpRight, Search, X } from 'lucide-react';
import { lazy, Suspense, useDeferredValue, useMemo, useState } from 'react';
import {
  LIVE_PROJECTS,
  PRIVATE_PROJECTS,
  PROJECTS,
  type Locale,
  type ProjectCategory,
  type ProjectItem,
} from '../data/profile';
import {
  filterLiveProjects,
  filterPrivateProjects,
  filterProjects,
} from '../utils/portfolio';

const ProjectModal = lazy(() =>
  import('./ProjectModal').then((m) => ({ default: m.ProjectModal }))
);

interface ProjectsSectionProps {
  locale: Locale;
}

export function ProjectsSection({ locale }: ProjectsSectionProps) {
  const [category, setCategory] = useState<ProjectCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const deferredSearchQuery = useDeferredValue(searchQuery);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const filteredProjects = useMemo(
    () => filterProjects(PROJECTS, category, deferredSearchQuery),
    [category, deferredSearchQuery]
  );

  const showLiveLedger = category === 'all' || category === 'live';
  const showPrivateLedger = category === 'all' || category === 'private';

  const filteredLiveProjects = useMemo(() => {
    if (!showLiveLedger) return [];
    return filterLiveProjects(LIVE_PROJECTS, deferredSearchQuery);
  }, [showLiveLedger, deferredSearchQuery]);

  const filteredPrivateProjects = useMemo(() => {
    if (!showPrivateLedger) return [];
    return filterPrivateProjects(PRIVATE_PROJECTS, deferredSearchQuery);
  }, [showPrivateLedger, deferredSearchQuery]);

  const categories: { id: ProjectCategory; label: string }[] =
    locale === 'id'
      ? [
          { id: 'all', label: 'Semua' },
          { id: 'live', label: 'Situs Live' },
          { id: 'private', label: 'Proyek Private' },
          { id: 'backend-api', label: 'Backend & API' },
          { id: 'fullstack-ai', label: 'Full-Stack & AI' },
          { id: 'gis-data', label: 'GIS & Data' },
        ]
      : [
          { id: 'all', label: 'All' },
          { id: 'live', label: 'Live Sites' },
          { id: 'private', label: 'Private Systems' },
          { id: 'backend-api', label: 'Backend & API' },
          { id: 'fullstack-ai', label: 'Full-Stack & AI' },
          { id: 'gis-data', label: 'GIS & Data' },
        ];

  const copy =
    locale === 'id'
      ? {
          heading: '01. Portofolio Proyek',
          subheading:
            'Sistem produksi pilihan di bidang arsitektur backend, AI e-commerce, platform GIS, situs live, serta sistem internal instansi & enterprise.',
          searchPlaceholder: 'Cari stack atau instansi',
          searchLabel: 'Cari proyek',
          clearSearch: 'Hapus pencarian',
          showingSummary: () => {
            if (category === 'live') {
              return `Menampilkan ${filteredLiveProjects.length} dari ${LIVE_PROJECTS.length} situs live`;
            }
            if (category === 'private') {
              return `Menampilkan ${filteredPrivateProjects.length} dari ${PRIVATE_PROJECTS.length} proyek private`;
            }
            if (category === 'all') {
              return `${filteredProjects.length} studi kasus · ${filteredLiveProjects.length} live · ${filteredPrivateProjects.length} private`;
            }
            return `Menampilkan ${filteredProjects.length} dari ${PROJECTS.length} studi kasus`;
          },
          inspectCta: 'Detail Arsitektur',
          visitCta: 'Kunjungi',
          liveHeading: 'Daftar Proyek Live',
          liveSubheading:
            'Aplikasi dan situs produksi yang aktif di internet beserta stack utamanya.',
          privateHeading: 'Proyek Private & Instansi',
          privateSubheading:
            'Sistem internal enterprise, pemerintah daerah, dan kementerian yang berjalan pada jaringan privat.',
          colIndex: 'No',
          colDomain: 'Domain & Deskripsi',
          colSystem: 'Sistem & Instansi',
          colStack: 'Stack',
          colAction: 'Tautan',
          colAccess: 'Akses',
          privateBadge: 'Internal / Privat',
          openSite: 'Buka Situs',
          emptyTitle: 'Tidak ada proyek yang cocok dengan filter ini.',
          resetFilters: 'Reset Filter',
        }
      : {
          heading: '01. Selected Projects',
          subheading:
            'Production systems built across backend architecture, AI ecommerce, geospatial platforms, live web deployments, and private enterprise systems.',
          searchPlaceholder: 'Filter by stack or client',
          searchLabel: 'Filter projects',
          clearSearch: 'Clear search',
          showingSummary: () => {
            if (category === 'live') {
              return `Showing ${filteredLiveProjects.length} of ${LIVE_PROJECTS.length} live sites`;
            }
            if (category === 'private') {
              return `Showing ${filteredPrivateProjects.length} of ${PRIVATE_PROJECTS.length} private systems`;
            }
            if (category === 'all') {
              return `${filteredProjects.length} case studies · ${filteredLiveProjects.length} live · ${filteredPrivateProjects.length} private`;
            }
            return `Showing ${filteredProjects.length} of ${PROJECTS.length} case studies`;
          },
          inspectCta: 'Inspect Architecture',
          visitCta: 'Live Site',
          liveHeading: 'Live Web Deployments',
          liveSubheading:
            'Production websites and web applications currently accessible online.',
          privateHeading: 'Private & Institutional Systems',
          privateSubheading:
            'Enterprise, municipal, and government ministry systems deployed in private environments.',
          colIndex: '#',
          colDomain: 'Domain & Scope',
          colSystem: 'System & Client',
          colStack: 'Stack',
          colAction: 'Link',
          colAccess: 'Access',
          privateBadge: 'Private / Internal',
          openSite: 'Visit Live',
          emptyTitle: 'No projects match the current filter.',
          resetFilters: 'Reset Filters',
        };

  const hasAnyResults =
    filteredProjects.length > 0 ||
    filteredLiveProjects.length > 0 ||
    filteredPrivateProjects.length > 0;

  return (
    <section id="projects" className="border-b border-[#E2E2DE] py-12 sm:py-14 md:py-16">
      <div className="mx-auto max-w-[1120px] px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <h2 className="text-xl font-semibold tracking-tight text-[#111111] md:text-2xl">
              {copy.heading}
            </h2>
            <p className="mt-2 max-w-2xl text-xs leading-relaxed text-[#525252]">
              {copy.subheading}
            </p>
          </div>
          <p
            data-testid="projects-count"
            className="shrink-0 text-xs tabular-nums text-[#737373]"
          >
            {copy.showingSummary()}
          </p>
        </div>

        <div className="mt-8 flex flex-col justify-between gap-4 border-y border-[#E2E2DE] py-4 lg:flex-row lg:items-center">
          <div
            role="tablist"
            aria-label={locale === 'id' ? 'Kategori proyek' : 'Project categories'}
            className="flex flex-wrap items-center gap-1"
          >
            {categories.map((item) => {
              const active = category === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setCategory(item.id)}
                  className={`min-h-[38px] whitespace-nowrap shrink-0 border px-3 py-1.5 text-xs transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] ${
                    active
                      ? 'border-[#111111] bg-[#111111] font-medium text-[#F7F7F5]'
                      : 'border-transparent bg-transparent text-[#525252] hover:border-[#D4D4D0] hover:text-[#111111]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-72">
            <label htmlFor="project-search" className="sr-only">
              {copy.searchLabel}
            </label>
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#737373]"
              aria-hidden="true"
            />
            <input
              id="project-search"
              type="text"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder={copy.searchPlaceholder}
              className="min-h-[40px] w-full border border-[#D4D4D0] bg-white py-2 pl-9 pr-9 text-xs text-[#111111] placeholder:text-[#8A8A86] focus:border-[#111111] focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label={copy.clearSearch}
                className="absolute right-2 top-1/2 inline-flex h-7 w-7 -translate-y-1/2 items-center justify-center text-[#525252] hover:text-[#111111]"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>

        {!hasAnyResults ? (
          <div className="mt-8 border border-[#E2E2DE] bg-white p-10 text-center">
            <p className="text-sm text-[#525252]">{copy.emptyTitle}</p>
            <button
              type="button"
              onClick={() => {
                setCategory('all');
                setSearchQuery('');
              }}
              className="mt-4 border border-[#111111] bg-[#111111] px-4 py-2 text-xs font-medium text-[#F7F7F5]"
            >
              {copy.resetFilters}
            </button>
          </div>
        ) : (
          <>
            {filteredProjects.length > 0 && (
              <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
                {filteredProjects.map((project, idx) => {
                  const spanTwoCols = filteredProjects.length % 2 === 1 && idx === 0;
                  return (
                    <article
                      key={project.id}
                      data-testid="project-card"
                      className={`flex flex-col justify-between border border-[#D4D4D0] bg-white p-5 transition-colors duration-150 hover:border-[#111111] sm:p-6 ${
                        spanTwoCols ? 'md:col-span-2' : ''
                      }`}
                    >
                      <div>
                        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#737373]">
                          <span>
                            {project.index} · {project.company}
                          </span>
                          <span className="tabular-nums">{project.period}</span>
                        </div>

                        <h3 className="mt-3 text-base font-semibold leading-snug text-[#111111]">
                          {project.title[locale]}
                        </h3>

                        <p className="mt-3 text-xs leading-[1.7] text-[#404040]">
                          {project.summary[locale]}
                        </p>
                      </div>

                      <div className="mt-6 border-t border-[#ECECE8] pt-4">
                        <p className="text-xs leading-relaxed text-[#525252]">
                          {project.stack.join(' · ')}
                        </p>

                        <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
                          <span className="text-xs text-[#737373]">
                            {project.categoryLabel[locale]}
                          </span>

                          <div className="flex items-center gap-4">
                            {project.liveUrl && (
                              <a
                                href={project.liveUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`${copy.visitCta}: ${project.liveUrl}`}
                                className="inline-flex min-h-[36px] items-center gap-1 whitespace-nowrap text-xs text-[#525252] underline underline-offset-4 hover:text-[#111111] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111]"
                              >
                                <span>{copy.visitCta}</span>
                                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                              </a>
                            )}

                            <button
                              type="button"
                              onClick={() => setSelectedProject(project)}
                              aria-label={`${copy.inspectCta}: ${project.title[locale]}`}
                              className="inline-flex min-h-[36px] items-center gap-1.5 whitespace-nowrap text-xs font-medium text-[#111111] underline underline-offset-4 hover:text-[#525252] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111]"
                            >
                              <span>{copy.inspectCta}</span>
                              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}

            {filteredLiveProjects.length > 0 && (
              <div
                data-testid="live-projects-section"
                className={filteredProjects.length > 0 ? 'mt-12' : 'mt-8'}
              >
                <div className="flex flex-col justify-between gap-2 border-b border-[#E2E2DE] pb-4 sm:flex-row sm:items-end">
                  <div>
                    <h3 className="text-sm font-semibold uppercase tracking-wider text-[#111111]">
                      {copy.liveHeading}
                    </h3>
                    <p className="mt-1 text-xs text-[#525252]">
                      {copy.liveSubheading}
                    </p>
                  </div>
                  <p className="text-xs tabular-nums text-[#737373]">
                    {filteredLiveProjects.length} / {LIVE_PROJECTS.length}
                  </p>
                </div>

                <div className="mt-4 border border-[#D4D4D0] bg-white">
                  <div className="hidden grid-cols-12 gap-4 border-b border-[#E2E2DE] bg-[#FAF9F6] px-4 py-3 text-xs font-medium text-[#737373] md:grid">
                    <div className="col-span-1">{copy.colIndex}</div>
                    <div className="col-span-6">{copy.colDomain}</div>
                    <div className="col-span-3">{copy.colStack}</div>
                    <div className="col-span-2 text-right">{copy.colAction}</div>
                  </div>

                  <div className="divide-y divide-[#ECECE8]">
                    {filteredLiveProjects.map((item) => (
                      <div
                        key={item.id}
                        data-testid="live-project-row"
                        className="grid grid-cols-1 gap-2 px-4 py-4 text-xs transition-colors duration-150 hover:bg-[#FAF9F6] md:grid-cols-12 md:items-start md:gap-4"
                      >
                        <div className="hidden tabular-nums text-[#737373] md:col-span-1 md:block">
                          {item.index}
                        </div>

                        <div className="md:col-span-6">
                          <div className="flex items-baseline gap-2">
                            <span className="tabular-nums text-[#737373] md:hidden">
                              {item.index}.
                            </span>
                            <a
                              href={item.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="break-all font-semibold text-[#111111] underline underline-offset-4 hover:text-[#525252]"
                            >
                              {item.domain}
                            </a>
                          </div>
                          <p className="mt-1 text-[#525252]">
                            {item.note[locale]}
                          </p>
                        </div>

                        <div className="text-[#262626] md:col-span-3">
                          {item.stack.join(' · ')}
                        </div>

                        <div className="md:col-span-2 md:text-right">
                          <a
                            href={item.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${copy.openSite}: ${item.domain}`}
                            className="inline-flex min-h-[32px] items-center gap-1 whitespace-nowrap font-medium text-[#111111] underline underline-offset-4 hover:text-[#525252]"
                          >
                            <span>{copy.openSite}</span>
                            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </a>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {filteredPrivateProjects.length > 0 && (
              <div
                data-testid="private-projects-section"
                className={
                  filteredProjects.length > 0 || filteredLiveProjects.length > 0
                    ? 'mt-12'
                    : 'mt-8'
                }
              >
                <div className="flex flex-col justify-between gap-2 border-b border-[#E2E2DE] pb-4 sm:flex-row sm:items-end">
                  <div>
                    <h3 className="text-sm font-semibold uppercase tracking-wider text-[#111111]">
                      {copy.privateHeading}
                    </h3>
                    <p className="mt-1 text-xs text-[#525252]">
                      {copy.privateSubheading}
                    </p>
                  </div>
                  <p className="text-xs tabular-nums text-[#737373]">
                    {filteredPrivateProjects.length} / {PRIVATE_PROJECTS.length}
                  </p>
                </div>

                <div className="mt-4 border border-[#D4D4D0] bg-white">
                  <div className="hidden grid-cols-12 gap-4 border-b border-[#E2E2DE] bg-[#FAF9F6] px-4 py-3 text-xs font-medium text-[#737373] md:grid">
                    <div className="col-span-1">{copy.colIndex}</div>
                    <div className="col-span-6">{copy.colSystem}</div>
                    <div className="col-span-3">{copy.colStack}</div>
                    <div className="col-span-2 text-right">{copy.colAccess}</div>
                  </div>

                  <div className="divide-y divide-[#ECECE8]">
                    {filteredPrivateProjects.map((item) => (
                      <div
                        key={item.id}
                        data-testid="private-project-row"
                        className="grid grid-cols-1 gap-2 px-4 py-4 text-xs transition-colors duration-150 hover:bg-[#FAF9F6] md:grid-cols-12 md:items-start md:gap-4"
                      >
                        <div className="hidden tabular-nums text-[#737373] md:col-span-1 md:block">
                          {item.index}
                        </div>

                        <div className="md:col-span-6">
                          <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                            <span className="tabular-nums text-[#737373] md:hidden">
                              {item.index}.
                            </span>
                            <span className="font-semibold text-[#111111]">
                              {item.name[locale]}
                            </span>
                            <span className="text-[#737373]">· {item.client}</span>
                          </div>
                          <p className="mt-1 text-[#525252]">
                            {item.scope[locale]}
                          </p>
                        </div>

                        <div className="text-[#262626] md:col-span-3">
                          {item.stack.join(' · ')}
                        </div>

                        <div className="text-[#737373] md:col-span-2 md:text-right">
                          {copy.privateBadge}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </>
        )}
      </div>

      {selectedProject && (
        <Suspense fallback={null}>
          <ProjectModal
            project={selectedProject}
            locale={locale}
            onClose={() => setSelectedProject(null)}
          />
        </Suspense>
      )}
    </section>
  );
}
