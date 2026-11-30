// Libraries
import { cx } from '@/lib/cx';

// Components
import { EmailLink } from '@/components/atoms/EmailLink/EmailLink';
import { MiniButton } from '@/components/atoms/MiniButton/MiniButton';
import { SectionEyebrow } from '@/components/atoms/SectionEyebrow/SectionEyebrow';
import { ContactCard } from '@/components/molecules/ContactCard/ContactCard';
import { CopyButton } from '@/components/molecules/CopyButton/CopyButton';

// Content
import { EMAIL, LINKS } from '@/content/contacts';
import { CV_FILES } from '@/content/cv';

// Types
import type { Content } from '@/content/types';

// Styles
import styles from './ContactSection.module.scss';

export function ContactSection({ content: c, ui }: { content: Content['contact']; ui: Content['ui'] }) {
  return (
    <section id="contact" className="flush">
      <div className="wrap">
        <div className={cx(styles.contact, 'reveal')} data-inspect="contact">
          <SectionEyebrow text={c.eyebrow} />
          <h2>{c.title}</h2>
          <p>{c.text}</p>

          <div className={styles.links}>
            <ContactCard
              icon="email"
              label="Email"
              value={<EmailLink email={EMAIL} />}
              action={
                <CopyButton
                  className={styles.copy}
                  text={EMAIL}
                  label={ui.copy}
                  copiedLabel={ui.copied}
                  fallbackHref={`mailto:${EMAIL}`}
                />
              }
            />

            {LINKS.map((l) => (
              <ContactCard key={l.label} icon={l.icon} label={l.label} value={l.handle} href={l.href} />
            ))}

            <ContactCard
              icon="fileDownload"
              label={c.cv}
              value="PDF"
              wide
              action={
                <div className={styles.cvFiles}>
                  {CV_FILES.map((f) => (
                    <MiniButton key={f.href} className={styles.cvFile} size="md" href={f.href} download={f.download}>
                      ↓ {f.label}
                    </MiniButton>
                  ))}
                </div>
              }
            />
          </div>
        </div>
      </div>
    </section>
  );
}
