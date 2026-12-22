import { useLanguage } from '../context/LanguageContext';
import { content } from '../data/content';

export function BrandPromise() {
  const { language } = useLanguage();
  const t = content[language];

  return (
    <section id="promise" className="scroll-mt-24 bg-surface/40 py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-gold">
          {t.brandPromise.eyebrow}
        </p>
        <h2 className="mt-4 max-w-3xl font-display text-3xl font-bold leading-tight text-primary md:text-5xl">
          {t.brandPromise.heading}
        </h2>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
          {t.brandPromise.blocks.map((block) => (
            <div key={block.title} className="border border-gold/25 bg-navy p-6 sm:p-8">
              <div className="h-px w-12 bg-gold" />
              <h3 className="mt-6 font-display text-xl font-semibold text-primary">
                {block.title}
              </h3>
              <p className="mt-3 text-[15px] leading-relaxed text-muted">
                {block.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}