import { useEffect, useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { keyArtCopy } from '../data/content';
import { CloseIcon } from './icons';

const PRIMARY_POSTER = '/images/cima-poster-en.jpg';
const FALLBACK_POSTER = '/images/cima-poster.jpg';

export function KeyArtPreview() {
  const { language } = useLanguage();
  const copy = keyArtCopy[language];
  const [open, setOpen] = useState(false);
  const [posterSrc, setPosterSrc] = useState(PRIMARY_POSTER);

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  const handleImageError = () => {
    setPosterSrc((current) => (current === PRIMARY_POSTER ? FALLBACK_POSTER : current));
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label={copy.openLabel}
        className="group block w-full max-w-[140px] text-left transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-gold sm:max-w-[160px]"
      >
        <span className="flex aspect-[9/16] w-full items-center justify-center overflow-hidden border border-[#C8A860]/30 bg-[#11223A] p-1 transition-colors group-hover:border-[#C8A860]/60">
          <img
            src={posterSrc}
            alt={copy.alt}
            onError={handleImageError}
            className="h-full w-full object-contain transition-opacity duration-300 group-hover:opacity-90"
          />
        </span>
        <span className="mt-3 block text-xs uppercase tracking-widest text-muted transition-colors group-hover:text-gold">
          {copy.caption}
        </span>
      </button>

      {open && (
        <div
          className="fixed inset-0 z-[100] overflow-y-auto bg-navy/95"
          role="dialog"
          aria-modal="true"
          aria-label={copy.modalLabel}
          onClick={() => setOpen(false)}
        >
          <div className="flex min-h-full items-center justify-center p-4 sm:p-8">
            <div
              className="w-full max-w-md sm:max-w-lg"
              onClick={(event) => event.stopPropagation()}
            >
              <div className="flex items-center justify-between gap-4">
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
                  {copy.modalLabel}
                </span>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label={copy.closeLabel}
                  className="flex h-11 w-11 shrink-0 items-center justify-center border border-gold/40 bg-surface text-gold transition-colors hover:bg-gold hover:text-navy"
                >
                  <CloseIcon className="h-6 w-6" />
                </button>
              </div>

              <div className="mt-4 border border-[#C8A860]/30 bg-[#11223A] p-2">
                <img
                  src={posterSrc}
                  alt={copy.alt}
                  onError={handleImageError}
                  className="mx-auto max-h-[70vh] w-auto max-w-full object-contain"
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}