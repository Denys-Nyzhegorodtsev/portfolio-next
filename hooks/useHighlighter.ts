// Libraries
import { useCallback, useEffect, useState } from 'react';
import { highlight, loadPrism } from '@/lib/highlight';

// Types
import type { Lang, PrismInstance } from '@/lib/highlight';

/** highlight() that loads Prism when `enabled` and re-renders once it is ready. */
export function useHighlighter(enabled = true) {
  const [prism, setPrism] = useState<PrismInstance | null>(null);

  useEffect(() => {
    if (!enabled) return;
    let mounted = true;
    loadPrism().then((p) => mounted && setPrism(p));
    return () => {
      mounted = false;
    };
  }, [enabled]);

  return useCallback((code: string, lang: Lang) => highlight(prism, code, lang), [prism]);
}
