import hero04 from "@/registry/blocks/hero-04/registry.json"
import hero05 from "@/registry/blocks/hero-05/registry.json"
import hero06 from "@/registry/blocks/hero-06/registry.json"
import hero07 from "@/registry/blocks/hero-07/registry.json"
import hero08 from "@/registry/blocks/hero-08/registry.json"
import bento03 from "@/registry/blocks/bento-03/registry.json"
import bento04 from "@/registry/blocks/bento-04/registry.json"
import featureSplit03 from "@/registry/blocks/feature-split-03/registry.json"
import featureTabs01 from "@/registry/blocks/feature-tabs-01/registry.json"
import sidebar01 from "@/registry/blocks/sidebar-01/registry.json"
import pageHeader01 from "@/registry/blocks/page-header-01/registry.json"
import kpiRow01 from "@/registry/blocks/kpi-row-01/registry.json"
import chartCard01 from "@/registry/blocks/chart-card-01/registry.json"
import dataTable01 from "@/registry/blocks/data-table-01/registry.json"
import emptyState01 from "@/registry/blocks/empty-state-01/registry.json"
import settingsForm01 from "@/registry/blocks/settings-form-01/registry.json"
import settings from "@/registry/blocks/settings/registry.json"
import dashboard from "@/registry/blocks/dashboard/registry.json"
import signIn01 from "@/registry/blocks/sign-in-01/registry.json"
import signUp01 from "@/registry/blocks/sign-up-01/registry.json"
import navbar02 from "@/registry/blocks/navbar-02/registry.json"
import featureGrid02 from "@/registry/blocks/feature-grid-02/registry.json"
import bento02 from "@/registry/blocks/bento-02/registry.json"
import featureSplit02 from "@/registry/blocks/feature-split-02/registry.json"
import hero03 from "@/registry/blocks/hero-03/registry.json"
import pricing02 from "@/registry/blocks/pricing-02/registry.json"
import testimonials02 from "@/registry/blocks/testimonials-02/registry.json"
import cta02 from "@/registry/blocks/cta-02/registry.json"
import pricingPage from "@/registry/blocks/pricing-page/registry.json"
import hero02 from "@/registry/blocks/hero-02/registry.json"
import bento01 from "@/registry/blocks/bento-01/registry.json"
import stats01 from "@/registry/blocks/stats-01/registry.json"
import serviceLanding from "@/registry/blocks/service-landing/registry.json"
import hero from "@/registry/blocks/hero-01/registry.json"
import grid from "@/registry/blocks/feature-grid-01/registry.json"
import split from "@/registry/blocks/feature-split-01/registry.json"
import pricing from "@/registry/blocks/pricing-01/registry.json"
import faq from "@/registry/blocks/faq-01/registry.json"
import logos from "@/registry/blocks/logo-cloud-01/registry.json"
import stories from "@/registry/blocks/testimonials-01/registry.json"
import action from "@/registry/blocks/cta-01/registry.json"
import navbar from "@/registry/blocks/navbar-01/registry.json"
import footer from "@/registry/blocks/footer-01/registry.json"
import landing from "@/registry/blocks/saas-landing/registry.json"

type CatalogChunk = {
  items: {
    name: string
    title: string
    description: string
    registryDependencies?: string[]
    files: { path: string; target?: string }[]
  }[]
}

// Blocks added with the showcase layer. Shown with a "New" badge.
const fresh = new Set([
  "hero-04",
  "hero-05",
  "hero-06",
  "hero-07",
  "hero-08",
  "bento-03",
  "bento-04",
  "feature-split-03",
  "feature-tabs-01",
])

