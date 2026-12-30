# Contributing to Devign

## Working on it

Needs Node 24 or later and pnpm.

```bash
pnpm install
pnpm dev          # docs site, reading src/ directly
pnpm type-check
pnpm lint
pnpm test
pnpm build:lib    # what gets published, into dist/
```

## Where things are

- `src/components/`: one file per component. Each becomes its own entry (`devign/button`).
- `src/lib/`: shared code. `field.tsx` wires labels and errors, `config.tsx` holds app-wide defaults, `motion.tsx` is the `motion` to import, so reduced motion is respected.
- `src/theme.css`: every token and base style. `src/styles.css` only compiles it.
- `scripts/postbuild.mjs`: marks client modules and orders the CSS layers.
- `site/`: the docs site. Each file in `site/examples` is shown both running and as code.

## Before you add a component

- Colours, radius and shadow come from tokens. Text in a brand colour uses the `-ink` token.
- It works by keyboard, has a name, and takes `id`, `ref` and `aria-*`.
- It has a test, a page in `site/components.ts` with at least one example, and a line in the changelog.
