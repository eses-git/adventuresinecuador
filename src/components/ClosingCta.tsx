import { useLanguage } from '../context/LanguageContext';
import { content, whatsappLinks } from '../data/content';
import { WhatsAppButton } from './WhatsAppButton';

export function ClosingCta() {
  const { language } = useLanguage();
  const t = content[language];

  return (
    <section id="contact" className="scroll-mt-24 py-24 md:py-32">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="border border-gold/40 bg-gradient-to-br from-surface to-navy p-6 sm:p-10 md:p-14">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-gold">
            {t.closingCta.eyebrow}
          </p>
          <h2 className="mt-4 font-display text-3xl font-bold leading-tight text-primary md:text-5xl">
            {t.closingCta.heading}
          </h2>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted md:text-lg">
            {t.closingCta.message}
          </p>

          <div className="mt-10 flex flex-col gap-8 border-t border-gold/25 pt-8 md:flex-row md:items-center md:justify-between">
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center border border-gold font-display text-xl font-bold text-gold">
                {t.closingCta.contactName.charAt(0)}
              </div>
              <div>
                <p className="font-display text-lg font-semibold text-primary">
                  {t.closingCta.contactName}
                </p>
                <p className="text-xs uppercase tracking-widest text-gold">
                  {t.closingCta.contactRole}
                </p>
              </div>
            </div>

            <div className="flex flex-col items-start gap-3">
              <span className="text-xs uppercase tracking-widest text-muted">
                {t.closingCta.meetingCallout}
              </span>
              <WhatsAppButton
                href={whatsappLinks[language]}
                label={t.closingCta.button}
                className="w-full md:w-auto"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}