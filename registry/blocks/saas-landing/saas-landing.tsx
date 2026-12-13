import type { ComponentProps } from "react"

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

export type SaasLandingProps = {
  navbar?: ComponentProps<typeof Navbar01>
  hero?: ComponentProps<typeof Hero01>
  customers?: ComponentProps<typeof LogoCloud01>
  features?: ComponentProps<typeof FeatureGrid01>
  report?: ComponentProps<typeof FeatureSplit01>
  testimonials?: ComponentProps<typeof Testimonials01>
  pricing?: ComponentProps<typeof Pricing01>
  faq?: ComponentProps<typeof Faq01>
  cta?: ComponentProps<typeof Cta01>
  footer?: ComponentProps<typeof Footer01>
}

export function SaasLanding(props: SaasLandingProps) {
  return (
    <>
      <Navbar01
        id="navigation"
        links={[
          { label: "How it works", href: "#method" },
          { label: "Pricing", href: "#pricing" },
          { label: "FAQ", href: "#faq" },
        ]}
        {...props.navbar}
      />
      <main>
        <Hero01
          primary={{ label: "View sample report", href: "#report" }}
          secondary={{ label: "See pricing", href: "#pricing" }}
          {...props.hero}
        />
        <LogoCloud01 id="customers" {...props.customers} />
        <FeatureGrid01 {...props.features} />
        <FeatureSplit01 {...props.report} />
        <Testimonials01 {...props.testimonials} />
        <Pricing01 {...props.pricing} />
        <Faq01 {...props.faq} />
        <Cta01 {...props.cta} />
      </main>
      <Footer01 {...props.footer} />
    </>
  )
}
