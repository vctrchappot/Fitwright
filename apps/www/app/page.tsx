import { SmokeBlock } from "@/registry/blocks/smoke-block/smoke-block"

// Temporary home page: renders a registry block straight from source to prove
// the site compiles files outside apps/www. Replaced by the real site later.
export default function Page() {
  return (
    <main className="min-h-svh">
      <SmokeBlock />
    </main>
  )
}
