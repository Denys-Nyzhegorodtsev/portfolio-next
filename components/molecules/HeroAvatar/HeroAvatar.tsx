'use client';

// Libraries
import { useRef } from 'react';
import { cx } from '@/lib/cx';

// Components
import { PhotoPicture } from '@/components/atoms/PhotoPicture/PhotoPicture';
import { PhotoDialog } from '@/components/molecules/PhotoDialog/PhotoDialog';

// Types
import type { PhotoDialogHandle } from '@/components/molecules/PhotoDialog/PhotoDialog';

// Styles
import styles from './HeroAvatar.module.scss';

interface Props {
  alt: string;
  show: string;
  close: string;
  className?: string;
}

/**
 * On narrow screens the big portrait would push the name down, so the hero
 * shows a small round avatar next to the first name instead. Tapping it opens
 * the photo.
 */
export function HeroAvatar({ alt, show, close, className }: Props) {
  const dialog = useRef<PhotoDialogHandle>(null);

  return (
    <span className={cx(styles.avatarWrap, className)} data-inspect="avatar">
      <button type="button" className={styles.avatar} aria-label={show} onClick={() => dialog.current?.open()}>
        <span className={styles.face}>
          <PhotoPicture alt="" lazy />
        </span>
      </button>

      <PhotoDialog ref={dialog} alt={alt} close={close} />
    </span>
  );
}
