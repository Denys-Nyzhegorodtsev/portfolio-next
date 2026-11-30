// Libraries
import { useEffect, useState } from 'react';
import { prefersReducedMotion } from '@/lib/motion';

interface Options {
  typeMs?: number;
  eraseMs?: number;
  holdMs?: number;
  startDelay?: number;
}

/**
 * Types each word, holds it, erases it, moves to the next one.
 * Starts from the first word already shown, so the SSR HTML is meaningful
 * and nothing jumps on hydration. Does nothing when motion is reduced.
 */
export function useTypingEffect(words: string[], o: Options = {}) {
  const { typeMs = 60, eraseMs = 28, holdMs = 1800, startDelay = 2600 } = o;
  const [text, setText] = useState(words[0] ?? '');

  useEffect(() => {
    if (prefersReducedMotion() || !words.length) return;
    let shown = words[0];
    let index = 0;
    let erasing = true;
    let timer: ReturnType<typeof setTimeout>;

    const step = () => {
      const word = words[index % words.length];
      if (!erasing && shown === word) {
        erasing = true;
        timer = setTimeout(step, holdMs);
        return;
      }
      if (erasing && shown === '') {
        erasing = false;
        index++;
        timer = setTimeout(step, 250);
        return;
      }
      shown = erasing ? shown.slice(0, -1) : word.slice(0, shown.length + 1);
      setText(shown);
      timer = setTimeout(step, erasing ? eraseMs : typeMs);
    };

    timer = setTimeout(step, startDelay);
    return () => clearTimeout(timer);
  }, [words, typeMs, eraseMs, holdMs, startDelay]);

  return text;
}
