// Components
import { CursorGlow } from '@/components/atoms/CursorGlow/CursorGlow';
import { ContactSection } from '@/components/organisms/ContactSection/ContactSection';
import { HeroSection } from '@/components/organisms/HeroSection/HeroSection';
import { InspectPanel } from '@/components/organisms/InspectPanel/InspectPanel';
import { RealtimeSection } from '@/components/organisms/RealtimeSection/RealtimeSection';
import { SiteFooter } from '@/components/organisms/SiteFooter/SiteFooter';
import { SiteNav } from '@/components/organisms/SiteNav/SiteNav';
import { SkillsSection } from '@/components/organisms/SkillsSection/SkillsSection';
import { SvgForceSection } from '@/components/organisms/SvgForceSection/SvgForceSection';
import { TechMarquee } from '@/components/organisms/TechMarquee/TechMarquee';
import { WorkSection } from '@/components/organisms/WorkSection/WorkSection';

// Content
import { getContent } from '@/content';

// Types
import type { SitePageProps } from './SitePage.types';

// Styles
import styles from './SitePage.module.scss';

/** The whole page in one language. */
export function SitePage({ locale }: SitePageProps) {
  const c = getContent(locale);

  return (
    <div className={styles.layout}>
      <CursorGlow />
      <SiteNav locale={locale} content={c} />
      <main id="top">
        <HeroSection content={c.hero} />
        <TechMarquee items={c.tech} label="Technologies" />
        <SvgForceSection content={c.svgforce} />
        <WorkSection content={c.work} />
        <RealtimeSection content={c.realtime} />
        <SkillsSection content={c.skills} />
        <ContactSection content={c.contact} ui={c.ui} />
      </main>
      <SiteFooter locale={locale} content={c} />
      <InspectPanel ui={c.ui} />
    </div>
  );
}
