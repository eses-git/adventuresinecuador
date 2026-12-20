import { useEffect, useRef, useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { soundtrackCopy } from '../data/content';
import { CloseIcon, PlayIcon } from './icons';

const ARTWORK_PRIMARY = '/media/el-peso-de-la-cima-poster.jpg';
const ARTWORK_FALLBACK = '/images/cima-poster.jpg';
const VIDEO_SRC = '/media/cima-theme.mp4';
const VIDEO_POSTER = '/media/el-peso-de-la-cima-poster.jpg';

export function SoundtrackPreview() {
  const { language } = useLanguage();
  const copy = soundtrackCopy[language];
  const [open, setOpen] = useState(false);
  const [artworkSrc, setArtworkSrc] = useState(ARTWORK_PRIMARY);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const closeModal = () => {
    const video = videoRef.current;
    if (video) {
      video.pause();
      video.currentTime = 0;
    }
    setOpen(false);
  };

  const handleArtworkError = () => {
    setArtworkSrc((current) => (current === ARTWORK_PRIMARY ? ARTWORK_FALLBACK : current));
  };

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeModal();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  useEffect(() => {
    return () => {
      videoRef.current?.pause();
    };
  }, []);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label={copy.openLabel}
        aria-haspopup="dialog"
        className="group fixed bottom-[max(1rem,env(safe-area-inset-bottom))] left-[max(1rem,env(safe-area-inset-left))] z-40 flex items-center gap-3 border border-[#C8A860]/40 bg-[#0A1628]/95 p-2 pr-3 text-left backdrop-blur-md transition-colors hover:border-[#C8A860]"
      >
        <span className="relative block h-14 w-14 shrink-0 overflow-hidden border border-[#C8A860]/40 sm:h-16 sm:w-16">
          <img
            src={artworkSrc}
            alt=""
            aria-hidden="true"
            onError={handleArtworkError}
            className="h-full w-full object-cover object-center"
          />
          <span className="absolute bottom-0 right-0 flex h-5 w-5 items-center justify-center bg-gold text-navy">
            <PlayIcon className="h-3 w-3" />
          </span>
        </span>

        <span className="flex min-w-0 flex-col whitespace-nowrap">
          <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-gold">
            {copy.eyebrow}
          </span>
          <span className="font-display text-sm font-semibold leading-tight text-primary">
            {copy.title}
          </span>
          <span className="text-[11px] leading-tight text-muted">{copy.cue}</span>
        </span>
      </button>

      {open && (
        <div
          className="fixed inset-0 z-[110] overflow-y-auto bg-[#0A1628]/95"
          role="dialog"
          aria-modal="true"
          aria-label={copy.modalTitle}
          onClick={closeModal}
        >
          <div className="flex min-h-full items-center justify-center p-4 sm:p-8">
            <div
              className="w-full max-w-3xl border border-[#C8A860]/30 bg-[#11223A] p-3 sm:p-4"
              onClick={(event) => event.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0">
                  <h3 className="font-display text-lg font-bold uppercase tracking-[0.15em] text-primary sm:text-xl">
                    {copy.modalTitle}
                  </h3>
                  <p className="mt-1 text-xs uppercase tracking-[0.2em] text-gold">
                    {copy.modalSubtitle}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={closeModal}
                  aria-label={copy.closeLabel}
                  className="flex h-11 w-11 shrink-0 items-center justify-center border border-gold/40 bg-[#0A1628] text-gold transition-colors hover:bg-gold hover:text-navy"
                >
                  <CloseIcon className="h-6 w-6" />
                </button>
              </div>

              <video
                ref={videoRef}
                src={VIDEO_SRC}
                poster={VIDEO_POSTER}
                controls
                playsInline
                preload="metadata"
                className="mt-3 aspect-video w-full rounded-none bg-[#0A1628]"
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}