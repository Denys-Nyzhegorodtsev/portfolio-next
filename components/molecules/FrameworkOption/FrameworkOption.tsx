// Libraries
import Link from 'next/link';
import { cx } from '@/lib/cx';

// Components
import { ColorDot } from '@/components/atoms/ColorDot/ColorDot';
import { SoonBadge } from '@/components/atoms/SoonBadge/SoonBadge';

// Types
import type { FrameworkOptionProps } from './FrameworkOption.types';

// Styles
import styles from './FrameworkOption.module.scss';

/** One button of the framework switcher: this build, a link, or "soon". */
export function FrameworkOption({ label, color, active, href, soonLabel, title }: FrameworkOptionProps) {
  const soon = !active && !href;
  const className = cx(styles.opt, active && styles.active, soon && styles.soon);

  if (href) {
    return (
      <Link className={className} href={href} title={title}>
        <ColorDot color={color} size={7} />
        {label}
      </Link>
    );
  }
  return (
    <span
      className={className}
      title={title}
      aria-current={active ? 'page' : undefined}
      aria-disabled={soon || undefined}
    >
      <ColorDot color={color} size={7} />
      {label}
      {soon && <SoonBadge label={soonLabel} />}
    </span>
  );
}
