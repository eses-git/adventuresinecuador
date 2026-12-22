import { useLanguage } from '../context/LanguageContext';
import { content } from '../data/content';

export function PartnershipTiers() {
  const { language } = useLanguage();
  const t = content[language];

  return (
    <section id="tiers" className="scroll-mt-24 bg-surface/40 py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-gold">
          {t.tiers.eyebrow}
        </p>
        <h2 className="mt-4 font-display text-3xl font-bold text-primary md:text-5xl">
          {t.tiers.heading}
        </h2>
        <p className="mt-6 max-w-2xl text-base text-muted md:text-lg">{t.tiers.note}</p>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
          {t.tiers.items.map((tier, index) => (
            <div
              key={tier.name}
              className="border border-gold/40 bg-gradient-to-br from-surface to-navy p-6 sm:p-8"
            >
              <div className="flex items-center justify-between gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center border border-gold font-display text-sm font-bold text-gold">
                  {String(index + 1).padStart(2, '0')}
                </span>
                {tier.tag ? (
                  <span className="text-right text-[10px] font-semibold uppercase tracking-[0.18em] text-gold">
                    {tier.tag}
                  </span>
                ) : null}
              </div>
              <h3 className="mt-6 font-display text-xl font-semibold leading-snug text-primary md:text-2xl">
                {tier.name}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}