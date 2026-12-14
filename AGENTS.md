# Fitwright

A shadcn-compatible block library. Blocks are source files users install with
the standard `shadcn` CLI; there is no runtime package, CLI or installer of our own.

## Layout

- `registry/` is the source of truth. One folder per item under `registry/blocks/<name>/`,
  each with its own `registry.json` chunk listing that item.
- `registry/themes/presets.mjs` is the source of every design token (three presets,
  light and dark). `pnpm themes:build` generates `registry/themes/preset-*/registry.json`,
  `apps/www/app/presets.css` and `apps/www/lib/presets.ts`. Never edit those by hand.
- `apps/www/` is the Next.js site. It renders blocks straight from `registry/` and
  serves the built JSON at `/r/<name>.json`.
- `scripts/` holds the registry sync and the fresh-install smoke test.

## Commands

- `pnpm check` is the gate: registry validation, typecheck, lint, build, browser checks and the
  fresh-install smoke test. Run it before you say a task is done.
- `pnpm dev` builds the registry and starts the site.
- `pnpm themes:build` after editing presets; `pnpm themes:report` prints every contrast ratio.
- `pnpm lint:blocks` checks block source for hardcoded colours, radii and shadows.
- `/` is the landing page, `/blocks` browses blocks (⌘K searches everything), `/demo` previews
  the full template, and `/specimen` shows all presets. Block pages have Preview and Code tabs.
- For new public blocks, add the registry chunk to `apps/www/lib/catalog.ts` and the
  example to `apps/www/app/preview/[name]/page.tsx`. The site test checks both against the built registry.
- `pnpm test:ui` runs Playwright and axe against the latest production build.
  Install Chromium once with `pnpm exec playwright install chromium --only-shell`.
  Review screenshots with `pnpm exec playwright show-report`.
- `pnpm registry:sync` after adding or removing a block folder (`include` takes no globs).
- `SMOKE_KEEP=1 pnpm smoke` keeps the fresh test app so you can inspect it.

## Registry conventions

- File `path`s in a chunk are relative to that chunk's folder.
- Primitives come from shadcn through `registryDependencies` (`"button"`). Write our own
  only when shadcn has none.
- A block that uses another Fitwright item imports it as
  `@/registry/blocks/<name>/<file>` and lists `"@fitwright/<name>"` in
  `registryDependencies`. The CLI rewrites the import on install.
- Base UI is the only primitive library (`@base-ui/react`).

## Block rules

1. Tokens only: no raw colours, radii or shadows inside a block.
2. Content as props: text, links and images arrive typed, with realistic defaults.
3. Composable: blocks share one section shell, so any two stack cleanly.
4. Quiet by default: motion explains a change and respects `prefers-reduced-motion`.
5. Copy-paste safe: no hidden providers, global CSS tricks or private helpers.

## Tokens to use in blocks

- Colours: shadcn's semantic names only (`bg-background`, `text-muted-foreground`,
  `bg-primary`, `border`, `bg-chart-1` …). `primary` is the brand accent; `accent` is a
  hover surface.
- Type: `font-heading tracking-heading` for headings, `tracking-copy` for body text,
  `font-mono tracking-label` for uppercase labels and `font-mono` for numbers
  (add `tabular-nums` for figures).
- Shape: `rounded-sm` … `rounded-2xl` (all derived from `--radius`). `shadow-card` on resting
  surfaces (cards, frames, panels), `shadow-float` only on floating layers (popovers, menus,
  dialogs); everything else uses a border alone.
- Layout: `py-section` between sections, `px-gutter` for page edges, `max-w-page` for the
  content width.

## Originality

Never reproduce another library's or product's markup, copy or artwork (including
shadcnblocks, ReUI, Tailark, shadcn/studio and Vercel). Borrow principles only.

## Next.js

The Next.js version here is newer than most training data. Read
`apps/www/AGENTS.md` and the guides in `apps/www/node_modules/next/dist/docs/`
before writing Next.js code.
