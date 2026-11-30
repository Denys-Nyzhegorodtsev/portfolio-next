// Libraries
import { cx } from '@/lib/cx';

// Components
import { AppIcon } from '@/components/atoms/AppIcon/AppIcon';

// Types
import type { ComponentProps } from 'react';

// Styles
import styles from './CloseButton.module.scss';

export function CloseButton({ label, className, ...rest }: { label: string } & ComponentProps<'button'>) {
  return (
    <button type="button" className={cx(styles.round, className)} aria-label={label} {...rest}>
      <AppIcon name="close" />
    </button>
  );
}
