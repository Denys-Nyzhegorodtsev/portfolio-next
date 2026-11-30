// Libraries
import { useSyncExternalStore } from 'react';

const never = () => () => {};

/** False on the server and while hydrating, true afterwards. */
export const useIsClient = () => useSyncExternalStore(never, () => true, () => false);
