// Styles
import styles from './CodeTag.module.scss';

export function CodeTag({ label }: { label: string }) {
  return <code className={styles.tag}>{label}</code>;
}
