'use client';

// Libraries
import { usePathname } from 'next/navigation';
import { cx } from '@/lib/cx';

// Config
import { CURRENT, FRAMEWORKS } from '@/config/frameworks';

// Hooks
import { useUrlTail } from '@/hooks/useUrlTail';

// Components
import { FrameworkOption } from '@/components/molecules/FrameworkOption/FrameworkOption';

// Styles
import styles from './FrameworkSwitcher.module.scss';

interface Props {
  label: string;
  soonLabel: string;
  hereLabel: string;
  className?: string;
}

export function FrameworkSwitcher({ label, soonLabel, hereLabel, className }: Props) {
  // links to another build keep the language and the section
  const path = usePathname() + useUrlTail();

  return (
    <div className={cx(styles.fw, className)} role="group" aria-label={label} data-inspect="framework">
      {FRAMEWORKS.map((f) => {
        const active = f.id === CURRENT.id;
        const href = !active && f.url ? f.url + path : undefined;
        const title = active ? `${hereLabel}: ${f.label}` : href ? f.label : `${f.label}: ${soonLabel}`;

        return (
          <FrameworkOption
            key={f.id}
            label={f.label}
            color={f.color}
            active={active}
            href={href}
            title={title}
            soonLabel={soonLabel}
          />
        );
      })}
    </div>
  );
}
