import { useEffect, useRef, useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { content, keyArtCopy, whatsappLinks } from '../data/content';
import { WhatsAppButton } from './WhatsAppButton';
import { SoundtrackPreview } from './SoundtrackPreview';
import { CloseIcon } from './icons';

const POSTER_SRC = '/images/plakatcima.jpeg';

export function Hero() {
  const { language } = useLanguage();
  const t = content[language];
  const art = keyArtCopy[language];

  const [posterOpen, setPosterOpen] = useState(false);
  const backdropRef = useRef<HTMLDivElement | null>(null);

  // Scroll-linked parallax with prefers-reduced-motion support.
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (reduced.matches) return;

    const layer = backdropRef.current;
    if (!layer) return;

    let rafId = 0;
    let latest = 0;

    const apply = () => {
      rafId = 0;
      layer.style.transform = `translate3d(0, ${latest}px, 0) scale(1.12)`;
    };

    const handleScroll = () => {
      latest = Math.min(window.scrollY * 0.25, 64);
      if (!rafId) {
        rafId = requestAnimationFrame(apply);
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  // Poster modal: Escape + body scroll lock.
  useEffect(() => {
    if (!posterOpen) return;

    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setPosterOpen(false);
    };
    document.addEventListener('keydown', onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = previous;
    };
  }, [posterOpen]);

  return (
    <section id="hero" className="relative overflow-hidden rounded-none bg-[#0A1628]">
      {/* Parallax ambient poster backdrop */}
      <div
        ref={backdropRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 scale-110 will-change-transform"
      >
        <img
          src={POSTER_SRC}
          alt=""
          decoding="sync"
          className="h-full w-full object-cover object-top opacity-30 blur-2xl saturate-125"
        />
      </div>

      {/* Subtle gold radial glow + deep navy editorial scrim */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_78%_35%,rgba(200,168,96,0.14),transparent_55%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0A1628]/85 via-[#0A1628]/55 to-[#0A1628]"
      />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-10 px-4 py-16 sm:px-6 md:gap-16 lg:grid-cols-12 lg:px-8 lg:py-24">
        <div className="lg:col-span-7">
          <div className="inline-flex items-center gap-3 border-l-2 border-[#C8A860] pl-3">
            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-[#C8A860]">
              {t.brandName}
            </span>
          </div>

          <h1 className="mt-5 uppercase leading-[0.98]">
            <span className="block font-display text-5xl font-semibold tracking-[0.08em] text-[#C8A860] sm:text-7xl">
              {t.hero.title}
            </span>
            <span className="mt-1 block font-sans text-4xl font-bold tracking-[0.04em] text-[#F4F4F2] sm:text-6xl">
              {t.hero.edition}
            </span>
          </h1>

          <p className="mt-5 max-w-xl font-body text-lg font-medium leading-relaxed text-[#F4F4F2]/95 sm:text-xl">
            {t.hero.tagline}
          </p>

          <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted sm:text-base">
            {t.hero.support}
          </p>

          <div className="mt-8 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:gap-4">
            <WhatsAppButton
              href={whatsappLinks[language]}
              label={t.hero.primaryCta}
              className="w-full sm:w-auto"
            />
            <a
              href="#about"
              className="inline-flex min-h-[48px] w-full items-center justify-center rounded-none border border-[#C8A860]/70 bg-[#0A1628]/60 px-6 py-3.5 text-sm font-semibold uppercase tracking-wider text-primary transition-colors hover:border-[#C8A860] hover:bg-[#C8A860]/15 sm:w-auto"
            >
              {t.hero.secondaryCta}
            </a>
          </div>
        </div>

        <div className="lg:col-span-5">
          <button
            type="button"
            onClick={() => setPosterOpen(true)}
            aria-label={art.openLabel}
            className="group relative mx-auto block w-full max-w-md rounded-none border border-[#C8A860]/50 bg-[#11223A] p-2 shadow-[0_24px_70px_rgba(0,0,0,0.65)] transition-all duration-300 hover:border-[#C8A860] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A860]"
          >
            <span className="relative block aspect-[9/16] w-full overflow-hidden">
              <img
                src={POSTER_SRC}
                alt={art.alt}
                decoding="sync"
                className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
              />
              <span className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-[#0A1628]/95 via-[#0A1628]/50 to-transparent px-4 py-3">
                <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C8A860]">
                  {art.caption}
                </span>
                <span className="text-[11px] uppercase tracking-[0.18em] text-[#F4F4F2]/80">
                  {language === 'es' ? 'Ampliar' : 'Expand'}
                </span>
              </span>
            </span>
          </button>
        </div>
      </div>

      <SoundtrackPreview />

      {posterOpen && (
        <div
          className="fixed inset-0 z-[110] overflow-y-auto bg-[#0A1628]/95"
          role="dialog"
          aria-modal="true"
          aria-label={art.modalLabel}
          onClick={() => setPosterOpen(false)}
        >
          <div className="flex min-h-full items-center justify-center p-4 sm:p-8">
            <div
              className="w-full max-w-md rounded-none border border-[#C8A860]/40 bg-[#11223A] p-3"
              onClick={(event) => event.stopPropagation()}
            >
              <div className="flex items-center justify-between gap-4">
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C8A860]">
                  {art.caption}
                </span>
                <button
                  type="button"
                  onClick={() => setPosterOpen(false)}
                  aria-label={art.closeLabel}
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-none border border-[#C8A860]/40 bg-[#0A1628] text-[#C8A860] transition-colors hover:bg-[#C8A860] hover:text-[#0A1628]"
                >
                  <CloseIcon className="h-6 w-6" />
                </button>
              </div>
              <div className="mt-3 rounded-none border border-[#C8A860]/30 bg-[#11223A] p-2">
                <img
                  src={POSTER_SRC}
                  alt={art.alt}
                  className="mx-auto max-h-[72vh] w-auto max-w-full object-contain"
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}