import { useCallback, useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { Picture } from './Picture';

export type LightboxImage = { src: string; alt: string; caption?: string };

/**
 * A keyboard-accessible lightbox with focus containment and arrow-key
 * navigation. Only rendered when there is something to show.
 */
export function Lightbox({
  images,
  index,
  onClose,
  onIndexChange,
}: {
  images: LightboxImage[];
  index: number | null;
  onClose: () => void;
  onIndexChange: (next: number) => void;
}) {
  const isOpen = index !== null;
  const current = index !== null ? images[index] : undefined;

  const step = useCallback(
    (direction: 1 | -1) => {
      if (index === null) return;
      onIndexChange((index + direction + images.length) % images.length);
    },
    [index, images.length, onIndexChange],
  );

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowRight') step(1);
      if (event.key === 'ArrowLeft') step(-1);
      if (event.key === 'Tab') event.preventDefault();
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose, step]);

  return (
    <AnimatePresence>
      {isOpen && current && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Photograph viewer"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.28 }}
          className="fixed inset-0 z-[80] flex flex-col bg-ink-950/97 backdrop-blur-sm"
          onClick={onClose}
        >
          <div className="flex items-center justify-between px-5 py-5 sm:px-8">
            <span className="text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-linen-100/50">
              {index + 1} / {images.length}
            </span>
            <button
              type="button"
              onClick={onClose}
              className="grid h-11 w-11 place-items-center rounded-full border border-linen-50/20 text-linen-50 transition-colors hover:bg-linen-50/10"
            >
              <X className="h-4 w-4" strokeWidth={1.6} />
              <span className="sr-only">Close viewer</span>
            </button>
          </div>

          <div className="relative flex flex-1 items-center justify-center px-3 pb-3 sm:px-16" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              onClick={() => step(-1)}
              className="absolute left-1 z-10 grid h-11 w-11 place-items-center rounded-full border border-linen-50/20 text-linen-50 transition-colors hover:bg-linen-50/10 sm:left-5"
            >
              <ChevronLeft className="h-5 w-5" strokeWidth={1.5} />
              <span className="sr-only">Previous photograph</span>
            </button>

            <motion.div
              key={current.src}
              initial={{ opacity: 0, scale: 0.985 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="max-h-[76vh] w-full max-w-6xl"
            >
              <Picture
                src={current.src}
                alt={current.alt}
                width={1600}
                height={1067}
                sizes="90vw"
                className="mx-auto flex max-h-[76vh] items-center justify-center"
                imgClassName="max-h-[76vh] w-auto max-w-full object-contain"
                priority
              />
            </motion.div>

            <button
              type="button"
              onClick={() => step(1)}
              className="absolute right-1 z-10 grid h-11 w-11 place-items-center rounded-full border border-linen-50/20 text-linen-50 transition-colors hover:bg-linen-50/10 sm:right-5"
            >
              <ChevronRight className="h-5 w-5" strokeWidth={1.5} />
              <span className="sr-only">Next photograph</span>
            </button>
          </div>

          <div className="px-5 pb-7 text-center sm:px-8">
            <p className="text-[0.8rem] text-linen-100/60">{current.caption ?? current.alt}</p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
