import { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { brand, content, menuLabels } from '../data/content';
import type { Language } from '../data/content';

const languages: Language[] = ['es', 'en'];

export function Navbar() {
  const { language, setLanguage } = useLanguage();
  const t = content[language];
  const menu = menuLabels[language];
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-gold/25 bg-navy/85 backdrop-blur-md">
      <nav className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-2 sm:px-6 sm:py-3">
        <a
          href="#hero"
          aria-label={t.brandName}
          className="flex min-w-0 items-center gap-2 sm:gap-3"
        >
          <img
            src="/images/ave-logo.png"
            alt={t.brandName}
            className="h-9 w-9 shrink-0 object-contain sm:h-20 sm:w-20"
          />
          <span className="whitespace-nowrap font-display text-sm font-bold uppercase tracking-[0.18em] text-primary">
            <span className="hidden sm:inline">{t.brandName}</span>
            <span className="sm:hidden">{brand.acronym}</span>
          </span>
        </a>

        <div className="flex items-center gap-2 sm:gap-3">
          <div className="hidden items-center gap-6 md:flex">
            {t.nav.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="inline-flex min-h-[44px] items-center px-2 text-sm uppercase tracking-wider text-muted transition-colors hover:text-gold"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div role="group" aria-label={brand.acronym} className="flex border border-gold/40">
            {languages.map((lang) => (
              <button
                key={lang}
                type="button"
                onClick={() => setLanguage(lang)}
                aria-pressed={language === lang}
                className={`flex h-11 min-w-[44px] items-center justify-center px-2.5 text-xs font-semibold uppercase tracking-widest transition-colors ${
                  language === lang ? 'bg-gold text-navy' : 'text-muted hover:text-gold'
                }`}
              >
                {lang}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? menu.close : menu.open}
            className="flex h-11 w-11 items-center justify-center border border-gold/40 text-gold transition-colors hover:bg-gold/10 md:hidden"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              aria-hidden="true"
              className="h-6 w-6"
            >
              {menuOpen ? (
                <path strokeLinecap="square" d="M6 6l12 12M18 6L6 18" />
              ) : (
                <path strokeLinecap="square" d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>
        </div>
      </nav>

      {menuOpen && (
        <nav
          id="mobile-menu"
          aria-label={t.brandName}
          className="border-t border-gold/25 bg-navy/95 backdrop-blur-md md:hidden"
        >
          <ul className="mx-auto flex max-w-7xl flex-col px-4 py-2 sm:px-6">
            {t.nav.links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="flex min-h-[44px] items-center border-b border-gold/15 px-2 text-sm uppercase tracking-wider text-muted transition-colors last:border-b-0 hover:text-gold"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}