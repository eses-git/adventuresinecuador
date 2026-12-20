import { useLanguage } from '../context/LanguageContext';
import { content, whatsappLinks } from '../data/content';
import { WhatsAppIcon } from './icons';

export function FloatingSponsorCTA() {
  const { language } = useLanguage();
  const t = content[language];

  return (
    <a
      href={whatsappLinks[language]}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t.floatingCta.label}
      className="fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-[max(1rem,env(safe-area-inset-right))] z-50 flex h-12 w-12 items-center justify-center border-2 border-gold/60 bg-surface/95 text-gold shadow-lg backdrop-blur-md transition-colors hover:bg-gold hover:text-navy sm:h-auto sm:w-auto sm:gap-3 sm:px-5 sm:py-3"
    >
      <WhatsAppIcon className="h-6 w-6 shrink-0" />
      <span className="hidden text-sm font-semibold uppercase tracking-wider sm:inline">
        {t.floatingCta.label}
      </span>
    </a>
  );
}