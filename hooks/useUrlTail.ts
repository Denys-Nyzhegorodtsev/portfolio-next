// Libraries
import { useSyncExternalStore } from 'react';

const subscribe = (notify: () => void) => {
  addEventListener('hashchange', notify);
  addEventListener('popstate', notify);
  return () => {
    removeEventListener('hashchange', notify);
    removeEventListener('popstate', notify);
  };
};

/** The query and the section of the current URL, e.g. "#work". Empty on the server. */
export const useUrlTail = () =>
  useSyncExternalStore(subscribe, () => location.search + location.hash, () => '');
