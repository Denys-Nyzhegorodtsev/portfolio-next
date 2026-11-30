// Components
import { MarqueeItem } from '@/components/atoms/MarqueeItem/MarqueeItem';

// Styles
import styles from './TechMarquee.module.scss';

export function TechMarquee({ items, label }: { items: string[]; label?: string }) {
  return (
    <div className={styles.marquee} aria-label={label} data-inspect="marquee">
      {/* the list is rendered twice; the track scrolls by half its width and loops */}
      <div className={styles.track}>
        {[...items, ...items].map((item, i) => (
          <MarqueeItem key={i} label={item} hidden={i >= items.length} />
        ))}
      </div>
    </div>
  );
}
