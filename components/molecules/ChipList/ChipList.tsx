import { TechChip } from '@/components/atoms/TechChip/TechChip';
import { cx } from '@/lib/cx';
import s from './ChipList.module.scss';

export function ChipList({ items, className }: { items: string[]; className?: string }) {
  return (
    <div className={cx(s.chips, className)}>
      {items.map((item) => (
        <TechChip key={item} label={item} />
      ))}
    </div>
  );
}
