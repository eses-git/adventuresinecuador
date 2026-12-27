import { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { content } from '../data/content';
import { WhatsAppButton } from './WhatsAppButton';

type FilterId = 'all' | 'trade' | 'lead';

function CategoryIcon({ index }: { index: number }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="square"
      strokeLinejoin="miter"
      aria-hidden="true"
      className="h-6 w-6 shrink-0"
    >
      {index === 0 && <path d="m8 3 4 8 5-5 5 15H2L8 3z" />}
      {index === 1 && <path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z" />}
      {index === 2 && (
        <>
          <path d="M5 13a10 10 0 0 1 14 0" />
          <path d="M8.5 16.5a5 5 0 0 1 7 0" />
          <path d="M12 20h.01" />
        </>
      )}
      {index === 3 && (
        <>
          <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
          <circle cx="12" cy="10" r="3" />
        </>
      )}
      {index === 4 && (
        <>
          <rect x="2" y="5" width="20" height="14" />
          <path d="M2 10h20" />
        </>
      )}
      {index === 5 && (
        <>
          <path d="M12 22s8-3 8-10V5l-8-3-8 3v7c0 7 8 10 8 10z" />
          <path d="M9 12h6M12 9v6" />
        </>
      )}
      {index === 6 && (
        <>
          <path d="M17 8h1a4 4 0 1 1 0 8h-1" />
          <path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z" />
          <path d="M6 2v2M10 2v2M14 2v2" />
        </>
      )}
      {index === 7 && (
        <>
          <path d="M21.42 10.92a1 1 0 0 0-.02-1.84L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.83l8.57 3.91a2 2 0 0 0 1.66 0z" />
          <path d="M22 10v6" />
          <path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5" />
        </>
      )}
      {index === 8 && (
        <>
          <path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z" />
          <path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2" />
          <path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2" />
          <path d="M10 6h4M10 10h4M10 14h4M10 18h4" />
        </>
      )}
      {index === 9 && (
        <path d="M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23z" />
      )}
      {index === 10 && (
        <>
          <path d="M2 20v-8a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v8" />
          <path d="M4 10V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v4" />
          <path d="M12 4v6" />
          <path d="M2 18h20" />
        </>
      )}
      {index === 11 && (
        <>
          <path d="M15.2 22H8.8a2 2 0 0 1-2-1.79L5 3h14l-1.81 17.21A2 2 0 0 1 15.2 22Z" />
          <path d="M6 12a5 5 0 0 1 6 0 5 5 0 0 0 6 0" />
        </>
      )}
    </svg>
  );
}

export function Categories() {
  const { language } = useLanguage();
  const t = content[language];
  const { eyebrow, heading, intro, fieldLabels, inquiry, customSlot, items } = t.categories;
  const [activeFilter, setActiveFilter] = useState<FilterId>('all');

  const filters: { id: FilterId; label: string }[] =
    language === 'es'
      ? [
          { id: 'all', label: 'Las 12' },
          { id: 'trade', label: 'Mixto y Canje' },
          { id: 'lead', label: 'Efectivo y Principal' },
        ]
      : [
          { id: 'all', label: 'All 12' },
          { id: 'trade', label: 'Mixed & Trade' },
          { id: 'lead', label: 'Cash & Lead' },
        ];

  const groupOf = (index: number): 'trade' | 'lead' =>
    index === 4 || index === 8 ? 'lead' : 'trade';

  const visibleItems = items
    .map((item, index) => ({ item, index }))
    .filter(({ index }) => activeFilter === 'all' || groupOf(index) === activeFilter);

  return (
    <section id="categories" className="scroll-mt-24 py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-gold">
          {eyebrow}
        </p>
        <h2 className="mt-4 font-display text-3xl font-bold text-primary md:text-5xl">
          {heading}
        </h2>
        <p className="mt-6 max-w-3xl text-base leading-relaxed text-muted md:text-lg">
          {intro.exclusivity}
        </p>

        <figure className="mt-10 border-l-4 border-gold bg-surface/40 p-6 sm:p-8">
          <figcaption className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">
            {intro.founderLabel}
          </figcaption>
          <blockquote className="mt-3 max-w-3xl font-display text-lg italic leading-relaxed text-primary md:text-xl">
            {intro.founderNote}
          </blockquote>
        </figure>

        <div className="mt-12 flex flex-wrap items-center gap-2">
          {filters.map((filter) => (
            <button
              key={filter.id}
              type="button"
              onClick={() => setActiveFilter(filter.id)}
              aria-pressed={activeFilter === filter.id}
              className={`rounded-none border px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] transition-colors ${
                activeFilter === filter.id
                  ? 'border-[#C8A860] bg-[#C8A860] text-[#0A1628]'
                  : 'border-gold/40 text-gold hover:border-[#C8A860]/70 hover:text-[#E5C983]'
              }`}
            >
              {filter.label}
            </button>
          ))}
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visibleItems.map(({ item, index }) => {
            const inquiryText =
              language === 'es'
                ? `Hola, me interesa la categoría «${item.name}» de CIMA: Chimborazo.`
                : `Hi, I'm interested in the "${item.name}" category of CIMA: Chimborazo.`;
            const inquiryHref = `${inquiry.href}${encodeURIComponent(inquiryText)}`;

            return (
              <article
                key={item.name}
                className="group flex h-full flex-col gap-6 border border-gold/40 border-t-2 border-t-[#C8A860]/70 bg-[#11223A]/90 p-6 sm:p-7 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#C8A860]"
              >
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3 text-gold">
                    <CategoryIcon index={index} />
                    <span className="font-display text-2xl font-bold leading-none">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <span className="inline-flex w-fit items-center gap-2 border border-[#C8A860]/50 bg-[#C8A860]/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#E5C983]">
                    <span className="h-1.5 w-1.5 bg-[#E5C983]" aria-hidden="true" />
                    {item.statusLabel}
                  </span>
                </div>

                <h3 className="font-display text-xl font-semibold leading-snug text-primary">
                  {item.name}
                </h3>

                <hr className="border-[#C8A860]/20" aria-hidden="true" />

                <dl className="space-y-3">
                  <div>
                    <dt className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gold">
                      {fieldLabels.scope}
                    </dt>
                    <dd className="mt-0.5 text-sm leading-relaxed text-primary/90">{item.scope}</dd>
                  </div>
                  <div>
                    <dt className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gold">
                      {fieldLabels.integration}
                    </dt>
                    <dd className="mt-0.5 text-sm leading-relaxed text-muted">{item.integration}</dd>
                  </div>
                </dl>

                <div className="mt-auto border-l-2 border-[#C8A860] bg-[#0A1628]/55 px-3.5 py-2.5">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gold">
                    {fieldLabels.modality}
                  </p>
                  <p className="mt-0.5 text-sm leading-relaxed text-muted">{item.modality}</p>
                </div>

                <a
                  href={inquiryHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-between gap-2 border border-gold/40 px-4 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#E5C983] transition-colors duration-300 hover:border-[#C8A860] hover:bg-[#C8A860] hover:text-[#0A1628]"
                >
                  <span>{inquiry.label}</span>
                  <span aria-hidden="true">→</span>
                </a>
              </article>
            );
          })}
        </div>

        <div className="mt-16 border border-gold/40 bg-gradient-to-br from-surface to-navy p-6 sm:p-10 md:p-14">
          <h3 className="font-display text-2xl font-bold leading-tight text-primary md:text-3xl">
            {customSlot.title}
          </h3>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted md:text-lg">
            {customSlot.body}
          </p>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:flex-wrap">
            {customSlot.ctas.map((cta) => (
              <WhatsAppButton
                key={cta.href}
                href={cta.href}
                label={cta.label}
                variant="outline"
                className="w-full sm:w-auto"
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}