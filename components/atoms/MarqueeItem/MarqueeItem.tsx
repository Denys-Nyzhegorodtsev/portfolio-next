// Types
import type { MarqueeItemProps } from './MarqueeItem.types';

// Styles
import styles from './MarqueeItem.module.scss';

export function MarqueeItem({ label, hidden }: MarqueeItemProps) {
  return (
    <span className={styles.item} aria-hidden={hidden || undefined}>
      {label}
    </span>
  );
}
