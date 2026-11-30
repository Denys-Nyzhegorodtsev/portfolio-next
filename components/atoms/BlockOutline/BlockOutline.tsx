// Libraries
import { cx } from '@/lib/cx';

// Types
import type { BlockOutlineProps } from './BlockOutline.types';

// Styles
import styles from './BlockOutline.module.scss';

/** Outline around a block on the page, with its name on top. */
export function BlockOutline({ box, label, visible }: BlockOutlineProps) {
  const style = box
    ? { left: box.left - 4, top: box.top - 4, width: box.width + 8, height: box.height + 8 }
    : undefined;

  return (
    <div className={cx(styles.hl, visible && box && styles.on)} style={style} aria-hidden="true">
      {label && <div className={styles.hlLabel}>{label}</div>}
    </div>
  );
}
