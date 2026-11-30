import { PeriodLabel } from '@/components/atoms/PeriodLabel/PeriodLabel';
import s from './EarlierJob.module.scss';

export function EarlierJob({ when, name, text }: { when: string; name: string; text: string }) {
  return (
    <div className={s.job}>
      <PeriodLabel text={when} faint />
      <b className={s.name}>{name}</b>
      <span className={s.text}>{text}</span>
    </div>
  );
}
