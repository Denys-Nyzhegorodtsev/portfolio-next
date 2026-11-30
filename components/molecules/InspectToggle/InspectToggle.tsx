'use client';

// Libraries
import { useEffect } from 'react';
import { inspect } from '@/lib/inspectStore';

// Hooks
import { useInspect } from '@/hooks/useInspect';

// Components
import { AppIcon } from '@/components/atoms/AppIcon/AppIcon';
import { IconButton } from '@/components/atoms/IconButton/IconButton';
import { KbdKey } from '@/components/atoms/KbdKey/KbdKey';

// Types
import type { InspectToggleProps } from './InspectToggle.types';

// Styles
import styles from './InspectToggle.module.scss';

export function InspectToggle({ label, title }: InspectToggleProps) {
  const { on } = useInspect();

  // "I" toggles Inspect mode, Esc leaves it
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.target as Element).closest?.('input, textarea, [contenteditable]')) return;
      if (e.key === 'Escape' && inspect.get().on) inspect.toggle(false);
      else if (e.key.toLowerCase() === 'i' && !e.metaKey && !e.ctrlKey && !e.altKey) inspect.toggle();
    };
    addEventListener('keydown', onKey);
    return () => removeEventListener('keydown', onKey);
  }, []);

  return (
    <IconButton
      className={styles.inspectBtn}
      data-inspect-toggle=""
      aria-pressed={on}
      title={title}
      onClick={() => inspect.toggle()}
    >
      <AppIcon name="inspect" />
      <span>{label}</span>
      <KbdKey className={styles.hideSm} label="I" />
    </IconButton>
  );
}
