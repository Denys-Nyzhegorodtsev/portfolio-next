// Types
import type { CheckItemProps } from './CheckItem.types';

// Styles
import styles from './CheckItem.module.scss';

export function CheckItem({ children }: CheckItemProps) {
  return <li className={styles.check}>{children}</li>;
}
