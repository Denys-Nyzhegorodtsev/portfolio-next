// Libraries
import { cx } from '@/lib/cx';

// Types
import type { PeriodLabelProps } from './PeriodLabel.types';

// Styles
import styles from './PeriodLabel.module.scss';

/** Years of a job or a project, e.g. "2016 – 2020". */
export function PeriodLabel({ text, faint }: PeriodLabelProps) {
  return <span className={cx(styles.period, faint && styles.faint)}>{text}</span>;
}
