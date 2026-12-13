import { catalog } from "@/lib/catalog"
import { presets } from "@/lib/presets"

export const dynamic = "force-static"
export function GET() {
  return Response.json({ presets, items: catalog })
}
