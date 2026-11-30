// Components
import { ExtBadge } from '@/components/atoms/ExtBadge/ExtBadge';

// Types
import type { ComponentProps } from 'react';

// Styles
import styles from './FileTab.module.scss';

type Props = { name: string; selected?: boolean } & ComponentProps<'button'>;

export function FileTab({ name, selected = false, ...rest }: Props) {
  return (
    <button type="button" role="tab" className={styles.file} aria-selected={selected} {...rest}>
      <ExtBadge ext={name.split('.').pop()!} />
      {name}
    </button>
  );
}
