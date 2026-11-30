// Types
import type { ArrowButtonProps } from './ArrowButton.types';

// Styles
import styles from './ArrowButton.module.scss';

export function ArrowButton({ direction, label, ...rest }: ArrowButtonProps) {
  return (
    <button type="button" className={styles.arrow} aria-label={label} {...rest}>
      {direction === 'prev' ? '‹' : '›'}
    </button>
  );
}
