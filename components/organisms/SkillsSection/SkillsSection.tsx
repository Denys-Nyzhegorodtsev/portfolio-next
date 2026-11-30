// Components
import { SectionHead } from '@/components/molecules/SectionHead/SectionHead';
import { SkillCard } from '@/components/molecules/SkillCard/SkillCard';

// Types
import type { SkillsSectionProps } from './SkillsSection.types';

// Styles
import styles from './SkillsSection.module.scss';

export function SkillsSection({ content: c }: SkillsSectionProps) {
  return (
    <section id="skills" className="flush">
      <div className="wrap">
        <SectionHead className="reveal" eyebrow={c.eyebrow} title={c.title} />
        <div className={styles.skills} data-inspect="skills">
          {c.groups.map((g) => (
            <SkillCard key={g.tag} className="reveal" title={g.title} tag={g.tag} items={g.items} />
          ))}
        </div>
      </div>
    </section>
  );
}
