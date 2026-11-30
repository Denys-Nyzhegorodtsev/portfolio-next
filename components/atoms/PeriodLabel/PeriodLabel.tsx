import { cx } from '@/lib/cx';
import s from './PeriodLabel.module.scss';

/** Years of a job or a project, e.g. "2016 – 2020". */
export function PeriodLabel({ text, faint }: { text: string; faint?: boolean }) {
  return <span className={cx(s.period, faint && s.faint)}>{text}</span>;
}
