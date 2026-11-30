// Libraries
import { cx } from '@/lib/cx';

// Styles
import styles from './HintToast.module.scss';

export function HintToast({ text, visible }: { text: string; visible?: boolean }) {
  return <div className={cx(styles.hint, visible && styles.on)}>{text}</div>;
}
