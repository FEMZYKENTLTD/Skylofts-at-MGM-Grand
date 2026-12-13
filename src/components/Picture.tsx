import { IMAGES, largestOf, srcSetFor, type ImageKey } from '../lib/images';

type PictureProps = {
  /** A key from the generated manifest (src/lib/images.ts). */
  image: ImageKey;
  /**
   * Overrides the manifest's default alt text. Pass an empty string only for
   * purely decorative art direction, never for content-bearing photography.
   */
  alt?: string;
  /** Responsive `sizes` hint. Defaults to full-bleed. */
  sizes?: string;
  /** Above-the-fold images: eager + high fetch priority. */
  priority?: boolean;
  className?: string;
  imgClassName?: string;
  /** CSS object-position, e.g. "center 58%" or "left top". */
  position?: string;
};

/**
 * Responsive, format-negotiated image.
 *
 * Emits AVIF → WebP → JPEG in that order and uses the manifest's true intrinsic
 * dimensions, so the browser can reserve the correct box before decode. Every
 * derivative is encoded at or below the source frame's native resolution.
 */
export function Picture({
  image,
  alt,
  sizes = '100vw',
  priority = false,
  className,
  imgClassName,
  position = 'center',
}: PictureProps) {
  const entry = IMAGES[image];
  const widest = largestOf(image);
  const resolvedAlt = alt ?? entry.alt;

  return (
    <picture className={className}>
      <source type="image/avif" srcSet={srcSetFor(image, 'avif')} sizes={sizes} />
      <source type="image/webp" srcSet={srcSetFor(image, 'webp')} sizes={sizes} />
      <img
        src={`/images/${image}-${widest.w}.jpg`}
        alt={resolvedAlt}
        width={widest.w}
        height={widest.h}
        sizes={sizes}
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        fetchPriority={priority ? 'high' : 'auto'}
        draggable={false}
        className={imgClassName}
        style={{ objectPosition: position }}
      />
    </picture>
  );
}
