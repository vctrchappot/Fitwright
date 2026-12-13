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

## Review the specimen

Run `pnpm build && pnpm test:ui` to check the site without the fresh install.
Playwright starts the production build on port 4320 and stops it after the run.
Use `pnpm exec playwright show-report` to review the screenshots and axe results.

At 390, 768 and 1440 CSS pixels, Chromium captures each preset in light and
dark mode and scans the entire specimen page with axe. Missing panels,
horizontal page overflow and automated WCAG A/AA violations fail the check.
Review the 18 images manually for visual changes. Each run replaces the
previous report and captures in `playwright-report/` and `test-results/`.
