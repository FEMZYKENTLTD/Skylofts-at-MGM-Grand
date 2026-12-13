import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { Picture } from '../components/Picture';
import { Lightbox } from '../components/Lightbox';
import { PageHero } from '../components/PageHero';
import { NextPage } from '../components/NextPage';
import { COLLECTIONS, PHOTOS, type CollectionId } from '../content/gallery';

export default function Gallery() {
  const [collection, setCollection] = useState<CollectionId>('all');
  const [lightbox, setLightbox] = useState<number | null>(null);

  const visible = useMemo(
    () => (collection === 'all' ? PHOTOS : PHOTOS.filter((photo) => photo.collection === collection)),
    [collection],
  );

  const images = visible.map((photo) => ({ image: photo.image, caption: photo.caption }));

  return (
    <>
      <PageHero
        eyebrow="Gallery"
        image="loft-atrium-wide"
        title={
          <>
            The lofts, in{' '}
            <span className="block italic text-champagne-200">their own light.</span>
          </>
        }
        lede="Interiors of the two-storey residences, the baths, the MGM Grand tower and the Strip it rises above. Select any frame to view it full-size."
      />

      <section className="bg-linen-50 pb-20 lg:pb-28">
        <div className="shell">
          <div className="sticky top-[74px] z-20 border-y border-linen-200 bg-linen-50/92 py-3 backdrop-blur-lg lg:top-[86px]">
            <div className="no-scrollbar flex gap-2 overflow-x-auto" role="group" aria-label="Filter photographs">
              {COLLECTIONS.map((item) => {
                const count = item.id === 'all' ? PHOTOS.length : PHOTOS.filter((p) => p.collection === item.id).length;
                const active = collection === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => {
                      setCollection(item.id);
                      setLightbox(null);
                    }}
                    className={`relative shrink-0 rounded-full border px-4 py-2 text-[0.68rem] font-semibold uppercase tracking-[0.12em] transition-colors ${
                      active
                        ? 'border-ink-950 bg-ink-950 text-linen-50'
                        : 'border-linen-300 text-ink-500 hover:border-ink-400 hover:text-ink-900'
                    }`}
                  >
                    {item.label}
                    <span className={`ml-1.5 ${active ? 'text-linen-50/50' : 'text-ink-300'}`} aria-hidden="true">
                      {count}
                    </span>
                    <span className="sr-only">{count} photographs</span>
                  </button>
                );
              })}
            </div>
          </div>

          <p className="sr-only" role="status" aria-live="polite">
            Showing {visible.length} of {PHOTOS.length} photographs.
          </p>

          <motion.div layout className="mt-8 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            <AnimatePresence initial={false} mode="popLayout">
              {visible.map((photo, index) => {
                const spanClass =
                  photo.span === 'wide'
                    ? 'col-span-2 aspect-[16/10]'
                    : photo.span === 'tall'
                      ? 'col-span-1 aspect-[3/4]'
                      : 'col-span-1 aspect-square';

                return (
                  <motion.button
                    key={photo.id}
                    layout
                    type="button"
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    onClick={() => setLightbox(index)}
                    className={`media-zoom group relative block overflow-hidden rounded-sm bg-linen-200 ${spanClass}`}
                  >
                    <Picture
                      image={photo.image}
                      sizes="(min-width: 1024px) 25vw, 50vw"
                      className="h-full w-full"
                      imgClassName="h-full w-full object-cover"
                    />
                    <span
                      className="absolute inset-0 bg-gradient-to-t from-ink-950/75 via-ink-950/0 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                      aria-hidden="true"
                    />
                    <span className="absolute inset-x-0 bottom-0 translate-y-2 p-4 text-left text-[0.72rem] leading-snug text-linen-50 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                      {photo.caption}
                    </span>
                    <span className="sr-only">Enlarge photograph</span>
                  </motion.button>
                );
              })}
            </AnimatePresence>
          </motion.div>

          <p className="mt-10 max-w-2xl text-[0.72rem] leading-relaxed text-ink-400">
            Photography is of the SKYLOFTS at MGM Grand property and the MGM Grand resort. Full sourcing and ownership is
            set out on the{' '}
            <Link to="/credits" className="underline underline-offset-2 hover:text-ink-700">
              sources page
            </Link>
            .
          </p>
        </div>
      </section>

      <Lightbox images={images} index={lightbox} onClose={() => setLightbox(null)} onIndexChange={setLightbox} />

      <NextPage
        to="/arrival"
        eyebrow="Arrival"
        title="3799 South Las Vegas Boulevard."
        body="Directions, check-in times and the property’s published telephone and email contacts."
        image="loft-stair-tall"
      />
    </>
  );
}
