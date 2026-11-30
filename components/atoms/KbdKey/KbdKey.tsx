import { cx } from '@/lib/cx';
import styles from './KbdKey.module.scss';

export function KbdKey({ label, className }: { label: string; className?: string }) {
  return <kbd className={cx(styles.key, className)}>{label}</kbd>;
}
