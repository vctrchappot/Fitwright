#!/usr/bin/env bash
# Fresh-install smoke test.
#
# Creates a brand-new Next.js app the way a user would (shadcn init, npm),
# points it at the locally built registry, installs the default preset and the
# SaaS landing page with the standard `shadcn add`, renders it, typechecks and builds,
# then switches preset twice and builds again.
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

CSS_FILE="$APP/app/globals.css"
LAYOUT_FILE="$APP/app/layout.tsx"

# expect <file> <fixed string> <what it proves>
expect() {
  grep -qF -- "$2" "$1" || { echo "✖ $3: '$2' not found in ${1#$APP/}"; exit 1; }
  echo "✔ $3"
}
reject() {
  ! grep -qF -- "$2" "$1" || { echo "✖ $3: '$2' still in ${1#$APP/}"; exit 1; }
  echo "✔ $3"
}

step "Install @fitwright/preset-default"
(cd "$APP" && fresh "$SHADCN" add @fitwright/preset-default -y)
expect "$CSS_FILE" "--radius: 0.625rem" "default radius written"
expect "$CSS_FILE" "--tracking-heading: -0.038em" "Fitwright tokens written"
expect "$CSS_FILE" "--tracking-copy: -0.01em" "body tracking written"
expect "$CSS_FILE" "--tracking-label: 0.06em" "label tracking written"
expect "$CSS_FILE" "--spacing-section: var(--spacing-section)" "tokens mapped to Tailwind"
expect "$LAYOUT_FILE" "Inter(" "Inter loaded in layout"
expect "$LAYOUT_FILE" "Geist_Mono(" "Geist Mono loaded in layout"
expect "$LAYOUT_FILE" '"font-sans"' "html uses the sans font"
reject "$LAYOUT_FILE" '"font-mono"' "html does not use the mono font"

step "Install @fitwright/saas-landing with all ten blocks"
(cd "$APP" && fresh "$SHADCN" add @fitwright/saas-landing -y)
for block in logo-cloud-01 testimonials-01; do
  expect "$APP/components/fitwright/$block/$block.tsx" "@/components/fitwright/customer-marks/customer-marks" "shared marks installed for $block"
done

step "Install the service page alongside the SaaS template"
(cd "$APP" && fresh "$SHADCN" add @fitwright/service-landing -y)
expect "$APP/components/fitwright/hero-02/courtyard.ts" "data:image/avif;base64," "studio rendering installed locally"
mkdir -p "$APP/app/studio"
cat > "$APP/app/studio/page.tsx" <<'EOF'
import { ServiceLanding } from "@/components/fitwright/service-landing/service-landing"

export default function Page() {
  return <ServiceLanding />
}
EOF

step "Install the pricing page"
(cd "$APP" && fresh "$SHADCN" add @fitwright/pricing-page -y)
mkdir -p "$APP/app/pricing"
cat > "$APP/app/pricing/page.tsx" <<'EOF'
import { PricingPage } from "@/components/fitwright/pricing-page/pricing-page"

export default function Page() {
  return <PricingPage />
}
EOF

step "Install and compose the alternate marketing blocks"
(cd "$APP" && fresh "$SHADCN" add @fitwright/navbar-02 @fitwright/feature-grid-02 @fitwright/bento-02 @fitwright/feature-split-02 -y)
mkdir -p "$APP/app/features"
cat > "$APP/app/features/page.tsx" <<'EOF'
import { Navbar02 } from "@/components/fitwright/navbar-02/navbar-02"
import { FeatureGrid02 } from "@/components/fitwright/feature-grid-02/feature-grid-02"
import { Bento02 } from "@/components/fitwright/bento-02/bento-02"
import { FeatureSplit02 } from "@/components/fitwright/feature-split-02/feature-split-02"

export default function Page() {
  return <><Navbar02 /><main><FeatureGrid02 /><Bento02 /><FeatureSplit02 /></main></>
}
EOF

step "Install the showcase heroes and their shared frame, backdrop and micro UI"
(cd "$APP" && fresh "$SHADCN" add @fitwright/hero-04 @fitwright/hero-05 @fitwright/hero-06 @fitwright/hero-07 @fitwright/hero-08 -y)
expect "$APP/components/fitwright/hero-04/hero-04.tsx" "@/components/fitwright/micro-ui/micro-ui" "micro UI import rewritten"
mkdir -p "$APP/app/heroes"
cat > "$APP/app/heroes/page.tsx" <<'EOF'
import { Hero04 } from "@/components/fitwright/hero-04/hero-04"
import { Hero05 } from "@/components/fitwright/hero-05/hero-05"
import { Hero06 } from "@/components/fitwright/hero-06/hero-06"
import { Hero07 } from "@/components/fitwright/hero-07/hero-07"
import { Hero08 } from "@/components/fitwright/hero-08/hero-08"

