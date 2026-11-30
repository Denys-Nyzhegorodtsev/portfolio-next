import { EarlierJob } from '@/components/molecules/EarlierJob/EarlierJob';
import { ProjectCard } from '@/components/molecules/ProjectCard/ProjectCard';
import { SectionHead } from '@/components/molecules/SectionHead/SectionHead';
import type { Content } from '@/content/types';
import { cx } from '@/lib/cx';
import styles from './WorkSection.module.scss';

export function WorkSection({ content: c }: { content: Content['work'] }) {
  return (
    <section id="work" className="flush">
      <div className="wrap">
        <SectionHead className="reveal" eyebrow={c.eyebrow} title={c.title} text={c.text} />

        <div className={styles.grid} data-inspect="work">
          {c.projects.map((p) => (
            <ProjectCard key={p.name} project={p} />
          ))}
        </div>

        <div className={cx(styles.earlier, 'reveal')}>
          {c.earlier.map((e) => (
            <EarlierJob key={e.name} when={e.when} name={e.name} text={e.text} />
          ))}
        </div>
      </div>
    </section>
  );
}
