// Libraries
import { globSync, readFileSync } from 'node:fs';
import { basename } from 'node:path';
import { describe, expect, it } from 'vitest';

// Atoms are the smallest parts, molecules combine atoms, organisms combine
// both, templates put organisms on a page.
const LEVELS = ['atoms', 'molecules', 'organisms', 'templates'];

const files = globSync('components/**/*.tsx');
const levelOf = (f: string) => LEVELS.indexOf(f.split('/')[1]);

describe('Atomic layers', () => {
  it('keeps every component in components/<level>/<Name>/<Name>.tsx', () => {
    expect(files.length).toBeGreaterThan(20);
    for (const f of files) {
      expect(f).toMatch(/^components\/(atoms|molecules|organisms|templates)\/(\w+)\/\2\.tsx$/);
    }
  });

  it('gives every component a unique name', () => {
    expect(new Set(files.map((f) => basename(f))).size).toBe(files.length);
  });

  it('never uses a component of a higher level', () => {
    for (const f of files) {
      for (const [, level, name] of readFileSync(f, 'utf8').matchAll(/from '@\/components\/(\w+)\/(\w+)\//g)) {
        expect(LEVELS.indexOf(level), `${f} uses ${name}`).toBeLessThanOrEqual(levelOf(f));
      }
    }
  });

  it('keeps types out of components, in <Name>.types.ts next to them', () => {
    for (const f of files) {
      const code = readFileSync(f, 'utf8');
      expect(code, f).not.toMatch(/^(export )?(interface|type) /m);
      expect(code, `${f} has inline prop types`).not.toMatch(/^export (default )?(async )?function \w+\([^)]*\}: [^)]*\{/m);
    }
  });
});
