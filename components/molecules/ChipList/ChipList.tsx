// Libraries
import { cx } from '@/lib/cx';

// Components
import { TechChip } from '@/components/atoms/TechChip/TechChip';

// Types
import type { ChipListProps } from './ChipList.types';

// Styles
import styles from './ChipList.module.scss';

export function ChipList({ items, className }: ChipListProps) {
  return (
    <div className={cx(styles.chips, className)}>
      {items.map((item) => (
        <TechChip key={item} label={item} />
      ))}
    </div>
  );
}
