// Types
import type { CodeTagProps } from './CodeTag.types';

// Styles
import styles from './CodeTag.module.scss';

export function CodeTag({ label }: CodeTagProps) {
  return <code className={styles.tag}>{label}</code>;
}
