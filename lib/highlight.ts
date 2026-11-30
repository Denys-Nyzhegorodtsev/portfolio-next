// Types
import type PrismNamespace from 'prismjs';

export type PrismInstance = typeof PrismNamespace;
export type Lang = 'typescript' | 'tsx' | 'scss' | 'markup';

let loading: Promise<PrismInstance> | null = null;

/** Loads Prism and the grammars this site needs, once, on the client only. */
export function loadPrism() {
  loading ??= (async () => {
    const { default: prism } = await import('prismjs');
    // one after another: each grammar extends the previous ones
    await import('prismjs/components/prism-typescript');
    await import('prismjs/components/prism-jsx');
    await import('prismjs/components/prism-tsx');
    await import('prismjs/components/prism-scss');
    return prism;
  })();
  return loading;
}

const escape = (s: string) =>
  s.replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' })[c]!);

/** Returns highlighted HTML. Falls back to escaped text until Prism is loaded. */
export function highlight(prism: PrismInstance | null, code: string, lang: Lang) {
  const grammar = prism?.languages[lang];
  return prism && grammar ? prism.highlight(code, grammar, lang) : escape(code);
}

export function langOf(file: string): Lang {
  if (file.endsWith('.scss')) return 'scss';
  if (file.endsWith('.tsx')) return 'tsx';
  return 'typescript';
}

export const langLabel: Record<Lang, string> = {
  typescript: 'TypeScript',
  tsx: 'TypeScript React',
  scss: 'SCSS',
  markup: 'SVG',
};
