'use client';

// Libraries
import { useEffect, useRef, useState } from 'react';
import { cx } from '@/lib/cx';
import { langLabel, langOf } from '@/lib/highlight';
import { inspect } from '@/lib/inspectStore';

// Config
import { CURRENT } from '@/config/frameworks';

// Hooks
import { useHighlighter } from '@/hooks/useHighlighter';
import { useInspect } from '@/hooks/useInspect';

// Components
import { BlockOutline } from '@/components/atoms/BlockOutline/BlockOutline';
import { HintToast } from '@/components/atoms/HintToast/HintToast';
import { CodeView } from '@/components/molecules/CodeView/CodeView';
import { FileTab } from '@/components/molecules/FileTab/FileTab';
import { WindowControls } from '@/components/molecules/WindowControls/WindowControls';

// Content
import { blocks, loadSource } from '@/inspect/registry';

// Types
import type { InspectPanelProps, InspectPanelSize } from './InspectPanel.types';

// Styles
import styles from './InspectPanel.module.scss';

const fileName = (f: string) => f.split('/').pop()!;

const findBlock = (el: EventTarget | null) =>
  (el as Element | null)?.closest?.<HTMLElement>('[data-inspect]:not([data-inspect="inspect"])') ?? null;

const sameBox = (a: DOMRect | null, b: DOMRect | null) =>
  a === b || (a && b && a.x === b.x && a.y === b.y && a.width === b.width && a.height === b.height);

/**
 * Inspect mode. While it is on, hovering any [data-inspect] block outlines it
 * and opens its real source files, loaded from inspect/registry.ts. A click
 * pins the block so the panel can be scrolled; Esc or the toolbar leaves.
 */
export function InspectPanel({ ui }: InspectPanelProps) {
  const { on, current, pinned } = useInspect();
  const highlight = useHighlighter(on);

  const ide = useRef<HTMLDivElement>(null);
  const view = useRef<HTMLDivElement>(null);
  /** The element on the page that is outlined */
  const target = useRef<HTMLElement | null>(null);

  const [picked, setPicked] = useState({ block: '', tab: 0 });
  const [source, setSource] = useState('');
  const [hintOver, setHintOver] = useState(false);
  const [box, setBox] = useState<DOMRect | null>(null);
  const [size, setSize] = useState<InspectPanelSize>('normal');

  const block = current ? blocks[current] : null;
  // another block starts from its first file
  const tab = picked.block === current ? picked.tab : 0;
  const file = block?.files[tab] ?? '';
  const lineCount = source.split('\n').length;

  // hover selects a block, a click pins it
  useEffect(() => {
    const select = (el: HTMLElement) => {
      target.current = el;
      inspect.select(el.dataset.inspect!);
    };

    const onMove = (e: PointerEvent) => {
      const state = inspect.get();
      if (!state.on || state.pinned || ide.current?.contains(e.target as Node)) return;
      const el = findBlock(e.target);
      if (el) select(el);
    };

    // clicks are captured so links and buttons inside a block don't fire
    const onClick = (e: MouseEvent) => {
      const t = e.target as Element;
      const state = inspect.get();
      if (!state.on || ide.current?.contains(t) || t.closest('[data-inspect-toggle]')) return;
      const el = findBlock(t);
      if (!el) return inspect.pin(false);
      e.preventDefault();
      e.stopPropagation();
      if (state.pinned && el === target.current) inspect.pin(false);
      else {
        select(el);
        inspect.pin(true);
      }
    };

    document.addEventListener('pointermove', onMove);
    document.addEventListener('click', onClick, true);
    return () => {
      document.removeEventListener('pointermove', onMove);
      document.removeEventListener('click', onClick, true);
      inspect.toggle(false);
    };
  }, []);

  // while it is on: crosshair, hint, and an outline that follows the block,
  // since blocks move on their own too (scroll reveal, tilt)
  useEffect(() => {
    if (!on) return;
    document.body.classList.add('inspecting');
    const hintTimer = setTimeout(() => setHintOver(true), 3500);

    let raf = 0;
    const follow = () => {
      const key = inspect.get().current;
      if (!target.current && key) target.current = document.querySelector(`[data-inspect="${key}"]`);
      const next = target.current?.getBoundingClientRect() ?? null;
      setBox((prev) => (sameBox(prev, next) ? prev : next));
      raf = requestAnimationFrame(follow);
    };
    raf = requestAnimationFrame(follow);

    return () => {
      document.body.classList.remove('inspecting');
      clearTimeout(hintTimer);
      cancelAnimationFrame(raf);
      target.current = null;
      setHintOver(false);
      setSize('normal');
      setBox(null);
    };
  }, [on]);

  useEffect(() => {
    if (!on || !file) return;
    let stale = false; // a newer tab won the race
    loadSource(file).then((text) => {
      if (stale) return;
      setSource(text);
      view.current?.scrollTo({ top: 0 });
    });
    return () => {
      stale = true;
    };
  }, [on, file]);

  const toggleSize = (v: InspectPanelSize) => setSize(size === v ? 'normal' : v);

  return (
    <div>
      <BlockOutline
        box={box}
        label={block ? `<${block.name} /> ${fileName(block.files[0])}` : undefined}
        visible={on}
      />
      <HintToast text={ui.inspectHint} visible={on && !hintOver} />

      {/* the "IDE" with the real source of the block */}
      <div
        ref={ide}
        className={cx(styles.ide, styles[size], on && block && styles.on)}
        role="dialog"
        aria-label={block ? `${block.name} source` : ui.inspect}
        // closed, it is only transparent: keep it out of the tab order and the accessibility tree
        inert={!on || !block}
        data-inspect="inspect"
      >
        {block && current && (
          <>
            <div className={styles.title} onDoubleClick={() => toggleSize('max')}>
              <WindowControls
                closeLabel={ui.close}
                minLabel={ui.minimize}
                maxLabel={ui.maximize}
                onClose={() => inspect.toggle(false)}
                onMin={() => toggleSize('min')}
                onMax={() => toggleSize('max')}
              />
              <span className={styles.path}>{file}</span>
              <span className={styles.pin}>{pinned ? ui.pinned : ui.clickToPin}</span>
            </div>
            <div className={styles.tabs} role="tablist">
              {block.files.map((f, i) => (
                <FileTab
                  key={f}
                  name={fileName(f)}
                  selected={i === tab}
                  onClick={() => setPicked({ block: current, tab: i })}
                />
              ))}
            </div>
            <CodeView ref={view} className={styles.code} html={highlight(source, langOf(file))} lines={lineCount} />
            <div className={styles.foot}>
              <span>{`<${block.name} />`}</span>
              <span>
                {CURRENT.label} · {lineCount} {ui.lines} · {langLabel[langOf(file)]}
              </span>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
