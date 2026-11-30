// Libraries
import { cx } from '@/lib/cx';

// Components
import { TechChip } from '@/components/atoms/TechChip/TechChip';

// Styles
import styles from './ChipList.module.scss';

export function ChipList({ items, className }: { items: string[]; className?: string }) {
  return (
    <div className={cx(styles.chips, className)}>
      {items.map((item) => (
        <TechChip key={item} label={item} />
      ))}
    </div>
  );
}
