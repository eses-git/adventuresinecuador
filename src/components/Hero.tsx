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
      layer.style.transform = `translate3d(0, ${latest}px, 0) scale(1.1)`;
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
    <section id="hero" className="relative overflow-hidden">
      <div
        ref={backdropRef}
        aria-hidden="true"
        className="absolute inset-0 will-change-transform"
      >
        <img
          src={POSTER_SRC}
          alt=""
          decoding="sync"
          className="h-full w-full object-cover object-center opacity-35 blur-xl"
        />
      </div>

      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-[#0A1628]/85 via-[#0A1628]/55 to-[#0A1628]"
      />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-10 px-4 py-16 sm:px-6 md:gap-16 lg:grid-cols-12 lg:px-8 lg:py-24">
        <div className="lg:col-span-7">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-gold">
            {t.brandName}
          </p>
          <h1 className="mt-4 font-display text-[clamp(2.5rem,9vw,5.5rem)] font-black leading-[1.02] tracking-[0.05em] text-primary text-balance">
            {t.hero.title}
          </h1>
          <p className="mt-4 max-w-xl font-body text-base font-light leading-relaxed text-primary/90 sm:text-lg">
            {t.hero.subtitle}
          </p>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted sm:text-base">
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
              className="inline-flex min-h-[48px] w-full items-center justify-center border border-gold px-6 py-3.5 text-sm font-semibold uppercase tracking-wider text-primary transition-colors hover:bg-gold/10 sm:w-auto"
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
            className="group mx-auto block w-full max-w-md border border-[#C8A860]/40 bg-[#11223A] p-2 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
          >
            <span className="block aspect-[9/16] w-full overflow-hidden">
              <img
                src={POSTER_SRC}
                alt={art.alt}
                className="h-full w-full object-cover object-top transition-opacity duration-300 group-hover:opacity-90"
              />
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
              className="w-full max-w-md border border-[#C8A860]/40 bg-[#11223A] p-3"
              onClick={(event) => event.stopPropagation()}
            >
              <div className="flex items-center justify-between gap-4">
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
                  {art.caption}
                </span>
                <button
                  type="button"
                  onClick={() => setPosterOpen(false)}
                  aria-label={art.closeLabel}
                  className="flex h-11 w-11 shrink-0 items-center justify-center border border-gold/40 bg-[#0A1628] text-gold transition-colors hover:bg-gold hover:text-navy"
                >
                  <CloseIcon className="h-6 w-6" />
                </button>
              </div>
              <div className="mt-3 border border-[#C8A860]/30 bg-[#11223A] p-2">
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