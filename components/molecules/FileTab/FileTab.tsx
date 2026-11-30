// Components
import { ExtBadge } from '@/components/atoms/ExtBadge/ExtBadge';

// Types
import type { FileTabProps } from './FileTab.types';

// Styles
import styles from './FileTab.module.scss';

export function FileTab({ name, selected = false, ...rest }: FileTabProps) {
  return (
    <button type="button" role="tab" className={styles.file} aria-selected={selected} {...rest}>
      <ExtBadge ext={name.split('.').pop()!} />
      {name}
    </button>
  );
}
