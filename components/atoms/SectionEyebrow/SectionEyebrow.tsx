// Types
import type { SectionEyebrowProps } from './SectionEyebrow.types';

// Styles
import styles from './SectionEyebrow.module.scss';

/** Small "// label" above a section title. */
export function SectionEyebrow({ text }: SectionEyebrowProps) {
  return <div className={styles.eyebrow}>{text}</div>;
}
