<img src="assets/icon.svg" width="64" height="64" alt="">

# Fitwright

Blocks that fit together: a shadcn-compatible library for marketing sites and SaaS apps,
installed as source with the standard `shadcn` CLI.

[Browse blocks](https://fitwright.vercel.app/) · [Installation guide](https://fitwright.vercel.app/docs) · [Live demo](https://fitwright.vercel.app/demo)

## Develop

Requires Node 22.12+ and pnpm 12.

```bash
pnpm install
pnpm exec playwright install chromium --only-shell
pnpm dev      # build the registry and start the site on http://localhost:3000
pnpm check    # validate, typecheck, lint, build, run browser checks and test a fresh install
```

See [AGENTS.md](AGENTS.md) for the layout and the rules every block follows.

## Workspace settings

After installing a preset, run `pnpm dlx shadcn add @fitwright/settings`.
Render `Settings` with `form={{ initialValues, onSave }}` in a client component.
The handler receives a validated `SettingsValues` object. Reject the promise
on failure to keep the draft available for retry. Without a handler, changes
reset on reload. Install `@fitwright/settings-form-01` or `@fitwright/empty-state-01`
individually to use them in another layout.

## Dashboard

After installing a preset, run `pnpm dlx shadcn add @fitwright/dashboard`.
Render `Dashboard` and replace the example metrics, chart series and monitors
with your data. Supply ordered chart labels and one non-negative reading
per label for each series. The JSON report exports all monitors, including
rows hidden by the current search. Pass `monitors.state` as `loading` or
`error`, or supply an empty `monitors.rows` array for the first-use view.
The default export link appears only when rows are available. Override `header.actions` to change it.

## Account forms

Install a preset and run `pnpm dlx shadcn add @fitwright/sign-in-01 @fitwright/sign-up-01`.
Render `SignIn01` at `/signin` and `SignUp01` at `/signup`, or set `alternate` on each to
change the links. Both run locally in preview mode until you pass an `action`.

Supply a POST endpoint or React form action that accepts `email` and `password`.
Connect your authentication provider and handle validation and sessions in your app.
Set `error` for a form-level message, `recovery` for an optional sign-in reset link,
and `passwordRule` for the registration hint and minimum length (12 by default).

## Marketing blocks

Open `/blocks` to filter by category, or press ⌘K (Ctrl K) anywhere to search blocks, templates and docs.
Each `/blocks/<name>` page includes interactive previews, preset controls,
installation and usage examples, and a copyable agent prompt.
Visit `/templates` for complete pages, `/demo` for the Relayline example,
`/specimen` for all theme combinations and `/docs` for setup and guides.
Agents can use `/llms.txt`, `/catalog.json` and `/r/registry.json`.

Relayline, its customers, quotes, prices and measurements are examples.
Replace them before publishing. The four customer symbols are monochrome
adaptations of the supplied Logoipsum SVGs 387, 394, 442 and 399. They ship
in `customer-marks` and inherit their text colour in both modes.

In a Base UI shadcn project, merge this entry into `components.json` under
`registries`. Keep any existing registry entries.

```json
{
  "registries": {
    "@fitwright": "https://fitwright.vercel.app/r/{name}.json"
  }
}
```

For local development, use `http://localhost:3000/r/{name}.json` instead.
Install a preset once, then the template.

```bash
pnpm dlx shadcn add @fitwright/preset-default
pnpm dlx shadcn add @fitwright/saas-landing
```

```tsx
import { SaasLanding } from "@/components/fitwright/saas-landing/saas-landing"

export default function Page() {
  return <SaasLanding />
}
```

The template includes ten blocks. Each accepts its own typed props, which
you can also pass through the matching prop on `SaasLanding`. Point the
navbar and closing action at your signup route (default `/signup`). The
preview uses theme controls and a sample report link in their place.
In `pricing.plans`, supply full monthly and annual prices as display strings.
Each plan can include an `action` with a label, href and optional annualHref.

For a service business, install `@fitwright/service-landing` and render
`ServiceLanding`. Its seven blocks include a split hero, a stats strip and
a service grid. Replace the example studio details and set `cta.action.href`
to your contact address before publishing.

The studio hero includes an AI-generated rendering of the fictional Birch Court
project and a switchable drawing. Replace `hero.project` with your image, alt
text, drawing, title and view labels, or pass `hero.media` to replace the entire
figure. The sample AVIF ships in `courtyard.ts` without an external image host.

For a dedicated pricing page, install `@fitwright/pricing-page` and render
`PricingPage`. Set `pricing.tiers` to your usage ranges, full monthly and
annual prices, features and signup URLs. The defaults assume a `/signup`
route. Set `pricing.enquiryEmail` to send plan enquiries by email instead.
Replace the sample testimonial and `contact.action.href` before publishing.

For a product features page, pair `navbar-02` with `feature-grid-02`,
`bento-02` and `feature-split-02`. Their default section IDs match the
navigation links. Supply your own signup destination through `action.href`.

To install individual sections instead, choose the items you need.

```bash
pnpm dlx shadcn add @fitwright/navbar-01 @fitwright/hero-01 @fitwright/logo-cloud-01
pnpm dlx shadcn add @fitwright/feature-grid-01 @fitwright/feature-split-01
pnpm dlx shadcn add @fitwright/testimonials-01 @fitwright/pricing-01 @fitwright/faq-01
pnpm dlx shadcn add @fitwright/cta-01 @fitwright/footer-01
pnpm dlx shadcn add @fitwright/navbar-02 @fitwright/feature-grid-02 @fitwright/bento-02 @fitwright/feature-split-02
pnpm dlx shadcn add @fitwright/hero-03 @fitwright/pricing-02 @fitwright/testimonials-02 @fitwright/cta-02
pnpm dlx shadcn add @fitwright/hero-02 @fitwright/stats-01 @fitwright/bento-01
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
dark mode and scans the demo and specimen with axe. Site tests also check
the catalogue, docs, preview controls, copied commands and registry links. Missing panels,
horizontal page overflow and automated WCAG A/AA violations fail the check.
Review the full pages and individual blocks manually for visual changes. Each run replaces the
previous report and captures in `playwright-report/` and `test-results/`.
