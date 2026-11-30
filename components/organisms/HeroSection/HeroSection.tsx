import { MagneticButton } from '@/components/atoms/MagneticButton/MagneticButton';
import { VectorField } from '@/components/atoms/VectorField/VectorField';
import { CvMenu } from '@/components/molecules/CvMenu/CvMenu';
import { HeroAvatar } from '@/components/molecules/HeroAvatar/HeroAvatar';
import { HeroPortrait } from '@/components/molecules/HeroPortrait/HeroPortrait';
import { SourceButton } from '@/components/molecules/SourceButton/SourceButton';
import { StatusPill } from '@/components/molecules/StatusPill/StatusPill';
import { TypedRole } from '@/components/molecules/TypedRole/TypedRole';
import { HeroStats } from '@/components/organisms/HeroStats/HeroStats';
import { CV_FILES } from '@/content/cv';
import type { Content } from '@/content/types';
import { cx } from '@/lib/cx';
import s from './HeroSection.module.scss';

export function HeroSection({ content: c }: { content: Content['hero'] }) {
  return (
    <section className={s.hero} data-inspect="hero">
      {/* canvas of ticks that bends around the cursor */}
      <VectorField radius={160} />

      <div className="wrap">
        <div className={s.intro}>
          <div>
            <StatusPill>{c.status}</StatusPill>

            {/* named explicitly: the avatar button inside would otherwise join the name */}
            <h1 className={s.title} aria-label={`${c.first} ${c.last}`}>
              <span className={cx(s.line, s.first)}>
                <span>{c.first}</span>
                <HeroAvatar className={s.avatar} alt={c.photoAlt} show={c.photoShow} close={c.photoClose} />
              </span>
              <span className={s.line}>
                <span className={s.grad}>{c.last}</span>
              </span>
            </h1>

            <TypedRole words={c.roles} />
          </div>

          <HeroPortrait alt={c.photoAlt} />
        </div>

        {/* trusted copy from content/*.ts */}
        <p className={s.lead} dangerouslySetInnerHTML={{ __html: c.lead }} />

        <div className={s.cta}>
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
