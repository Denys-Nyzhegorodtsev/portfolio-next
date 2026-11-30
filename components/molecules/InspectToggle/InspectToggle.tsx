'use client';

import { useEffect } from 'react';
import { AppIcon } from '@/components/atoms/AppIcon/AppIcon';
import { IconButton } from '@/components/atoms/IconButton/IconButton';
import { KbdKey } from '@/components/atoms/KbdKey/KbdKey';
import { useInspect } from '@/hooks/useInspect';
import { inspect } from '@/lib/inspectStore';
import s from './InspectToggle.module.scss';

export function InspectToggle({ label, title }: { label: string; title: string }) {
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
      className={s.inspectBtn}
      data-inspect-toggle=""
      aria-pressed={on}
      title={title}
      onClick={() => inspect.toggle()}
    >
      <AppIcon name="inspect" />
      <span>{label}</span>
      <KbdKey className={s.hideSm} label="I" />
    </IconButton>
  );
}
