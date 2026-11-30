// Styles
import styles from './MarqueeItem.module.scss';

export function MarqueeItem({ label, hidden }: { label: string; hidden?: boolean }) {
  return (
    <span className={styles.item} aria-hidden={hidden || undefined}>
      {label}
    </span>
  );
}
