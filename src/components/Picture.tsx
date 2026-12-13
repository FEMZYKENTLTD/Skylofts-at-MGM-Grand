type PictureProps = {
  /** Path without an extension, e.g. "/images/loft-living-1600" */
  src: string;
  alt: string;
  width: number;
  height: number;
  className?: string;
  imgClassName?: string;
  sizes?: string;
  priority?: boolean;
  position?: string;
};

/**
 * WebP with a JPEG fallback. Both derivatives are generated at build time by
 * scripts/generate-static.mjs from the same master frame.
 */
export function Picture({
  src,
  alt,
  width,
  height,
  className,
  imgClassName,
  sizes = '100vw',
  priority = false,
  position = 'center',
}: PictureProps) {
  return (
    <picture className={className}>
      <source srcSet={`${src}.webp`} type="image/webp" sizes={sizes} />
      <img
        src={`${src}.jpg`}
        alt={alt}
        width={width}
        height={height}
        sizes={sizes}
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        fetchPriority={priority ? 'high' : 'auto'}
        className={imgClassName}
        style={{ objectPosition: position }}
      />
    </picture>
  );
}
