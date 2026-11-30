import s from './TechChip.module.scss';

export function TechChip({ label }: { label: string }) {
  return <span className={s.chip}>{label}</span>;
}
