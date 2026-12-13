import type { ComponentProps } from "react"

import { Navbar01 } from "@/registry/blocks/navbar-01/navbar-01"
import { Hero02 } from "@/registry/blocks/hero-02/hero-02"
import { Stats01 } from "@/registry/blocks/stats-01/stats-01"
import { Bento01 } from "@/registry/blocks/bento-01/bento-01"
import { Faq01 } from "@/registry/blocks/faq-01/faq-01"
import { Cta01 } from "@/registry/blocks/cta-01/cta-01"
import { Footer01 } from "@/registry/blocks/footer-01/footer-01"

export type ServiceLandingProps = {
  brand?: ComponentProps<typeof Navbar01>["brand"]
  mark?: ComponentProps<typeof Navbar01>["mark"]
  navbar?: ComponentProps<typeof Navbar01>
  hero?: ComponentProps<typeof Hero02>
  stats?: ComponentProps<typeof Stats01>
  services?: ComponentProps<typeof Bento01>
  faq?: ComponentProps<typeof Faq01>
  cta?: ComponentProps<typeof Cta01>
  footer?: ComponentProps<typeof Footer01>
}

export function ServiceLanding({
  brand = { label: "Linden", href: "#studio" },
  mark = (
    <svg viewBox="0 0 32 32" className="size-7 fill-primary">
      <path d="M2 28V12L16 4v24h-5V13l-4 2v13zm17 0V5l11 7v16h-5V15l-6-4z" />
    </svg>
  ),
  navbar,
  hero,
  stats,
  services,
  faq,
  cta,
  footer,
}: ServiceLandingProps) {
  const links = [
    { label: "Studio", href: "#studio" },
    { label: "Services", href: "#services" },
    { label: "FAQ", href: "#faq" },
  ]
  return (
    <>
      <Navbar01
        brand={brand}
        mark={mark}
        links={links}
        action={{ label: "Contact us", href: "#contact" }}
        {...navbar}
      />
      <main>
        <Hero02 {...hero} />
        <Stats01 {...stats} />
        <Bento01 {...services} />
        <Faq01
          eyebrow="Working together"
          title="Before we begin"
          items={[
            {
              question: "When should we get in touch?",
              answer:
                "We can start with a site visit before you buy a property or review an existing brief. A rough budget and a few photographs are enough for the first conversation.",
            },
            {
              question: "Can you work with our builder?",
              answer:
                "Yes. We can coordinate with your builder from the first design review or help you compare proposals from local teams.",
            },
            {
              question: "How are design fees agreed?",
              answer:
                "After our initial meeting we send a proposal covering each stage, the drawings you will receive and the fee for that work.",
            },
          ]}
          {...faq}
        />
        <Cta01
          id="contact"
          title="Tell us about your project"
          description="Send us the location and a few lines about what you want to change."
          action={{
            label: "Email the studio",
            href: "mailto:studio@example.com",
          }}
          {...cta}
        />
      </main>
      <Footer01
        brand={brand}
        mark={mark}
        links={links}
        notice={`© ${brand.label}`}
        {...footer}
      />
    </>
  )
}
