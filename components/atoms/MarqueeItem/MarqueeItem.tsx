import s from './MarqueeItem.module.scss';

export function MarqueeItem({ label, hidden }: { label: string; hidden?: boolean }) {
  return (
    <span className={s.item} aria-hidden={hidden || undefined}>
      {label}
    </span>
  );
}
