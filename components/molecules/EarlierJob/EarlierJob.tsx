// Components
import { PeriodLabel } from '@/components/atoms/PeriodLabel/PeriodLabel';

// Types
import type { EarlierJobProps } from './EarlierJob.types';

// Styles
import styles from './EarlierJob.module.scss';

export function EarlierJob({ when, name, text }: EarlierJobProps) {
  return (
    <div className={styles.job}>
      <PeriodLabel text={when} faint />
      <b className={styles.name}>{name}</b>
      <span className={styles.text}>{text}</span>
    </div>
  );
}
