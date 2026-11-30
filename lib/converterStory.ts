// Libraries
import { prefersReducedMotion } from './motion';
import { createTyper } from './typeTo';

// Content
import { FILES, RAW_SVG, STEPS, usageCode } from '@/content/snippets';

export type Tab = (typeof FILES)[number]['id'];

export interface StoryState {
  tab: Tab;
  stepIndex: number;
  /** The code on screen, with CARET where the cursor is */
  code: string;
}

/** Where the loop starts: from scratch, after the raw SVG, or after step `n`. */
type From = 'start' | 'svg' | number;

/**
 * Tells the SVGForce story on a loop:
 * the raw SVG → the icon as a component → its props changing step by step.
 * The code "types" each change and the preview follows when it's done.
 * Hover pauses the loop; clicking a tab or an arrow takes manual control,
 * and the loop picks up from there once the pointer (or focus) leaves.
 *
 * ConverterDemo subscribes to it with useSyncExternalStore.
 */
export function createConverterStory() {
  let state: StoryState = { tab: 'tsx', stepIndex: 0, code: usageCode(STEPS[0].props) };
  const listeners = new Set<() => void>();

  const set = (patch: Partial<StoryState>) => {
    state = { ...state, ...patch };
    listeners.forEach((notify) => notify());
  };

  const type = createTyper(state.code, (code) => set({ code }));

  /** Id of the running loop. Bumping it makes any older loop quit. */
  let run = 0;
  /** The visitor clicked a tab or an arrow, so the loop waits for them to leave. */
  let manual = false;
  let paused = false;

  /** Waits `ms` of visible, un-hovered time. Resolves false if loop `id` was stopped. */
  const wait = (ms: number, id: number) =>
    new Promise<boolean>((resolve) => {
      let left = ms;
      const tick = () => {
        if (id !== run) return resolve(false);
        if (!paused && !document.hidden) left -= 100;
        if (left <= 0) resolve(true);
        else setTimeout(tick, 100);
      };
      setTimeout(tick, 100);
    });

  const showSvg = async (animate = true) => {
    set({ tab: 'svg', stepIndex: 0 });
    await type('', { instant: true });
    await type(RAW_SVG, { cps: 900, instant: !animate });
  };

  const showStep = async (i: number, { fresh = false } = {}) => {
    if (fresh || state.tab !== 'tsx') {
      set({ tab: 'tsx' });
      await type('', { instant: true });
    }
    const typed = await type(usageCode(STEPS[i].props), { cps: fresh ? 160 : 45 });
    // the preview changes once the code is written (not if typing was cut short)
    if (typed) set({ stepIndex: i });
  };

  const loop = async (id: number, from: From = 'start') => {
    let shown = from;
    while (id === run) {
      if (shown === 'start') {
        await showSvg();
        if (!(await wait(3500, id))) return;
        shown = 'svg';
      }
      if (shown === 'svg') {
        await showStep(0, { fresh: true });
        if (!(await wait(2500, id))) return;
        shown = 0;
      }
      for (let i = shown + 1; i < STEPS.length; i++) {
        if (id !== run) return;
        await showStep(i);
        if (!(await wait(i === STEPS.length - 1 ? 5000 : 2600, id))) return;
      }
      shown = 'start';
    }
  };

  /** Any click on the demo hands control to the visitor. */
  const takeOver = () => {
    run++;
    manual = true;
  };

  return {
    get: () => state,
    subscribe(listener: () => void) {
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
      };
    },

    /** Starts the loop; returns a function that stops it. */
    start() {
      const id = ++run;
      const timer = prefersReducedMotion() ? undefined : setTimeout(() => loop(id), 1500);
      return () => {
        clearTimeout(timer);
        run++;
        manual = false;
      };
    },

    pause() {
      paused = true;
    },

    /** After a manual pause, carries on from what the visitor left on screen. */
    async leave() {
      paused = false;
      if (!manual || prefersReducedMotion()) return;
      manual = false;
      const id = ++run;
      const from: From = state.tab === 'svg' ? 'svg' : state.stepIndex;
      if (await wait(1500, id)) loop(id, from);
    },

    pickTab(tab: Tab) {
      takeOver();
      if (tab === 'svg') showSvg(false);
      else showStep(state.stepIndex, { fresh: true });
    },

    go(dir: 1 | -1) {
      takeOver();
      if (state.tab === 'svg') showStep(0, { fresh: true });
      else showStep((state.stepIndex + dir + STEPS.length) % STEPS.length);
    },
  };
}
