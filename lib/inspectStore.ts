/**
 * State of Inspect mode, outside React, so the nav button, the hero button and
 * the panel share it without a provider. Components read it with useInspect().
 */
export interface InspectState {
  on: boolean;
  /** `data-inspect` key of the selected block */
  current: string | null;
  pinned: boolean;
}

export const OFF: InspectState = { on: false, current: null, pinned: false };

let state = OFF;
const listeners = new Set<() => void>();

const set = (next: InspectState) => {
  state = next;
  listeners.forEach((notify) => notify());
};

export const inspect = {
  get: () => state,
  subscribe(listener: () => void) {
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  },
  toggle: (on = !state.on) => set(on ? { ...state, on } : OFF),
  /** Opens Inspect mode with a block already selected and pinned. */
  open: (key: string) => set({ on: true, current: key, pinned: true }),
  select: (key: string) => key !== state.current && set({ ...state, current: key }),
  pin: (pinned: boolean) => pinned !== state.pinned && set({ ...state, pinned }),
};
