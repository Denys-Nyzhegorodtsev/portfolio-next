import Link from 'next/link';
import { LogoMark } from '@/components/atoms/LogoMark/LogoMark';
import { LOCALES, type Locale } from '@/config/i18n';
import s from './Logo.module.scss';

export function Logo({ locale }: { locale: Locale }) {
  return (
    <Link className={s.logo} href={LOCALES[locale].path} aria-label="Denys Nyzhehorodtsev, home">
      <LogoMark />
      <span>
        denys<span className={s.tld}>.dev</span>
      </span>
    </Link>
  );
}
