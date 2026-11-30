'use client';

// Libraries
import { useImperativeHandle, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { cx } from '@/lib/cx';
import { prefersReducedMotion } from '@/lib/motion';

// Hooks
import { useIsClient } from '@/hooks/useIsClient';

// Components
import { CloseButton } from '@/components/atoms/CloseButton/CloseButton';
import { PhotoPicture } from '@/components/atoms/PhotoPicture/PhotoPicture';

// Types
import type { MouseEvent, Ref } from 'react';

// Styles
import styles from './PhotoDialog.module.scss';

export interface PhotoDialogHandle {
  open: () => void;
}

interface Props {
  alt: string;
  close: string;
  ref?: Ref<PhotoDialogHandle>;
}

/** The photo in a native <dialog>: focus trap, Esc and the top layer for free. */
export function PhotoDialog({ alt, close, ref }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [closing, setClosing] = useState(false);
  const isClient = useIsClient();

  useImperativeHandle(ref, () => ({ open: () => dialog.current?.showModal() }), []);

  /** Plays the zoom-out, then closes. */
  const closePhoto = () => {
    if (!dialog.current?.open || closing) return;
    if (prefersReducedMotion()) return dialog.current.close();
    setClosing(true);
    setTimeout(() => dialog.current?.close(), 200);
  };

  // a click on the dialog itself (not on the photo) is a click on the backdrop
  const closeOnBackdrop = (e: MouseEvent) => {
    if (e.target === dialog.current) closePhoto();
  };

  if (!isClient) return null;

  // in <body>, so the photo's caption is not part of the heading the avatar sits in
  return createPortal(
    <dialog ref={dialog} className={styles.photo} aria-label={alt} onClick={closeOnBackdrop} onClose={() => setClosing(false)}>
      <figure className={cx(closing && styles.closing)}>
        <PhotoPicture className={styles.pic} alt={alt} sizes="86vw" lazy />
        <figcaption>{alt}</figcaption>
      </figure>
      <CloseButton className={styles.close} label={close} onClick={closePhoto} />
    </dialog>,
    document.body,
  );
}
