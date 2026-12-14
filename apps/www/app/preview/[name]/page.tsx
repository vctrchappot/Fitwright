import { notFound } from "next/navigation"

import { Hero04 } from "@/registry/blocks/hero-04/hero-04"
import { Hero05 } from "@/registry/blocks/hero-05/hero-05"
import { Hero06 } from "@/registry/blocks/hero-06/hero-06"
import { Hero07 } from "@/registry/blocks/hero-07/hero-07"
import { Hero08 } from "@/registry/blocks/hero-08/hero-08"
import { Bento03 } from "@/registry/blocks/bento-03/bento-03"
import { Bento04 } from "@/registry/blocks/bento-04/bento-04"
import { FeatureSplit03 } from "@/registry/blocks/feature-split-03/feature-split-03"
import { FeatureTabs01 } from "@/registry/blocks/feature-tabs-01/feature-tabs-01"
import { Sidebar01 } from "@/registry/blocks/sidebar-01/sidebar-01"
import { PageHeader01 } from "@/registry/blocks/page-header-01/page-header-01"
import { KpiRow01 } from "@/registry/blocks/kpi-row-01/kpi-row-01"
import { ChartCard01 } from "@/registry/blocks/chart-card-01/chart-card-01"
import { DataTable01 } from "@/registry/blocks/data-table-01/data-table-01"
import { EmptyState01 } from "@/registry/blocks/empty-state-01/empty-state-01"
import { SettingsForm01 } from "@/registry/blocks/settings-form-01/settings-form-01"
import { Settings } from "@/registry/blocks/settings/settings"
import { Dashboard } from "@/registry/blocks/dashboard/dashboard"
import { SignIn01 } from "@/registry/blocks/sign-in-01/sign-in-01"
import { SignUp01 } from "@/registry/blocks/sign-up-01/sign-up-01"
import { Navbar02 } from "@/registry/blocks/navbar-02/navbar-02"
import { FeatureGrid02 } from "@/registry/blocks/feature-grid-02/feature-grid-02"
import { Bento02 } from "@/registry/blocks/bento-02/bento-02"
import { FeatureSplit02 } from "@/registry/blocks/feature-split-02/feature-split-02"
import { Hero03 } from "@/registry/blocks/hero-03/hero-03"
import { Pricing02 } from "@/registry/blocks/pricing-02/pricing-02"
import { Testimonials02 } from "@/registry/blocks/testimonials-02/testimonials-02"
import { Cta02 } from "@/registry/blocks/cta-02/cta-02"
import { PricingPage } from "@/registry/blocks/pricing-page/pricing-page"
import { Hero02 } from "@/registry/blocks/hero-02/hero-02"
import { Bento01 } from "@/registry/blocks/bento-01/bento-01"
import { Stats01 } from "@/registry/blocks/stats-01/stats-01"
import { ServiceLanding } from "@/registry/blocks/service-landing/service-landing"
import { Navbar01 } from "@/registry/blocks/navbar-01/navbar-01"
import { Hero01 } from "@/registry/blocks/hero-01/hero-01"
import { LogoCloud01 } from "@/registry/blocks/logo-cloud-01/logo-cloud-01"
import { FeatureGrid01 } from "@/registry/blocks/feature-grid-01/feature-grid-01"
import { FeatureSplit01 } from "@/registry/blocks/feature-split-01/feature-split-01"
import { Testimonials01 } from "@/registry/blocks/testimonials-01/testimonials-01"
import { Pricing01 } from "@/registry/blocks/pricing-01/pricing-01"
import { Faq01 } from "@/registry/blocks/faq-01/faq-01"
import { Cta01 } from "@/registry/blocks/cta-01/cta-01"
import { Footer01 } from "@/registry/blocks/footer-01/footer-01"
import { SaasLanding } from "@/registry/blocks/saas-landing/saas-landing"
import { presets } from "@/lib/presets"

export const metadata = { robots: { index: false } }

