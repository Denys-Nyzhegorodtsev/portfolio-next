// Libraries
import { cx } from '@/lib/cx';

// Types
import type { HintToastProps } from './HintToast.types';

// Styles
import styles from './HintToast.module.scss';

export function HintToast({ text, visible }: HintToastProps) {
  return <div className={cx(styles.hint, visible && styles.on)}>{text}</div>;
}
