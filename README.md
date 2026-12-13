<img src="assets/icon.svg" width="64" height="64" alt="">

# Fitwright

Blocks that fit together: a shadcn-compatible library for marketing sites and SaaS apps,
installed as source with the standard `shadcn` CLI.

## Develop

Requires Node 22.12+ and pnpm 12.

```bash
pnpm install
pnpm exec playwright install chromium --only-shell
pnpm dev      # build the registry and start the site on http://localhost:3000
pnpm check    # validate, typecheck, lint, build, run browser checks and test a fresh install
```

See [AGENTS.md](AGENTS.md) for the layout and the rules every block follows.

## Marketing blocks

Open `/` for the Relayline demo and `/specimen` for the token reference.
The customer names, marks and measurements are fictional. The preset selector and dark mode button belong to the preview. The installed navbar shows a configurable action in their place.

To try the block in a Base UI shadcn project, start this site locally and add
`"@fitwright": "http://localhost:3000/r/{name}.json"` to the project's
`components.json` under `registries`. Install a preset once for the layout
and type utilities, then add the hero.

```bash
pnpm dlx shadcn add @fitwright/preset-default
pnpm dlx shadcn add @fitwright/navbar-01 @fitwright/hero-01 @fitwright/logo-cloud-01
pnpm dlx shadcn add @fitwright/feature-grid-01 @fitwright/feature-split-01
```

```tsx
import { Hero01 } from "@/components/fitwright/hero-01/hero-01"

<Hero01
  primary={{ label: "Start monitoring", href: "/signup" }}
  secondary={{ label: "View demo", href: "/demo" }}
/>
```

Point both links at routes in your app. Set either action to `null` to hide it.
Use `readings` for three short sample labels, or pass `null` to hide them.
The artwork is decorative. Pass `artwork={null}` to remove it entirely.
Follow this page's single h1 with a `SectionShell` and a `SectionHeader`
(default h2). The shell uses a 12-column grid, so use `col-span-full`
for full-width children.

The blocks install individually. Set the navbar links to match the sections
you use. Its defaults point to `#hero`, `#method` and `#report`. Replace the logo
cloud through `logos`, the feature grid through `features`, and the split section
through `report` or a custom `media` element.

## Review the marketing blocks and specimen

Run `pnpm build && pnpm test:ui` to check the site without the fresh install.
Playwright starts the production build on port 4320 and stops it after the run.
Use `pnpm exec playwright show-report` to review the screenshots and axe results.

At 390, 768 and 1440 CSS pixels, Chromium captures each preset in light and
dark mode and scans both pages with axe. Missing panels,
horizontal page overflow and automated WCAG A/AA violations fail the check.
Review the full pages and individual blocks manually for visual changes. Each run replaces the
previous report and captures in `playwright-report/` and `test-results/`.