const examples = new Map([
  ["settings", <Settings key="settings" />],
  ["settings-form-01", <SettingsForm01 key="settings-form-01" />],
  ["chart-card-01", <ChartCard01 key="chart-card-01" />],
  ["kpi-row-01", <KpiRow01 key="kpi-row-01" />],
  ["page-header-01", <PageHeader01 key="page-header-01" />],
  [
    "sidebar-01",
    <Sidebar01 key="nav-app">
      <PageHeader01 />
      <KpiRow01 />
      <ChartCard01 />
      <DataTable01 />
    </Sidebar01>,
  ],
  [
    "hero-02",
    <Hero02
      key="studio"
      action={{
        label: "Explore our services",
        href: "/preview/service-landing#services",
      }}
    />,
  ],
  [
    "navbar-02",
    <Navbar02
      key="navbar-02"
      brand={{ label: "Relayline", href: "/demo" }}
      links={[
        { label: "Features", href: "/preview/feature-grid-02" },
        { label: "Coverage", href: "/preview/bento-02" },
        { label: "Updates", href: "/preview/feature-split-02" },
      ]}
      action={{ label: "Pricing", href: "/preview/pricing-page" }}
    />,
  ],
  ["feature-grid-02", <FeatureGrid02 key="feature-grid-02" />],
  ["bento-02", <Bento02 key="bento-02" />],
  ["feature-split-02", <FeatureSplit02 key="feature-split-02" />],
  ["hero-03", <Hero03 key="hero-03" />],
  [
    "hero-04",
    <Hero04
      key="hero-04"
      announcement={{
        badge: "New",
        label: "Status pages for every team",
        href: "/preview/feature-split-02",
      }}
      primary={{ label: "Start free trial", href: "/preview/sign-up-01" }}
      secondary={{ label: "See the dashboard", href: "/preview/dashboard" }}
    />,
  ],
  ["hero-05", <Hero05 key="hero-05" />],
  ["bento-03", <Bento03 key="bento-03" />],
  ["bento-04", <Bento04 key="bento-04" />],
  ["feature-split-03", <FeatureSplit03 key="feature-split-03" />],
  ["feature-tabs-01", <FeatureTabs01 key="feature-tabs-01" />],
  [
    "hero-06",
    <Hero06
      key="hero-06"
      primary={{ label: "Get started", href: "/docs" }}
      secondary={{ label: "Read the docs", href: "/docs" }}
    />,
  ],
  ["hero-07", <Hero07 key="hero-07" />],
  [
    "hero-08",
    <Hero08
      key="hero-08"
      primary={{ label: "Start free trial", href: "/preview/sign-up-01" }}
      secondary={{ label: "See the dashboard", href: "/preview/dashboard" }}
    />,
  ],
  [
    "pricing-02",
    <Pricing02 key="pricing-02" enquiryEmail="sales@example.com" />,
  ],
  ["testimonials-02", <Testimonials02 key="testimonials-02" />],
  ["cta-02", <Cta02 key="cta-02" />],
  [
    "pricing-page",
    <PricingPage
      key="pricing-page"
      pricing={{ enquiryEmail: "sales@example.com" }}
    />,
  ],
  ["bento-01", <Bento01 key="services" />],
  ["stats-01", <Stats01 key="stats" />],
  ["service-landing", <ServiceLanding key="service" />],
  [
    "navbar-01",
    <Navbar01
      key="nav"
      brand={{ label: "Relayline", href: "/demo" }}
      links={[
        { label: "How it works", href: "/demo#method" },
        { label: "Pricing", href: "/demo#pricing" },
        { label: "FAQ", href: "/demo#faq" },
      ]}
      action={{ label: "View demo", href: "/demo" }}
    />,
  ],
  [
    "hero-01",
    <Hero01
      key="hero"
      primary={{ label: "View sample report", href: "/demo#report" }}
      secondary={{ label: "See pricing", href: "/demo#pricing" }}
    />,
  ],
  ["logo-cloud-01", <LogoCloud01 key="logos" />],
  ["feature-grid-01", <FeatureGrid01 key="grid" />],
  ["feature-split-01", <FeatureSplit01 key="split" />],
  ["testimonials-01", <Testimonials01 key="stories" />],
  ["pricing-01", <Pricing01 key="pricing" />],
  ["faq-01", <Faq01 key="faq" />],
  [
    "cta-01",
    <Cta01 key="cta" action={{ label: "View demo", href: "/demo" }} />,
  ],
  [
    "footer-01",
    <Footer01
      key="footer"
      brand={{ label: "Relayline", href: "/demo" }}
      links={[
        { label: "How it works", href: "/demo#method" },
        { label: "Pricing", href: "/demo#pricing" },
        { label: "FAQ", href: "/demo#faq" },
      ]}
    />,
  ],
  [
    "saas-landing",
    <SaasLanding
      key="landing"
      navbar={{
        brand: { label: "Relayline", href: "#hero" },
        action: { label: "See pricing", href: "#pricing" },
      }}
      footer={{ brand: { label: "Relayline", href: "#hero" } }}
      cta={{
        title: "See a check in action",
        description: "Compare response times across four regions.",
        action: { label: "View sample report", href: "#report" },
      }}
    />,
  ],
])

export default async function Example({
  params,
  searchParams,
}: {
  params: Promise<{ name: string }>
  searchParams: Promise<{ preset?: string; state?: string }>
}) {
  const { name } = await params
  const { preset, state } = await searchParams
  const theme = presets.find((p) => p.name === preset)?.name ?? "default"
  const tableProps =
    state === "empty"
      ? { rows: [] }
      : state === "error" || state === "loading"
        ? { state: state as "error" | "loading" }
        : {}
  const example =
    name === "empty-state-01" ? (
      <EmptyState01
        action={
          <a
            className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:underline"
            href={`/preview/settings?preset=${theme}#recipients`}
          >
            Manage recipients
          </a>
        }
      />
    ) : name === "dashboard" ? (
      <Dashboard monitors={tableProps} />
    ) : name === "data-table-01" ? (
      <DataTable01 {...tableProps} />
    ) : name === "sign-in-01" ? (
      <SignIn01
        alternate={{
          label: "Create an account",
          href: `/preview/sign-up-01?preset=${theme}`,
        }}
      />
    ) : name === "sign-up-01" ? (
      <SignUp01
        alternate={{
          label: "Sign in",
          href: `/preview/sign-in-01?preset=${theme}`,
        }}
      />
    ) : (
      examples.get(name)
    )
  if (!example) notFound()
  return <div data-preset={theme}>{example}</div>
}
