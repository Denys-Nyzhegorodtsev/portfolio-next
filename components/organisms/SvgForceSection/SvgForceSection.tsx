// Libraries
import { cx } from '@/lib/cx';

// Components
import { CheckItem } from '@/components/atoms/CheckItem/CheckItem';
import { SectionEyebrow } from '@/components/atoms/SectionEyebrow/SectionEyebrow';
import { ChipList } from '@/components/molecules/ChipList/ChipList';
import { ConverterDemo } from '@/components/organisms/ConverterDemo/ConverterDemo';

// Types
import type { SvgForceSectionProps } from './SvgForceSection.types';

// Styles
import styles from './SvgForceSection.module.scss';

export function SvgForceSection({ content: c }: SvgForceSectionProps) {
  return (
    <section id="svgforce">
      <div className={cx('wrap', styles.feature)}>
        <div className="reveal" data-inspect="svgforce">
          <SectionEyebrow text={c.eyebrow} />
          <h3>{c.title}</h3>
          <p>{c.text}</p>
          <ul className={styles.checks}>
            {c.checks.map((item) => (
              <CheckItem key={item}>{item}</CheckItem>
            ))}
          </ul>
          <ChipList className={styles.tech} items={c.stack} />
        </div>
        <ConverterDemo className="reveal" previewLabel={c.previewLabel} />
      </div>
    </section>
  );
}
