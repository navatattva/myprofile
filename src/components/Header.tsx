import { Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { PROFILE_CONTACT, type Locale } from '../data/profile';

interface HeaderProps {
  locale: Locale;
}

export function Header({ locale }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileMenuOpen]);

  const navItems =
    locale === 'id'
      ? [
          { href: '#projects', label: 'Proyek' },
          { href: '#experience', label: 'Riwayat Kerja' },
          { href: '#skills', label: 'Keahlian' },
          { href: '#blog', label: 'Blog' },
          { href: '#contact', label: 'Kontak' },
        ]
      : [
          { href: '#projects', label: 'Projects' },
          { href: '#experience', label: 'Experience' },
          { href: '#skills', label: 'Stack' },
          { href: '#blog', label: 'Blog' },
          { href: '#contact', label: 'Contact' },
        ];

  const ctaLabel = locale === 'id' ? 'Unduh CV' : 'Download CV';

  return (
    <header className="sticky top-0 z-40 border-b border-[#E2E2DE] bg-[#F7F7F5]/95 backdrop-blur-xs">
      <div className="mx-auto flex h-14 max-w-[1120px] items-center justify-between gap-4 px-4 sm:px-6 md:gap-8">
        <a
          href="#top"
          className="whitespace-nowrap shrink-0 text-sm font-semibold tracking-tight text-[#111111] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#111111]"
        >
          {PROFILE_CONTACT.name}
        </a>

        <nav
          aria-label={locale === 'id' ? 'Navigasi utama' : 'Primary navigation'}
          className="hidden items-center gap-6 md:flex"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap shrink-0 text-xs text-[#525252] transition-colors duration-150 hover:text-[#111111] hover:underline hover:underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#111111]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <a
            href={PROFILE_CONTACT.cvUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden whitespace-nowrap shrink-0 border border-[#111111] bg-[#111111] px-4 py-1.5 text-xs font-medium text-[#F7F7F5] transition-colors duration-150 hover:bg-[#2E2E2E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] md:inline-flex"
          >
            {ctaLabel}
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={
              mobileMenuOpen
                ? locale === 'id'
                  ? 'Tutup menu navigasi'
                  : 'Close navigation menu'
                : locale === 'id'
                  ? 'Buka menu navigasi'
                  : 'Open navigation menu'
            }
            className="inline-flex h-10 w-10 items-center justify-center border border-[#D4D4D0] bg-white text-[#111111] md:hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111]"
          >
            {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="border-t border-[#E2E2DE] bg-[#F7F7F5] px-4 py-4 sm:px-6 md:hidden">
          <nav
            aria-label={locale === 'id' ? 'Navigasi seluler' : 'Mobile navigation'}
            className="flex flex-col gap-1"
          >
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="inline-flex min-h-[42px] items-center text-sm text-[#111111] underline-offset-4 hover:underline"
              >
                {item.label}
              </a>
            ))}
            <a
              href={PROFILE_CONTACT.cvUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileMenuOpen(false)}
              className="mt-2 inline-flex w-fit border border-[#111111] bg-[#111111] px-4 py-2 text-xs font-medium text-[#F7F7F5]"
            >
              {ctaLabel}
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
