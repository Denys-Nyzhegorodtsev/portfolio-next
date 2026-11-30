// Types
import type { ReactNode } from 'react';

// Styles
import styles from './CheckItem.module.scss';

export function CheckItem({ children }: { children: ReactNode }) {
  return <li className={styles.check}>{children}</li>;
}
