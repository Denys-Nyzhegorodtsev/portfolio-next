# denys.dev: Next.js build

Personal portfolio of Denys Nyzhehorodtsev. Next.js 16 (App Router), React 19,
TypeScript, SCSS modules. Every page is prerendered.

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm run lint
npm run typecheck
npm test           # checks the Inspect registry and the atomic layers
```

## What's where

| Path | What |
| --- | --- |
| `app/(en)`, `app/(ua)` | Routes `/` and `/ua`. Two root layouts, so each language has its own `<html lang>` |
| `content/en.ts`, `content/ua.ts` | All page copy, English and Ukrainian |
| `components/atoms/` | Smallest parts, driven by props: `ColorDot`, `AppIcon`, `TechChip`, `MiniButton`… |
| `components/molecules/` | Small groups of atoms: `FrameworkOption`, `StatCard`, `ContactCard`… |
| `components/organisms/` | Page sections and big blocks: `SiteNav`, `HeroSection`, `ConverterDemo`… |
| `components/templates/` | `SiteDocument` (html, fonts, theme) and `SitePage` (the whole page) |
| `components/organisms/InspectPanel/` | Inspect mode (key **I**): outlines a block and shows its source |
| `inspect/registry.ts` | Which source files each `data-inspect` block shows |
| `app/source/[...file]/route.ts` | Serves those files as plain text, prerendered at build time |
| `config/frameworks.ts` | Next / Nuxt / Angular switcher: labels, colours and addresses |
| `config/site.ts` | This site's address, for canonical links and link previews |
| `lib/icons.tsx` | Every line icon, drawn by `<AppIcon name="…" />` |
| `styles/` | Tokens (dark by default, `html.light` for light), base styles, fonts |
| `public/og/` | Link preview cards (EN, UA); regenerate with `bash scripts/og/render.sh` |
| `public/docs/` | CVs linked from the hero |

## Atomic design

Every component has its own folder, `components/<level>/<Name>/`, with
`<Name>.tsx` and `<Name>.module.scss` (when it has styles). It may use components
of its own level or below, never above; `tests/atomic-layers.test.ts` checks that.
Colours, labels, links and states come in as props; only the outer layout
(margins, position, grid cell) belongs to the parent.

Components are Server Components unless they need state, effects or events;
those start with `'use client'`.

## Three builds, one design

The same site exists in Next.js, Nuxt and Angular, each as its own project. The
switcher in the nav links between them and keeps the path and section. Inspect
mode in each build shows that build's own code. Every build follows the same contract:

1. The same `data-inspect` keys on the same blocks.
2. The same routes: `/` English, `/ua` Ukrainian, section anchors `#svgforce`,
   `#work`, `#skills`, `#contact`.
3. The same copy in `content/en.ts` and `content/ua.ts`.

When a build moves to another domain, change its address in `config/frameworks.ts`.
