// Libraries
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

// Content
import { FILES } from '@/inspect/registry';

/** Prerenders every file of the Inspect registry, and nothing else. */
export const generateStaticParams = () => FILES.map((file) => ({ file: file.split('/') }));

export async function GET(_: Request, { params }: RouteContext<'/source/[...file]'>) {
  const file = (await params).file.map(decodeURIComponent).join('/');
  if (!FILES.includes(file)) return new Response('Not found', { status: 404 });

  // only runs while building, so the sources don't have to be traced into the server bundle
  const source = readFileSync(join(/* turbopackIgnore: true */ process.cwd(), file), 'utf8');

  return new Response(source, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8', 'X-Content-Type-Options': 'nosniff' },
  });
}
