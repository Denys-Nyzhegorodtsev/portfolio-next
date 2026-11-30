// Libraries
import { useSyncExternalStore } from 'react';

// <Link href="#…"> changes the URL with history.pushState, which fires no
// hashchange. The Navigation API reports it. Next pushes while React commits,
// so the update waits for the commit to end.
const navigation = () => ('navigation' in window ? (window.navigation as EventTarget) : null);

const subscribe = (notify: () => void) => {
  const later = () => queueMicrotask(notify);
  navigation()?.addEventListener('currententrychange', later);
  addEventListener('hashchange', notify);
  addEventListener('popstate', notify);
  return () => {
    navigation()?.removeEventListener('currententrychange', later);
    removeEventListener('hashchange', notify);
    removeEventListener('popstate', notify);
  };
};

/** The query and the section of the current URL, e.g. "#work". Empty on the server. */
export const useUrlTail = () =>
  useSyncExternalStore(subscribe, () => location.search + location.hash, () => '');
