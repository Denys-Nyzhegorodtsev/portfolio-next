// Libraries
import { cx } from '@/lib/cx';

// Components
import { SectionEyebrow } from '@/components/atoms/SectionEyebrow/SectionEyebrow';

// Types
import type { SectionHeadProps } from './SectionHead.types';

// Styles
import styles from './SectionHead.module.scss';

export function SectionHead({ eyebrow, title, text, className }: SectionHeadProps) {
  return (
    <div className={cx(styles.head, className)}>
      <SectionEyebrow text={eyebrow} />
      <h2 className={styles.title}>{title}</h2>
      {text && <p className={styles.text}>{text}</p>}
    </div>
  );
}
