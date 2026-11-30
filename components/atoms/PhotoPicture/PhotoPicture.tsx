interface Props {
  alt: string;
  /** `sizes` of the image; without it only the small file is used */
  sizes?: string;
  lazy?: boolean;
  className?: string;
}

/** The owner's photo, 4:5. AVIF with a WebP fallback, two widths each. */
export function PhotoPicture({ alt, sizes, lazy, className }: Props) {
  const srcSet = (ext: 'avif' | 'webp') =>
    sizes ? `/images/me/me-360.${ext} 360w, /images/me/me-720.${ext} 720w` : `/images/me/me-360.${ext}`;

  return (
    <picture className={className}>
      <source type="image/avif" srcSet={srcSet('avif')} sizes={sizes} />
      <img
        // before src, or Safari may start loading the wrong file
        loading={lazy ? 'lazy' : undefined}
        src={`/images/me/me-${sizes ? 720 : 360}.webp`}
        srcSet={srcSet('webp')}
        sizes={sizes}
        alt={alt}
        width={sizes ? 720 : 360}
        height={sizes ? 900 : 450}
        decoding="async"
      />
    </picture>
  );
}
