// Types
import type { TechChipProps } from './TechChip.types';

// Styles
import styles from './TechChip.module.scss';

export function TechChip({ label }: TechChipProps) {
  return <span className={styles.chip}>{label}</span>;
}
