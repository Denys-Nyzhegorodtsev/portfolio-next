import s from './SoonBadge.module.scss';

export function SoonBadge({ label }: { label: string }) {
  return <sup className={s.badge}>{label}</sup>;
}
