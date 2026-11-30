// Libraries
import { cx } from '@/lib/cx';

// Components
import { ColorDot } from '@/components/atoms/ColorDot/ColorDot';
import { SoonBadge } from '@/components/atoms/SoonBadge/SoonBadge';

// Styles
import styles from './FrameworkOption.module.scss';

interface Props {
  label: string;
  /** Brand colour of the dot */
  color: string;
  /** This build */
  active?: boolean;
  /** Where the other build lives; without it the button says "soon" */
  href?: string;
  soonLabel: string;
  title?: string;
}

/** One button of the framework switcher: this build, a link, or "soon". */
export function FrameworkOption({ label, color, active, href, soonLabel, title }: Props) {
  const soon = !active && !href;
  const Tag = href ? 'a' : 'span';

  return (
    <Tag
      className={cx(styles.opt, active && styles.active, soon && styles.soon)}
      href={href}
      title={title}
      aria-current={active ? 'page' : undefined}
      aria-disabled={soon || undefined}
    >
      <ColorDot color={color} size={7} />
      {label}
      {soon && <SoonBadge label={soonLabel} />}
    </Tag>
  );
}
