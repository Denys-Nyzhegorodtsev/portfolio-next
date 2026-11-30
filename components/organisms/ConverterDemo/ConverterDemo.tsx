'use client';

// Libraries
import { useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore } from 'react';
import { createConverterStory } from '@/lib/converterStory';
import { cx } from '@/lib/cx';
import { CARET } from '@/lib/typeTo';

// Hooks
import { useHighlighter } from '@/hooks/useHighlighter';

// Components
import { CodeTab } from '@/components/atoms/CodeTab/CodeTab';
import { IconPreview } from '@/components/atoms/IconPreview/IconPreview';
import { StepNav } from '@/components/molecules/StepNav/StepNav';
import { WindowBar } from '@/components/molecules/WindowBar/WindowBar';

// Content
import { FILES, STEPS } from '@/content/snippets';

// Types
import type { FocusEvent } from 'react';
import type { ConverterDemoProps } from './ConverterDemo.types';

// Styles
import styles from './ConverterDemo.module.scss';

/** The SVGForce story on a loop: see lib/converterStory.ts. */
export function ConverterDemo({ previewLabel, className }: ConverterDemoProps) {
  const [story] = useState(createConverterStory);
  const { tab, stepIndex, code } = useSyncExternalStore(story.subscribe, story.get, story.get);
  const pre = useRef<HTMLPreElement>(null);
  const highlight = useHighlighter();

  useEffect(() => story.start(), [story]);

  // keep the cursor in view while long code is typed
  useLayoutEffect(() => {
    const el = pre.current?.querySelector<HTMLElement>('.caret');
    if (el && pre.current) pre.current.scrollTop = Math.max(0, el.offsetTop - pre.current.clientHeight / 2);
  }, [code]);

  const step = STEPS[stepIndex];
  const { lang } = FILES.find((f) => f.id === tab)!;
  // highlight, then turn the caret marker into a blinking caret
  const html = highlight(code, lang).replace(CARET, '<span class="caret"></span>');

  const onBlur = (e: FocusEvent) => {
    // moving focus between the demo's own buttons is not leaving
    if (!e.currentTarget.contains(e.relatedTarget)) story.leave();
  };

  return (
    <div
      className={cx(styles.conv, className)}
      data-inspect="converter"
      onPointerEnter={story.pause}
      onPointerLeave={story.leave}
      onFocus={story.pause}
      onBlur={onBlur}
    >
      <div className={styles.inner}>
        <WindowBar title="svgforce.dev / generator" />
        <div className={styles.body}>
          <div className={styles.preview}>
            <IconPreview {...step.props} label={previewLabel} />
            <StepNav
              caption={tab === 'svg' ? 'source' : step.label}
              first={tab === 'svg'}
              onPrev={() => story.go(-1)}
              onNext={() => story.go(1)}
            />
          </div>
          <div className={styles.codeCol}>
            <div className={styles.tabs} role="tablist">
              {FILES.map((f) => (
                <CodeTab key={f.id} label={f.file} selected={f.id === tab} onClick={() => story.pickTab(f.id)} />
              ))}
            </div>
            <pre ref={pre} className={styles.code}>
              <code dangerouslySetInnerHTML={{ __html: html }} />
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
}
