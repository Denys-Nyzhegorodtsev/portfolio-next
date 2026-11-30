// Libraries
import { cx } from '@/lib/cx';

// Styles
import styles from './KbdKey.module.scss';

export function KbdKey({ label, className }: { label: string; className?: string }) {
  return <kbd className={cx(styles.key, className)}>{label}</kbd>;
}