function entry(chunk: CatalogChunk, category: string, component: string) {
  const { name, title, description, files } = chunk.items[0]
  const registryDependencies = chunk.items[0].registryDependencies ?? []
  return {
    name,
    title,
    description,
    category,
    component,
    registryDependencies,
    files: files.map((file) => ({
      path: file.path,
      target: (file.target ?? file.path).replace(
        /^@components\//,
        "components/"
      ),
    })),
    isNew: fresh.has(name),
    path: `/blocks/${name}`,
    source: `/r/${name}.json`,
    command: `pnpm dlx shadcn add @fitwright/${name}`,
    usage: `import { ${component} } from "@/components/fitwright/${name}/${name}"\n\nexport default function Page() {\n  return <${component} />\n}`,
  }
}

export const blocks = [
  entry(hero04, "Hero", "Hero04"),
  entry(hero, "Hero", "Hero01"),
  entry(hero08, "Hero", "Hero08"),
  entry(signUp01, "Auth", "SignUp01"),
  entry(grid, "Features", "FeatureGrid01"),
  entry(bento03, "Features", "Bento03"),
  entry(featureTabs01, "Features", "FeatureTabs01"),
  entry(pricing, "Conversion", "Pricing01"),
  entry(signIn01, "Auth", "SignIn01"),
  entry(chartCard01, "Application", "ChartCard01"),
  entry(sidebar01, "Application", "Sidebar01"),
  entry(hero02, "Hero", "Hero02"),
  entry(bento01, "Features", "Bento01"),
  entry(stats01, "Social proof", "Stats01"),
  entry(hero03, "Hero", "Hero03"),
  entry(hero05, "Hero", "Hero05"),
  entry(hero06, "Hero", "Hero06"),
  entry(hero07, "Hero", "Hero07"),
  entry(pricing02, "Conversion", "Pricing02"),
  entry(testimonials02, "Social proof", "Testimonials02"),
  entry(navbar02, "Navigation", "Navbar02"),
  entry(pageHeader01, "Application", "PageHeader01"),
  entry(emptyState01, "Application", "EmptyState01"),
  entry(settingsForm01, "Application", "SettingsForm01"),
  entry(kpiRow01, "Application", "KpiRow01"),
  entry(dataTable01, "Application", "DataTable01"),
  entry(featureGrid02, "Features", "FeatureGrid02"),
  entry(bento02, "Features", "Bento02"),
  entry(featureSplit03, "Features", "FeatureSplit03"),
  entry(bento04, "Features", "Bento04"),
  entry(featureSplit02, "Features", "FeatureSplit02"),
  entry(cta02, "Conversion", "Cta02"),
  entry(split, "Features", "FeatureSplit01"),
  entry(stories, "Social proof", "Testimonials01"),
  entry(action, "Conversion", "Cta01"),
  entry(navbar, "Navigation", "Navbar01"),
  entry(logos, "Social proof", "LogoCloud01"),
  entry(faq, "Conversion", "Faq01"),
  entry(footer, "Navigation", "Footer01"),
]
export const template = entry(landing, "Template", "SaasLanding")
export const templates = [
  entry(dashboard, "Template", "Dashboard"),
  entry(settings, "Template", "Settings"),
  template,
  entry(pricingPage, "Template", "PricingPage"),
  entry(serviceLanding, "Template", "ServiceLanding"),
]
export const catalog = [...blocks, ...templates]

/** Categories in catalogue order, with the number of blocks in each. */
export const categories = [...new Set(blocks.map((b) => b.category))].map(
  (label) => ({
    label,
    count: blocks.filter((b) => b.category === label).length,
    slug: label.toLowerCase().replace(/\s+/g, "-"),
  })
)

export const packageManagers = {
  pnpm: "pnpm dlx shadcn add",
  npm: "npx shadcn@latest add",
  yarn: "yarn dlx shadcn add",
  bun: "bunx --bun shadcn add",
} as const
export type PackageManager = keyof typeof packageManagers
export type Item = typeof template
export const staticNames = catalog.map(({ name }) => ({ name }))
export const namespace = (origin: string) =>
  JSON.stringify(
    { registries: { "@fitwright": origin + "/r/{name}.json" } },
    null,
    2
  )
