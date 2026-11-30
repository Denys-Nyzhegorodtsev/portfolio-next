// Libraries
import { useSyncExternalStore } from 'react';
import { inspect, OFF } from '@/lib/inspectStore';

/**
 * Shared state for Inspect mode. Any element with `data-inspect="<key>"`
 * can be inspected; the key maps to source files in inspect/registry.ts.
 */
export const useInspect = () => useSyncExternalStore(inspect.subscribe, inspect.get, () => OFF);