export default function Page() {
  return <main><Hero04 /><Hero05 /><Hero06 /><Hero07 /><Hero08 /></main>
}
EOF

step "Install the showcase feature blocks with the shadcn tabs primitive"
(cd "$APP" && fresh "$SHADCN" add @fitwright/bento-03 @fitwright/bento-04 @fitwright/feature-split-03 @fitwright/feature-tabs-01 -y)
expect "$APP/components/fitwright/feature-tabs-01/feature-tabs-01.tsx" "@/components/fitwright/product-frame/product-frame" "product frame import rewritten"
mkdir -p "$APP/app/product"
cat > "$APP/app/product/page.tsx" <<'EOF'
import { Bento03 } from "@/components/fitwright/bento-03/bento-03"
import { Bento04 } from "@/components/fitwright/bento-04/bento-04"
import { FeatureSplit03 } from "@/components/fitwright/feature-split-03/feature-split-03"
import { FeatureTabs01 } from "@/components/fitwright/feature-tabs-01/feature-tabs-01"

export default function Page() {
  return <main><FeatureTabs01 /><Bento03 /><FeatureSplit03 /><Bento04 /></main>
}
EOF

step "Install both account forms with their shared fields"
(cd "$APP" && fresh "$SHADCN" add @fitwright/sign-in-01 @fitwright/sign-up-01 -y)
mkdir -p "$APP/app/signin" "$APP/app/signup"
cat > "$APP/app/signin/page.tsx" <<'EOF'
import { SignIn01 } from "@/components/fitwright/sign-in-01/sign-in-01"

export default function Page() {
  return <SignIn01 />
}
EOF
cat > "$APP/app/signup/page.tsx" <<'EOF'
import { SignUp01 } from "@/components/fitwright/sign-up-01/sign-up-01"

export default function Page() {
  return <SignUp01 />
}
EOF

step "Install the dashboard and its five application blocks"
(cd "$APP" && fresh "$SHADCN" add @fitwright/dashboard -y)
mkdir -p "$APP/app/dashboard"
cat > "$APP/app/dashboard/page.tsx" <<'EOF'
import { Dashboard } from "@/components/fitwright/dashboard/dashboard"

export default function Page() {
  return <Dashboard />
}
EOF

step "Install workspace settings and its nested empty state"
(cd "$APP" && fresh "$SHADCN" add @fitwright/settings -y)
expect "$APP/components/fitwright/settings-form-01/settings-form-01.tsx" "@/components/fitwright/empty-state-01/empty-state-01" "empty state import rewritten"
mkdir -p "$APP/app/settings"
cat > "$APP/app/settings/page.tsx" <<'EOF'
import { Settings } from "@/components/fitwright/settings/settings"

export default function Page() {
  return <Settings />
}
EOF

step "Render it"
BLOCK_FILE="$APP/components/fitwright/hero-01/hero-01.tsx"
expect "$BLOCK_FILE" "@/components/fitwright/section-shell/section-shell" "section shell import rewritten"
expect "$BLOCK_FILE" "@/components/fitwright/section-header/section-header" "section header import rewritten"
cat > "$APP/app/page.tsx" <<EOF
import { SaasLanding } from "@/components/fitwright/saas-landing/saas-landing"

export default function Page() {
  return <SaasLanding />
}
EOF

step "Typecheck and build the fresh app"
(cd "$APP" && fresh npx tsc --noEmit && fresh npm run -s build)

step "Switch to @fitwright/preset-geist"
(cd "$APP" && fresh "$SHADCN" add @fitwright/preset-geist -y --overwrite)
expect "$CSS_FILE" "--radius: 0.375rem" "Geist radius replaces default"
reject "$CSS_FILE" "--radius: 0.625rem" "default radius removed"
expect "$CSS_FILE" "--tracking-heading: -0.04em" "Geist heading tracking"
expect "$LAYOUT_FILE" "Geist_Mono(" "Geist Mono loaded in layout"
reject "$LAYOUT_FILE" "Inter(" "Inter removed from layout"
expect "$LAYOUT_FILE" '"font-sans"' "html still uses the sans font"

step "Switch to @fitwright/preset-system"
(cd "$APP" && fresh "$SHADCN" add @fitwright/preset-system -y --overwrite)
expect "$CSS_FILE" "--radius: 0.5rem" "System radius replaces Geist"
expect "$CSS_FILE" "--font-sans: system-ui" "system font stack in the sans slot"

step "Build again after switching presets"
(cd "$APP" && fresh npm run -s build)

step "Smoke test passed"
