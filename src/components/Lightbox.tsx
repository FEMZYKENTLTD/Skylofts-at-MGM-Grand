import { useCallback, useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { Picture } from './Picture';
import type { ImageKey } from '../lib/images';

export type LightboxImage = { image: ImageKey; caption?: string };

/**
 * A keyboard-accessible photograph viewer.
 *
 * Focus behaviour: focus moves to the close button on open, Tab and
 * Shift+Tab cycle among the three controls inside the dialog, and focus
 * returns to whatever opened the viewer on close. Horizontal swipe steps
 * through the set on touch devices.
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

  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const restoreRef = useRef<HTMLElement | null>(null);
  const touchX = useRef<number | null>(null);

  const step = useCallback(
    (direction: 1 | -1) => {
      if (index === null) return;
      onIndexChange((index + direction + images.length) % images.length);
    },
    [index, images.length, onIndexChange],
  );

  useEffect(() => {
    if (!isOpen) return;

    /* Remember what had focus so it can be handed back on close. */
    restoreRef.current = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();

    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key === 'ArrowRight') {
        event.preventDefault();
        step(1);
        return;
      }
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        step(-1);
        return;
      }
      if (event.key !== 'Tab') return;

      /* Keep focus inside the dialog by cycling the three controls. */
      const focusables = [...(dialogRef.current?.querySelectorAll<HTMLElement>('button') ?? [])];
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (!first || !last) return;
      const active = document.activeElement as HTMLElement | null;

      if (event.shiftKey && (active === first || !dialogRef.current?.contains(active ?? null))) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && active === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', onKey);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = previousOverflow;
      restoreRef.current?.focus?.();
    };
  }, [isOpen, onClose, step]);

  const onTouchStart = (event: React.TouchEvent) => {
    touchX.current = event.touches[0]?.clientX ?? null;
  };
  const onTouchEnd = (event: React.TouchEvent) => {
    if (touchX.current === null) return;
    const delta = (event.changedTouches[0]?.clientX ?? touchX.current) - touchX.current;
    touchX.current = null;
    if (Math.abs(delta) > 56) step(delta > 0 ? -1 : 1);
  };

  return (
    <AnimatePresence>
      {isOpen && current && (
        <motion.div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-label={`Photograph viewer — ${current.caption ?? 'photograph'} (${index + 1} of ${images.length})`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.28 }}
          className="fixed inset-0 z-[80] flex flex-col bg-ink-950/97 backdrop-blur-sm"
          onClick={onClose}
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
        >
          <div className="flex items-center justify-between px-5 py-5 sm:px-8">
            <span className="text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-linen-100/50" aria-hidden="true">
              {index + 1} / {images.length}
            </span>
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              className="grid h-11 w-11 place-items-center rounded-full border border-linen-50/20 text-linen-50 transition-colors hover:bg-linen-50/10"
            >
              <X className="h-4 w-4" strokeWidth={1.6} />
              <span className="sr-only">Close viewer</span>
            </button>
          </div>

          <div
            className="relative flex flex-1 items-center justify-center px-3 pb-3 sm:px-16"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => step(-1)}
              className="absolute left-1 z-10 grid h-11 w-11 place-items-center rounded-full border border-linen-50/20 text-linen-50 transition-colors hover:bg-linen-50/10 sm:left-5"
            >
              <ChevronLeft className="h-5 w-5" strokeWidth={1.5} />
              <span className="sr-only">Previous photograph</span>
            </button>

            <motion.div
              key={current.image}
              initial={{ opacity: 0, scale: 0.985 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="max-h-[76vh] w-full max-w-6xl"
            >
              <Picture
                image={current.image}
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
            <p className="text-[0.8rem] text-linen-100/60">{current.caption}</p>
            <p className="mt-1.5 text-[0.55rem] font-semibold uppercase tracking-[0.18em] text-linen-100/25">
              Swipe or use arrow keys
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
