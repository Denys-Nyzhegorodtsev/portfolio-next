'use client';

import { AppIcon } from '@/components/atoms/AppIcon/AppIcon';
import { MagneticButton } from '@/components/atoms/MagneticButton/MagneticButton';
import { inspect } from '@/lib/inspectStore';

/** Opens Inspect mode on the block with this `data-inspect` key. */
export function SourceButton({ block, label }: { block: string; label: string }) {
  return (
    <MagneticButton data-inspect-toggle="" onClick={() => inspect.open(block)}>
      <AppIcon name="code" />
      {label}
    </MagneticButton>
  );
}
