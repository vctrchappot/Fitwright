import { catalog } from "@/lib/catalog"
import { presets } from "@/lib/presets"

export function GET(request: Request) {
  const url = new URL(request.url)
  url.host = request.headers.get("host") ?? url.host
  const { origin } = url
  return new Response(
    `# Fitwright

> Editable React 19 marketing, application and authentication blocks for Tailwind CSS v4 and shadcn Base UI.

## Setup
- [Installation and usage](${origin}/docs)
- [Machine-readable catalogue](${origin}/catalog.json)
- [Registry](${origin}/r/registry.json)
- Merge "@fitwright": "${origin}/r/{name}.json" into components.json under registries.
- Install a preset once before adding blocks. Review changes to fonts and global CSS.
- Use the existing shadcn CLI. Fitwright has no runtime package.
- Edit typed props first. Replace sample data, testimonials and links before publishing.

## Presets
${presets.map((p) => `- pnpm dlx shadcn add @fitwright/preset-${p.name} — ${p.description}`).join("\n")}

## Blocks and templates
${catalog.map((i) => `- [${i.name}](${origin}${i.path}) — ${i.description} [Registry item](${origin}${i.source})\n  ${i.command}`).join("\n")}

## Workspace settings
Install settings for the page, settings-form-01 for the form or empty-state-01 for a standalone prompt. Pass form.initialValues and form.onSave to Settings. Without a save handler, changes reset on reload.

## Dashboard
Install dashboard for the full monitoring workspace. Pass real data into metrics, chart and monitors. The sample export contains the entire monitor list. For a custom page, wrap page-header-01, kpi-row-01, chart-card-01 and data-table-01 in sidebar-01.

## Authentication
Use sign-in-01 and sign-up-01 on /signin and /signup. Without an action they only preview the interface. Provide a POST endpoint or React form action and handle authentication in your app.

## Composition
Use saas-landing for a software product, service-landing for a studio or pricing-page for a usage-based plan finder. For a features page, navbar-02 links to feature-grid-02, bento-02 and feature-split-02 by default. Replace the example contact address and figures. Place the navbar before main and the footer after it. Use one hero with an h1. Match the navigation and action hrefs to section IDs on the page.
`,
    { headers: { "Content-Type": "text/plain; charset=utf-8" } }
  )
}
