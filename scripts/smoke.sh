#!/usr/bin/env bash
# Fresh-install smoke test.
#
# Creates a brand-new Next.js app the way a user would (shadcn init, npm),
# points it at the locally built registry, installs the smoke block with the
# standard `shadcn add`, renders it on the home page, then typechecks and builds.
#
#   pnpm smoke                 run it
#   SMOKE_KEEP=1 pnpm smoke    keep the temp app for inspection
#   SMOKE_PORT=4400 pnpm smoke use another local port
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
PORT="${SMOKE_PORT:-4319}"
SHADCN="$ROOT/node_modules/.bin/shadcn"
WORK="$(mktemp -d "${TMPDIR:-/tmp}/fitwright-smoke.XXXXXX")"
SERVER_PID=""

cleanup() {
  [[ -n "$SERVER_PID" ]] && kill "$SERVER_PID" 2>/dev/null || true
  if [[ "${SMOKE_KEEP:-}" == "1" ]]; then
    echo "Kept smoke app at $WORK/app"
  else
    rm -rf "$WORK"
  fi
}
trap cleanup EXIT

# The fresh app is a plain npm project, as most users' apps are. Drop the
# variables pnpm sets for scripts so shadcn does not pick pnpm for it.
fresh() { env -u npm_config_user_agent -u npm_execpath -u npm_node_execpath -u PNPM_SCRIPT_SRC_DIR "$@"; }

step() { printf '\n\033[1m==> %s\033[0m\n' "$1"; }

step "Build registry"
(cd "$ROOT" && pnpm -s registry:build)

step "Serve registry on http://localhost:$PORT/r/"
python3 -m http.server "$PORT" --bind 127.0.0.1 \
  --directory "$ROOT/apps/www/public" >/dev/null 2>&1 &
SERVER_PID=$!
for _ in $(seq 1 50); do
  curl -sf "http://localhost:$PORT/r/registry.json" >/dev/null && break
  sleep 0.1
done
curl -sf "http://localhost:$PORT/r/registry.json" >/dev/null \
  || { echo "Registry server did not start on port $PORT"; exit 1; }

step "Create a fresh Next.js app"
(cd "$WORK" && fresh "$SHADCN" init -t next -b base -d --no-monorepo -n app -y -s)
APP="$WORK/app"
rm -rf "$APP/.git"

step "Register the @fitwright namespace"
node -e '
  const fs = require("fs")
  const [file, port] = process.argv.slice(1)
  const config = JSON.parse(fs.readFileSync(file, "utf8"))
  config.registries = {
    ...config.registries,
    "@fitwright": `http://localhost:${port}/r/{name}.json`,
  }
  fs.writeFileSync(file, JSON.stringify(config, null, 2) + "\n")
' "$APP/components.json" "$PORT"

step "Install @fitwright/smoke-block"
(cd "$APP" && fresh "$SHADCN" add @fitwright/smoke-block -y)

step "Render it"
BLOCK_FILE="$(cd "$APP" && find . -path ./node_modules -prune -o -name 'smoke-block.tsx' -print | head -1)"
[[ -n "$BLOCK_FILE" ]] || { echo "smoke-block.tsx was not installed"; exit 1; }
IMPORT_PATH="@/${BLOCK_FILE#./}"
IMPORT_PATH="${IMPORT_PATH%.tsx}"
echo "Installed at $BLOCK_FILE"
cat > "$APP/app/page.tsx" <<EOF
import { SmokeBlock } from "$IMPORT_PATH"

export default function Page() {
  return <SmokeBlock />
}
EOF

step "Typecheck and build the fresh app"
(cd "$APP" && fresh npx tsc --noEmit && fresh npm run -s build)

step "Smoke test passed"
