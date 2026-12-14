// Keeps registry/registry.json `include` in step with the block folders.
// shadcn's `include` does not accept globs, so every folder must be listed.
//   node scripts/sync-registry.mjs          rewrite the include list
//   node scripts/sync-registry.mjs --check  fail if it is out of date
import { existsSync, readdirSync, readFileSync, writeFileSync } from "node:fs"
import { join } from "node:path"
import { fileURLToPath } from "node:url"

const registryDir = fileURLToPath(new URL("../registry/", import.meta.url))
const rootFile = join(registryDir, "registry.json")
const groups = ["themes", "blocks"]

const include = groups.flatMap((group) =>
  readdirSync(join(registryDir, group), { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => `${group}/${entry.name}/registry.json`)
    .filter((path) => existsSync(join(registryDir, path)))
    .sort()
)

const root = JSON.parse(readFileSync(rootFile, "utf8"))
const current = JSON.stringify(root.include ?? [])

if (current === JSON.stringify(include)) {
  console.log(`registry.json include is up to date (${include.length} files).`)
} else if (process.argv.includes("--check")) {
  console.error(
    "registry/registry.json `include` is out of date. Run `pnpm registry:sync`."
  )
  process.exit(1)
} else {
  root.include = include
  writeFileSync(rootFile, JSON.stringify(root, null, 2) + "\n")
  console.log(`Updated registry.json include (${include.length} files).`)
}
