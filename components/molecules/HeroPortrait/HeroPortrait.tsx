// Components
import { ColorDot } from '@/components/atoms/ColorDot/ColorDot';
import { PhotoPicture } from '@/components/atoms/PhotoPicture/PhotoPicture';

// Types
import type { HeroPortraitProps } from './HeroPortrait.types';

// Styles
import styles from './HeroPortrait.module.scss';

/** ~330 px next to the name. Hidden on narrow screens, where "1px" makes it pick
 * the small file the avatar uses anyway, so nothing extra is downloaded. */
const SIZES = '(max-width: 1080px) 1px, 330px';

/**
 * The owner's portrait: a 4:5 crop in a gradient frame that matches the name,
 * with a soft glow behind it.
 */
export function HeroPortrait({ alt }: HeroPortraitProps) {
  return (
    <figure className={styles.portrait} data-inspect="portrait">
      <div className={styles.frame}>
        <PhotoPicture className={styles.pic} alt={alt} sizes={SIZES} />
      </div>
      <figcaption className={styles.tag} aria-hidden="true">
        <ColorDot color="var(--accent-3)" size={6} pulse="var(--up)" />
        ~/me.avif
      </figcaption>
    </figure>
  );
}
