// Libraries
import { cx } from '@/lib/cx';

// Components
import { SectionEyebrow } from '@/components/atoms/SectionEyebrow/SectionEyebrow';

// Styles
import styles from './SectionHead.module.scss';

interface Props {
  eyebrow: string;
  title: string;
  text?: string;
  className?: string;
}

export function SectionHead({ eyebrow, title, text, className }: Props) {
  return (
    <div className={cx(styles.head, className)}>
      <SectionEyebrow text={eyebrow} />
      <h2 className={styles.title}>{title}</h2>
      {text && <p className={styles.text}>{text}</p>}
    </div>
  );
}
