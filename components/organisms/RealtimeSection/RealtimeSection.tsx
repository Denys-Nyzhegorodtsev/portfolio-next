// Libraries
import { cx } from '@/lib/cx';

// Components
import { SectionEyebrow } from '@/components/atoms/SectionEyebrow/SectionEyebrow';
import { LiveTicker } from '@/components/organisms/LiveTicker/LiveTicker';

// Types
import type { RealtimeSectionProps } from './RealtimeSection.types';

// Styles
import styles from './RealtimeSection.module.scss';

export function RealtimeSection({ content: c }: RealtimeSectionProps) {
  return (
    <section className="flush">
      <div className={cx('wrap', styles.rt)}>
        <div className="reveal">
          <SectionEyebrow text={c.eyebrow} />
          <h2>{c.title}</h2>
          <p>{c.text}</p>
        </div>
        <LiveTicker className="reveal" connected={c.connected} head={c.head} note={c.note} />
      </div>
    </section>
  );
}
