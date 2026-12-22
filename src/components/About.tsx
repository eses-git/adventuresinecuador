import { useLanguage } from '../context/LanguageContext';
import { content } from '../data/content';

export function About() {
  const { language } = useLanguage();
  const t = content[language];

  return (
    <section id="about" className="scroll-mt-24 py-24 md:py-32">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-gold">
          {t.about.eyebrow}
        </p>
        <h2 className="mt-4 font-display text-3xl font-bold leading-tight text-primary md:text-5xl">
          {t.about.heading}
        </h2>
        <p className="mt-6 max-w-3xl text-base leading-relaxed text-muted md:text-lg">
          {t.about.paragraph}
        </p>

        <div className="mt-10 border-l-4 border-gold bg-surface/40 p-6 sm:p-8">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold">
            {t.about.noteLabel}
          </p>
          <p className="mt-3 max-w-3xl text-[15px] leading-relaxed text-muted">
            {t.about.productionNote}
          </p>
        </div>

        <figure className="mt-12">
          <div className="border border-gold/25 bg-surface p-2">
            <video
              className="aspect-video w-full rounded-none bg-navy object-cover"
              controls
              playsInline
              preload="metadata"
              poster="/images/cima-poster.jpg"
            >
              <source src="/media/cima-teaser.mp4" type="video/mp4" />
            </video>
          </div>
        </figure>
      </div>
    </section>
  );
}