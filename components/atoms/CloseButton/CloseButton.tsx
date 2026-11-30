// Libraries
import { cx } from '@/lib/cx';

// Components
import { AppIcon } from '@/components/atoms/AppIcon/AppIcon';

// Types
import type { CloseButtonProps } from './CloseButton.types';

// Styles
import styles from './CloseButton.module.scss';

export function CloseButton({ label, className, ...rest }: CloseButtonProps) {
  return (
    <button type="button" className={cx(styles.round, className)} aria-label={label} {...rest}>
      <AppIcon name="close" />
    </button>
  );
}
