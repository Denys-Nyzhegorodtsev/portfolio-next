// Types
import type { CodeTabProps } from './CodeTab.types';

// Styles
import styles from './CodeTab.module.scss';

export function CodeTab({ label, selected = false, ...rest }: CodeTabProps) {
  return (
    <button className={styles.tab} role="tab" type="button" aria-selected={selected} {...rest}>
      {label}
    </button>
  );
}
