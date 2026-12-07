import { ArrowUpRight, X } from 'lucide-react';
import { useEffect } from 'react';
import type { Locale, ProjectItem } from '../data/profile';

interface ProjectModalProps {
  project: ProjectItem | null;
  locale: Locale;
  onClose: () => void;
}

export function ProjectModal({ project, locale, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) {
    return null;
  }

  const copy =
    locale === 'id'
      ? {
          close: 'Tutup',
          overview: 'Ringkasan Sistem',
          architecture: 'Arsitektur & Implementasi',
          integrations: 'Integrasi',
          stack: 'Teknologi',
          visitLive: 'Kunjungi Situs',
        }
      : {
          close: 'Close',
          overview: 'System Overview',
          architecture: 'Architecture & Delivery',
          integrations: 'Integrations',
          stack: 'Technical Stack',
          visitLive: 'Visit Live Site',
        };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      role="presentation"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        className="max-h-[88vh] w-full max-w-2xl overflow-y-auto border border-[#111111] bg-[#FAF9F6] p-5 sm:p-6 md:p-8"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#E2E2DE] pb-4">
          <div>
            <p className="text-xs text-[#525252]">
              {project.index} · {project.company} · {project.period}
            </p>
            <h3
              id="project-modal-title"
              className="mt-2 text-lg font-semibold leading-snug text-[#111111]"
            >
              {project.title[locale]}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={copy.close}
            className="inline-flex min-h-[40px] min-w-[40px] shrink-0 items-center justify-center border border-[#D4D4D0] bg-white text-[#111111] transition-colors duration-150 hover:border-[#111111] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-6 space-y-6 text-xs leading-relaxed">
          <div>
            <h4 className="font-semibold uppercase tracking-wider text-[#525252]">
              {copy.overview}
            </h4>
            <p className="mt-2 text-sm leading-[1.7] text-[#262626]">
              {project.summary[locale]}
            </p>
          </div>

          <div>
            <h4 className="font-semibold uppercase tracking-wider text-[#525252]">
              {copy.architecture}
            </h4>
            <ul className="mt-3 space-y-2.5 border-t border-[#E2E2DE] pt-3 text-[#262626]">
              {project.architecture[locale].map((item, idx) => (
                <li key={idx} className="flex gap-3">
                  <span className="shrink-0 tabular-nums text-[#737373]">
                    0{idx + 1}.
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <dl className="divide-y divide-[#E2E2DE] border-y border-[#E2E2DE]">
            <div className="flex flex-col gap-1 py-3 sm:grid sm:grid-cols-12 sm:gap-2">
              <dt className="text-[#737373] sm:col-span-4">{copy.integrations}</dt>
              <dd className="text-[#111111] sm:col-span-8">
                {project.integrations.join(' · ')}
              </dd>
            </div>
            <div className="flex flex-col gap-1 py-3 sm:grid sm:grid-cols-12 sm:gap-2">
              <dt className="text-[#737373] sm:col-span-4">{copy.stack}</dt>
              <dd className="text-[#111111] sm:col-span-8">
                {project.stack.join(' · ')}
              </dd>
            </div>
          </dl>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 border border-[#111111] bg-[#111111] px-4 py-2 text-xs font-medium text-[#F7F7F5] transition-colors duration-150 hover:bg-[#2E2E2E]"
              >
                <span>{copy.visitLive}</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            ) : (
              <span className="text-xs text-[#737373]">
                {project.categoryLabel[locale]}
              </span>
            )}

            <button
              type="button"
              onClick={onClose}
              className="border border-[#D4D4D0] bg-white px-4 py-2 text-xs font-medium text-[#111111] transition-colors duration-150 hover:border-[#111111]"
            >
              {copy.close}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
