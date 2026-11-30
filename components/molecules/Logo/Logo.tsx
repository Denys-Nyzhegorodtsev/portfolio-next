// Libraries
import Link from 'next/link';

// Config
import { LOCALES } from '@/config/i18n';

// Components
import { LogoMark } from '@/components/atoms/LogoMark/LogoMark';

// Types
import type { Locale } from '@/config/i18n';

// Styles
import styles from './Logo.module.scss';

export function Logo({ locale }: { locale: Locale }) {
  return (
    <Link className={styles.logo} href={LOCALES[locale].path} aria-label="Denys Nyzhehorodtsev, home">
      <LogoMark />
      <span>
        denys<span className={styles.tld}>.dev</span>
      </span>
    </Link>
  );
}
