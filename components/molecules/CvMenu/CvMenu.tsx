'use client';

// Libraries
import { useEffect, useId, useRef, useState } from 'react';
import { cx } from '@/lib/cx';

// Components
import { AppIcon } from '@/components/atoms/AppIcon/AppIcon';
import { MagneticButton } from '@/components/atoms/MagneticButton/MagneticButton';

// Types
import type { KeyboardEvent } from 'react';

// Styles
import styles from './CvMenu.module.scss';

interface Props {
  label: string;
  files: readonly { label: string; href: string; download: string }[];
}

/** One "Download CV" button that opens a short list of the CVs to pick from. */
export function CvMenu({ label, files }: Props) {
  const [isOpen, setOpen] = useState(false);
  const listId = useId();
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);

  // a click or a focus anywhere outside closes the list
  useEffect(() => {
    if (!isOpen) return;
    const onOutside = (e: Event) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('pointerdown', onOutside);
    document.addEventListener('focusin', onOutside);
    return () => {
      document.removeEventListener('pointerdown', onOutside);
      document.removeEventListener('focusin', onOutside);
    };
  }, [isOpen]);

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key !== 'Escape' || !isOpen) return;
    setOpen(false);
    trigger.current?.focus();
  };

  return (
    <div ref={root} className={styles.cvMenu} data-inspect="cvMenu" onKeyDown={onKeyDown}>
      <MagneticButton ref={trigger} aria-expanded={isOpen} aria-controls={listId} onClick={() => setOpen(!isOpen)}>
        <AppIcon name="download" />
        {label}
        <AppIcon name="chevronDown" size={16} className={cx(styles.chevron, isOpen && styles.open)} />
      </MagneticButton>

      <ul id={listId} className={cx(styles.list, isOpen && styles.open)}>
        {files.map((f) => (
          <li key={f.href}>
            <a className={styles.item} href={f.href} download={f.download} onClick={() => setOpen(false)}>
              <AppIcon name="fileDownload" />
              <span className={styles.name}>{f.label}</span>
              <span className={styles.ext}>PDF</span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
