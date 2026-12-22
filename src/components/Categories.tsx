import { useLanguage } from '../context/LanguageContext';
import { content } from '../data/content';

export function Categories() {
  const { language } = useLanguage();
  const t = content[language];

  return (
    <section id="categories" className="scroll-mt-24 py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-gold">
          {t.categories.eyebrow}
        </p>
        <h2 className="mt-4 font-display text-3xl font-bold text-primary md:text-5xl">
          {t.categories.heading}
        </h2>
        <p className="mt-3 text-xs font-semibold uppercase tracking-[0.2em] text-muted">
          {t.categories.exclusivityNote}
        </p>

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {t.categories.items.map((item) => (
            <div
              key={item.name}
              className="flex flex-col justify-between gap-6 border border-gold/25 bg-navy p-6 sm:p-7"
            >
              <div>
                <h3 className="font-display text-xl font-semibold leading-snug text-primary">
                  {item.name}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {item.examples}
                </p>
              </div>
              <span className="inline-flex w-fit items-center gap-2 border border-gold/60 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-gold">
                <span className="h-1.5 w-1.5 bg-gold" aria-hidden="true" />
                {t.categories.statusLabel}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}