import { useLanguage } from '../context/LanguageContext';
import { content, whatsappLinks } from '../data/content';
import { WhatsAppButton } from './WhatsAppButton';
import { SoundtrackPreview } from './SoundtrackPreview';

export function Hero() {
  const { language } = useLanguage();
  const t = content[language];

  return (
    <section id="hero" className="hero-full relative flex items-center justify-center">
      <img
        src="/images/hero.jpeg"
        alt=""
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover object-center"
      />
      <div
        className="absolute inset-0 bg-gradient-to-b from-navy/55 via-navy/40 to-navy"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto w-full max-w-4xl px-4 py-24 text-center sm:px-6 sm:py-28 lg:px-8">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold md:text-sm md:tracking-[0.35em]">
          {t.hero.eyebrow}
        </p>
        <h1 className="mt-6 font-display text-[clamp(3rem,16vw,9rem)] font-black leading-none tracking-[0.04em] text-primary sm:mt-8">
          {t.hero.title}
        </h1>
        <p className="mt-4 font-display text-[clamp(1.05rem,5.5vw,2.75rem)] font-semibold uppercase tracking-[0.18em] text-gold md:tracking-[0.45em]">
          {t.hero.subtitle}
        </p>
        <p className="mx-auto mt-6 max-w-2xl font-display text-[clamp(1.3rem,4.5vw,1.875rem)] italic leading-snug text-primary sm:mt-8">
          {t.hero.tagline}
        </p>
        <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-muted md:text-lg">
          {t.hero.support}
        </p>

        <div className="mt-10 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center sm:gap-4">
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

      <SoundtrackPreview />
    </section>
  );
}