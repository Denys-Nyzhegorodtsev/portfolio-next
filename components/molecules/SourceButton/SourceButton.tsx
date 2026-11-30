'use client';

// Libraries
import { inspect } from '@/lib/inspectStore';

// Components
import { AppIcon } from '@/components/atoms/AppIcon/AppIcon';
import { MagneticButton } from '@/components/atoms/MagneticButton/MagneticButton';

// Types
import type { SourceButtonProps } from './SourceButton.types';

/** Opens Inspect mode on the block with this `data-inspect` key. */
export function SourceButton({ block, label }: SourceButtonProps) {
  return (
    <MagneticButton data-inspect-toggle="" onClick={() => inspect.open(block)}>
      <AppIcon name="code" />
      {label}
    </MagneticButton>
  );
}
