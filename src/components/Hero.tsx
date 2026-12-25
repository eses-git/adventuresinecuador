import { useEffect, useRef, useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { content, keyArtCopy, whatsappLinks } from '../data/content';
import { WhatsAppButton } from './WhatsAppButton';
import { SoundtrackPreview } from './SoundtrackPreview';
import { CloseIcon } from './icons';

const BACKDROP_SRC = '/images/hero.jpeg';
const POSTER_SRC = '/images/plakatcima.jpeg';

export function Hero() {
  const { language } = useLanguage();
  const t = content[language];
  const art = keyArtCopy[language];

  const [posterOpen, setPosterOpen] = useState(false);
  const backdropRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (reduced.matches) return;

    const layer = backdropRef.current;
    if (!layer) return;

    let rafId = 0;
    let latest = 0;

    const apply = () => {
      rafId = 0;
      layer.style.transform = `translate3d(0, ${latest}px, 0) scale(1.03)`;
    };

    const handleScroll = () => {
      latest = Math.min(window.scrollY * 0.14, 36);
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

  const presentsLabel = language === 'es' ? 'PRESENTA' : 'PRESENTS';

  return (
    <section
      id="hero"
      className="relative flex min-h-[94vh] items-center justify-center overflow-hidden rounded-none bg-[#0A1628] pt-20 sm:pt-24"
    >
      {/* Full-bleed Chimborazo backdrop — summit framed below navbar */}
      <div
        ref={backdropRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 will-change-transform"
      >
        <img
          src={BACKDROP_SRC}
          alt=""
          decoding="sync"
          className="h-full w-full object-cover object-[50%_18%] opacity-100 contrast-105"
        />
      </div>

      {/* Soft center vignette + light top fade so the volcano crest stays visible */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(10,22,40,0.34)_0%,rgba(10,22,40,0.82)_80%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0A1628]/45 via-transparent to-[#0A1628]"
      />

      {/* Centered cinema title stack (no poster card) */}
      <div className="relative z-10 mx-auto w-full max-w-5xl px-4 py-24 text-center sm:px-6 lg:py-32">
        <p className="font-display text-sm font-semibold uppercase tracking-[0.42em] text-[#F4F5F7]/85 sm:text-base">
          {t.brandName}
        </p>

        <h1 className="mt-4 font-display uppercase text-[#F4F5F7]">
          <span className="mb-3 block text-base font-semibold tracking-[0.45em] text-[#C8A860]/90 sm:text-xl">
            {presentsLabel}
          </span>
          <span className="block bg-gradient-to-b from-[#E5C983] via-[#C8A860] to-[#9A7A3A] bg-clip-text text-7xl font-bold tracking-[0.26em] text-transparent drop-shadow-[0_10px_34px_rgba(0,0,0,0.85)] sm:text-9xl">
            {t.hero.title}
          </span>
          <span className="mt-3 block text-3xl font-medium tracking-[0.42em] text-[#F4F5F7] sm:text-5xl">
            {t.hero.edition}
          </span>
        </h1>

        <div className="mx-auto my-7 h-px w-32 bg-[#C8A860]/70" />

        <p className="mx-auto max-w-3xl font-display text-xl italic tracking-[0.12em] text-[#C8A860] sm:text-3xl">
          {t.hero.tagline}
        </p>

        <p className="mx-auto mt-4 max-w-2xl font-body text-base leading-relaxed text-[#9BA6B2] sm:text-lg">
          {t.hero.support}
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-3.5 sm:flex-row sm:gap-4">
          <WhatsAppButton
            href={whatsappLinks[language]}
            label={t.hero.primaryCta}
            className="min-h-[54px] w-full px-8 text-base sm:w-auto"
          />
          <a
            href="#about"
            className="inline-flex min-h-[54px] w-full items-center justify-center rounded-none border border-[#C8A860]/75 bg-[#0A1628]/70 px-7 py-3.5 text-sm font-semibold uppercase tracking-wider text-[#F4F5F7] transition-colors hover:border-[#C8A860] hover:bg-[#C8A860]/15 sm:w-auto"
          >
            {t.hero.secondaryCta}
          </a>
          <button
            type="button"
            onClick={() => setPosterOpen(true)}
            className="inline-flex min-h-[54px] w-full items-center justify-center rounded-none border border-[#C8A860]/35 bg-[#11223A]/80 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.22em] text-[#C8A860] transition-colors hover:border-[#C8A860] sm:w-auto"
          >
            {art.caption}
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