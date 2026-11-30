'use client';

import { useRef } from 'react';
import { PhotoPicture } from '@/components/atoms/PhotoPicture/PhotoPicture';
import { PhotoDialog, type PhotoDialogHandle } from '@/components/molecules/PhotoDialog/PhotoDialog';
import s from './HeroAvatar.module.scss';

/**
 * On narrow screens the big portrait would push the name down, so the hero
 * shows a small round avatar next to the first name instead. Tapping it opens
 * the photo.
 */
export function HeroAvatar({ alt, show, close }: { alt: string; show: string; close: string }) {
  const dialog = useRef<PhotoDialogHandle>(null);

  return (
    <span className={s.avatarWrap} data-inspect="avatar">
      <button type="button" className={s.avatar} aria-label={show} onClick={() => dialog.current?.open()}>
        <span className={s.face}>
          <PhotoPicture alt="" lazy />
        </span>
      </button>

      <PhotoDialog ref={dialog} alt={alt} close={close} />
    </span>
  );
}
