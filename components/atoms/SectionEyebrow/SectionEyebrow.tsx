// Styles
import styles from './SectionEyebrow.module.scss';

/** Small "// label" above a section title. */
export function SectionEyebrow({ text }: { text: string }) {
  return <div className={styles.eyebrow}>{text}</div>;
}
