import { PROFILE_CONTACT, type Locale } from '../data/profile';

interface FooterProps {
  locale: Locale;
}

export function Footer({ locale }: FooterProps) {
  const backToTop = locale === 'id' ? 'Kembali ke atas ↑' : 'Back to top ↑';

  return (
    <footer className="border-t border-[#E2E2DE] py-8">
      <div className="mx-auto flex max-w-[1120px] flex-col items-start justify-between gap-4 px-4 text-xs text-[#525252] sm:flex-row sm:items-center sm:px-6">
        <p>
          © {new Date().getFullYear()} {PROFILE_CONTACT.name} ·{' '}
          {PROFILE_CONTACT.location}
        </p>

        <div className="flex flex-wrap items-center gap-6">
          <a
            href={PROFILE_CONTACT.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#111111] hover:underline hover:underline-offset-4"
          >
            LinkedIn
          </a>
          <a
            href={PROFILE_CONTACT.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#111111] hover:underline hover:underline-offset-4"
          >
            GitHub
          </a>
          <a
            href={PROFILE_CONTACT.devtoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#111111] hover:underline hover:underline-offset-4"
          >
            DEV.to
          </a>
          <a
            href="#top"
            className="text-[#111111] hover:underline hover:underline-offset-4"
          >
            {backToTop}
          </a>
        </div>
      </div>
    </footer>
  );
}
