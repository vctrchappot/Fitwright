import type { ComponentProps } from "react"
import { Navbar01 } from "@/registry/blocks/navbar-01/navbar-01"
import { Hero03 } from "@/registry/blocks/hero-03/hero-03"
import { Pricing02 } from "@/registry/blocks/pricing-02/pricing-02"
import { Testimonials02 } from "@/registry/blocks/testimonials-02/testimonials-02"
import { Faq01 } from "@/registry/blocks/faq-01/faq-01"
import { Cta02 } from "@/registry/blocks/cta-02/cta-02"
import { Footer01 } from "@/registry/blocks/footer-01/footer-01"

export type PricingPageProps = {
  navbar?: ComponentProps<typeof Navbar01>
  hero?: ComponentProps<typeof Hero03>
  pricing?: ComponentProps<typeof Pricing02>
  testimonial?: ComponentProps<typeof Testimonials02>
  faq?: ComponentProps<typeof Faq01>
  contact?: ComponentProps<typeof Cta02>
  footer?: ComponentProps<typeof Footer01>
}
export function PricingPage({
  navbar,
  hero,
  pricing,
  testimonial,
  faq,
  contact,
  footer,
}: PricingPageProps) {
  const links = [
    { label: "Plans", href: "#" + (pricing?.id ?? "plans") },
    { label: "Customer story", href: "#" + (testimonial?.id ?? "customer") },
    { label: "FAQ", href: "#" + (faq?.id ?? "faq") },
  ]
  const brand = { label: "Relayline", href: "#" + (hero?.id ?? "overview") }
  return (
    <>
      <Navbar01
        brand={brand}
        links={links}
        action={{
          label: "Contact sales",
          href: "#" + (contact?.id ?? "contact"),
        }}
        {...navbar}
      />
      <main>
        <Hero03 {...hero} />
        <Pricing02 attached {...pricing} />
        <Testimonials02 {...testimonial} />
        <Faq01 {...faq} />
        <Cta02 {...contact} />
      </main>
      <Footer01 brand={brand} links={links} {...footer} />
    </>
  )
}
