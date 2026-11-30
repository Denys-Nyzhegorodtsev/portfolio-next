// Types
import type { ComponentProps } from 'react';

// Styles
import styles from './ArrowButton.module.scss';

type Props = { direction: 'prev' | 'next'; label: string } & ComponentProps<'button'>;

export function ArrowButton({ direction, label, ...rest }: Props) {
  return (
    <button type="button" className={styles.arrow} aria-label={label} {...rest}>
      {direction === 'prev' ? '‹' : '›'}
    </button>
  );
}
