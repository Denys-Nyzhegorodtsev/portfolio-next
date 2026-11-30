// Libraries
import { WINDOW_COLORS } from '@/lib/windowColors';

// Types
import type { ComponentProps } from 'react';
import type { WindowAction } from '@/lib/windowColors';

// Styles
import styles from './WindowButton.module.scss';

const GLYPHS: Record<WindowAction, string> = {
  close: 'M3 3l4 4M7 3 3 7',
  min: 'M2.5 5h5',
  max: 'M5 2.5v5M2.5 5h5',
};

type Props = { action: WindowAction; label: string } & ComponentProps<'button'>;

export function WindowButton({ action, label, ...rest }: Props) {
  return (
    <button
      type="button"
      className={styles.light}
      style={{ background: WINDOW_COLORS[action] }}
      aria-label={label}
      title={label}
      {...rest}
    >
      <svg viewBox="0 0 10 10" aria-hidden="true">
        <path d={GLYPHS[action]} />
      </svg>
    </button>
  );
}
