import Link from "next/link"
import { Header } from "@/components/site/header"
import { Frame } from "@/components/site/frame"
import { templates } from "@/lib/catalog"

export const metadata = { title: "Templates · Fitwright" }
export default function Templates() {
  return (
    <>
      <Header />
      <main className="mx-auto max-w-page px-gutter py-14">
        <h1 className="font-heading text-5xl font-semibold tracking-heading">
          Templates
        </h1>
        {templates.map((template) => (
          <section
            key={template.name}
            className="grid items-center gap-6 border-b py-10 lg:grid-cols-[3fr_2fr] lg:gap-12 lg:py-14"
          >
            <div
              inert
              aria-hidden="true"
              className="gallery-canvas rounded-xl border p-6"
            >
              <Frame thumbnail name={template.name} title={template.title} />
            </div>
            <div>
              <h2 className="font-heading text-3xl font-semibold tracking-heading">
                {template.title}
              </h2>
              <p className="mt-4 leading-relaxed text-muted-foreground">
                {template.description}
              </p>
              <div className="mt-6 flex items-center gap-6 text-sm font-medium">
                <Link
                  href={template.path}
                  className="rounded-lg bg-primary px-4 py-3 text-primary-foreground"
                >
                  View template
                </Link>
                <Link
                  href={
                    template.name === "saas-landing"
                      ? "/demo"
                      : `/preview/${template.name}`
                  }
                  className="underline underline-offset-4"
                >
                  Open demo
                </Link>
              </div>
            </div>
          </section>
        ))}
      </main>
    </>
  )
}
