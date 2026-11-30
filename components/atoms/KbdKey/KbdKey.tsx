// Libraries
import { cx } from '@/lib/cx';

// Types
import type { KbdKeyProps } from './KbdKey.types';

// Styles
import styles from './KbdKey.module.scss';

export function KbdKey({ label, className }: KbdKeyProps) {
  return <kbd className={cx(styles.key, className)}>{label}</kbd>;
}
