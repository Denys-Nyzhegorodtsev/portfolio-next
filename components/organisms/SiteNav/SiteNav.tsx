// Components
import { NavLink } from '@/components/atoms/NavLink/NavLink';
import { InspectToggle } from '@/components/molecules/InspectToggle/InspectToggle';
import { LangSwitcher } from '@/components/molecules/LangSwitcher/LangSwitcher';
import { Logo } from '@/components/molecules/Logo/Logo';
import { ThemeSwitcher } from '@/components/molecules/ThemeSwitcher/ThemeSwitcher';
import { FrameworkSwitcher } from '@/components/organisms/FrameworkSwitcher/FrameworkSwitcher';

// Types
import type { Locale } from '@/config/i18n';
import type { Content } from '@/content/types';

// Styles
import styles from './SiteNav.module.scss';

const LINKS = ['svgforce', 'work', 'skills', 'contact'] as const;

export function SiteNav({ locale, content: c }: { locale: Locale; content: Content }) {
  return (
    <header className={styles.nav} data-inspect="nav">
      <div className="wrap">
        <Logo locale={locale} />
        <ul className={styles.links}>
          {LINKS.map((id) => (
            <li key={id}>
              <NavLink href={`#${id}`} label={c.nav[id]} />
            </li>
          ))}
        </ul>
        <FrameworkSwitcher
          className={styles.switch}
          label={c.ui.framework}
          soonLabel={c.ui.soon}
          hereLabel={c.ui.here}
        />
        <div className={styles.tools}>
          <InspectToggle label={c.ui.inspect} title={c.ui.inspectTitle} />
          <LangSwitcher locale={locale} label={c.ui.language} />
          <ThemeSwitcher label={c.ui.theme} />
        </div>
      </div>
    </header>
  );
}
