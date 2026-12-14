import { blocks } from "@/lib/catalog"
import { Header } from "@/components/site/header"
import { Gallery } from "@/components/site/gallery"
import { Blueprint } from "@/components/site/blueprint"

export const metadata = { title: "React blocks · Fitwright" }
export default function Home() {
  return (
    <>
      <Header />
      <main className="mx-auto max-w-page px-gutter pb-20">
        <div className="my-4 flex items-center justify-between border-b md:mb-8">
          <div className="py-9 md:py-10">
            <p className="mb-4 flex items-center gap-2 font-mono text-xs tracking-label text-primary uppercase">
              <span className="h-px w-6 bg-primary" /> {blocks.length} free
              blocks
            </p>
            <h1 className="font-heading text-4xl font-semibold tracking-heading sm:text-5xl lg:text-6xl">
              React blocks
            </h1>
            <p className="mt-4 max-w-lg leading-relaxed tracking-copy text-pretty text-muted-foreground sm:text-lg">
              Marketing sections and auth forms for React and shadcn/ui. Install
              the source, swap the content and make it yours.
            </p>
          </div>
          <Blueprint />
        </div>
        <Gallery items={blocks} />
      </main>
    </>
  )
}
