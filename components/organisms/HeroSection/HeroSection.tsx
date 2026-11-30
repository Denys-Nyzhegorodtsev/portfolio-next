// Libraries
import { cx } from '@/lib/cx';

// Components
import { MagneticButton } from '@/components/atoms/MagneticButton/MagneticButton';
import { VectorField } from '@/components/atoms/VectorField/VectorField';
import { CvMenu } from '@/components/molecules/CvMenu/CvMenu';
import { HeroAvatar } from '@/components/molecules/HeroAvatar/HeroAvatar';
import { HeroPortrait } from '@/components/molecules/HeroPortrait/HeroPortrait';
import { SourceButton } from '@/components/molecules/SourceButton/SourceButton';
import { StatusPill } from '@/components/molecules/StatusPill/StatusPill';
import { TypedRole } from '@/components/molecules/TypedRole/TypedRole';
import { HeroStats } from '@/components/organisms/HeroStats/HeroStats';

// Content
import { CV_FILES } from '@/content/cv';

// Types
import type { HeroSectionProps } from './HeroSection.types';

// Styles
import styles from './HeroSection.module.scss';

export function HeroSection({ content: c }: HeroSectionProps) {
  return (
    <section className={styles.hero} data-inspect="hero">
      {/* canvas of ticks that bends around the cursor */}
      <VectorField radius={160} />

      <div className="wrap">
        <div className={styles.intro}>
          <div>
            <StatusPill>{c.status}</StatusPill>

            {/* named explicitly: the avatar button inside would otherwise join the name */}
            <h1 className={styles.title} aria-label={`${c.first} ${c.last}`}>
              <span className={cx(styles.line, styles.first)}>
                <span>{c.first}</span>
                <HeroAvatar className={styles.avatar} alt={c.photoAlt} show={c.photoShow} close={c.photoClose} />
              </span>
              <span className={styles.line}>
                <span className={styles.grad}>{c.last}</span>
              </span>
            </h1>

            <TypedRole words={c.roles} />
          </div>

          <HeroPortrait alt={c.photoAlt} />
        </div>

        {/* trusted copy from content/*.ts */}
        <p className={styles.lead} dangerouslySetInnerHTML={{ __html: c.lead }} />

        <div className={styles.cta}>
          <MagneticButton variant="primary" href="#work">
            {c.ctaWork}
          </MagneticButton>
          <MagneticButton href="https://svgforce.dev" external>
            svgforce.dev ↗
          </MagneticButton>
          <CvMenu label={c.ctaCv} files={CV_FILES} />
          <SourceButton block="hero" label={c.ctaSource} />
        </div>

        <HeroStats stats={c.stats} />
      </div>
    </section>
  );
}
