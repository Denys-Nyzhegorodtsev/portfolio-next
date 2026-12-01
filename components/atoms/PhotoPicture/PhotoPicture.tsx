// Types
import type { PhotoPictureProps } from './PhotoPicture.types';

/**
 * The owner's photo in AVIF with a WebP fallback: 4:5 in two widths, or a small
 * square for the avatar when there is no `sizes`.
 */
export function PhotoPicture({ alt, sizes, lazy, className }: PhotoPictureProps) {
  const srcSet = (ext: 'avif' | 'webp') => {
    const small = `/images/me/me-small.${ext}`;
    return sizes ? `${small} 124w, /images/me/me-360.${ext} 360w, /images/me/me-720.${ext} 720w` : small;
  };

  return (
    <picture className={className}>
      <source type="image/avif" srcSet={srcSet('avif')} sizes={sizes} />
      <img
        // before src, or Safari may start loading the wrong file
        loading={lazy ? 'lazy' : undefined}
        src={sizes ? '/images/me/me-720.webp' : '/images/me/me-small.png'}
        srcSet={srcSet('webp')}
        sizes={sizes}
        alt={alt}
        width={sizes ? 720 : 124}
        height={sizes ? 900 : 124}
        decoding="async"
      />
    </picture>
  );
}
