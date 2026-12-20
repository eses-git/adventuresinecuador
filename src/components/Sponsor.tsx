import { useLanguage } from '../context/LanguageContext';
import { content, whatsappLinks } from '../data/content';
import { WhatsAppButton } from './WhatsAppButton';

export function Sponsor() {
  const { language } = useLanguage();
  const t = content[language];

  return (
    <section id="sponsor" className="scroll-mt-24 py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-gold">
          {t.sponsor.eyebrow}
        </p>
        <h2 className="mt-4 font-display text-3xl font-bold text-primary md:text-5xl">
          {t.sponsor.heading}
        </h2>
        <p className="mt-6 max-w-2xl text-base text-muted md:text-lg">
          {t.sponsor.subtitle}
        </p>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
          {t.sponsor.features.map((feature) => (
            <div key={feature.title} className="border border-gold/25 bg-surface p-6 sm:p-8">
              <div className="h-px w-12 bg-gold" />
              <h3 className="mt-6 font-display text-xl font-semibold text-primary">
                {feature.title}
              </h3>
              <p className="mt-3 text-[15px] leading-relaxed text-muted">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-14 border border-gold/40 bg-gradient-to-br from-surface to-navy p-6 sm:p-10 md:p-14">
          <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
            <div className="max-w-xl">
              <h3 className="font-display text-2xl font-semibold text-primary md:text-3xl">
                {t.sponsor.ctaTitle}
              </h3>
              <p className="mt-4 text-base leading-relaxed text-muted">
                {t.sponsor.ctaText}
              </p>
            </div>
            <WhatsAppButton
              href={whatsappLinks[language]}
              label={t.sponsor.ctaButton}
              className="w-full shrink-0 md:w-auto"
            />
          </div>
        </div>
      </div>
    </section>
  );
}