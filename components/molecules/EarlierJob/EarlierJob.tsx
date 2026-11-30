// Components
import { PeriodLabel } from '@/components/atoms/PeriodLabel/PeriodLabel';

// Styles
import styles from './EarlierJob.module.scss';

export function EarlierJob({ when, name, text }: { when: string; name: string; text: string }) {
  return (
    <div className={styles.job}>
      <PeriodLabel text={when} faint />
      <b className={styles.name}>{name}</b>
      <span className={styles.text}>{text}</span>
    </div>
  );
}
