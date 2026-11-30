// Libraries
import { cacheLife } from 'next/cache';

// Components
import { FooterColumn } from '@/components/molecules/FooterColumn/FooterColumn';
import { Logo } from '@/components/molecules/Logo/Logo';
import { SocialLink } from '@/components/molecules/SocialLink/SocialLink';
import { FrameworkSwitcher } from '@/components/organisms/FrameworkSwitcher/FrameworkSwitcher';

// Content
import { EMAIL, LINKS } from '@/content/contacts';

// Types
import type { Locale } from '@/config/i18n';
import type { Content } from '@/content/types';

// Styles
import styles from './SiteFooter.module.scss';

/** Cached, so the page stays static and is rebuilt once in a while. */
async function currentYear() {
  'use cache';
  cacheLife('max');
  return new Date().getFullYear();
}

export async function SiteFooter({ locale, content: c }: { locale: Locale; content: Content }) {
  const year = await currentYear();

  return (
    <footer className={styles.footer} data-inspect="footer">
      <div className="wrap">
        <div className={styles.top}>
          <div className={styles.brand}>
            <Logo locale={locale} />
            <p>{c.footer.tagline}</p>
          </div>

          <FooterColumn as="nav" title={c.footer.contacts}>
            <ul className={styles.socials}>
              <li>
                <SocialLink icon="email" label={EMAIL} href={`mailto:${EMAIL}`} title={EMAIL} />
              </li>
              {LINKS.map((l) => (
                <li key={l.label}>
                  <SocialLink icon={l.icon} label={l.handle} href={l.href} title={l.label} external />
                </li>
              ))}
            </ul>
          </FooterColumn>

          <FooterColumn title={c.footer.framework}>
            <FrameworkSwitcher label={c.ui.framework} soonLabel={c.ui.soon} hereLabel={c.ui.here} />
          </FooterColumn>
        </div>

        <div className={styles.bottom}>
          <span>
            © {year} {c.footer.rights} · {c.footer.built}
          </span>
          <span>{c.ui.pressI}</span>
        </div>
      </div>
    </footer>
  );
}
