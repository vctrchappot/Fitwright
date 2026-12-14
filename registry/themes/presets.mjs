// Fitwright theme presets: the single source of truth for every token.
//
// `pnpm themes:build` turns this file into:
//   - registry/themes/preset-<name>/registry.json   installable with `shadcn add`
//   - apps/www/app/presets.css                       all presets, switched by data-preset
// and fails if a text/background pair misses WCAG AA contrast.
//
// Colour names follow shadcn's semantic variables so every shadcn primitive
// picks them up. `primary` is the brand accent; `accent` is shadcn's hover surface.

const sansFallback = "ui-sans-serif, system-ui, sans-serif"
const monoFallback =
  'ui-monospace, SFMono-Regular, Menlo, Consolas, "Liberation Mono", monospace'

/**
 * Fitwright tokens beyond shadcn's, exposed as Tailwind utilities through
 * `@theme inline`. The value is the runtime variable each one reads.
 *   tracking-heading → tracking-heading
 *   shadow-float     → shadow-float      (floating layers only: popovers, menus, dialogs)
 *   spacing-section  → py-section, gap-section …
 *   spacing-gutter   → px-gutter …
 *   container-page   → max-w-page
 */
export const fitwrightTokens = [
  "tracking-heading",
  "tracking-copy",
  "tracking-label",
  "shadow-float",
  "spacing-section",
  "spacing-gutter",
  "container-page",
]

/** Layout tokens every preset shares unless it overrides them. */
const layout = {
  "tracking-label": "0.06em",
  "spacing-section": "clamp(2.75rem, 1.75rem + 3.75vw, 5rem)",
  "spacing-gutter": "clamp(1.25rem, 0.5rem + 2.5vw, 2.5rem)",
  "container-page": "76rem",
}

export const presets = [
  {
    name: "default",
    title: "Fitwright default",
    description:
      "Inter and Geist Mono, cool graphite surfaces, ink buttons and iris charts, 8px radius. The preset every block is designed in first.",
    fonts: {
      // shadcn registry font items fill the --font-sans and --font-mono slots
      // in the user's layout. `site` is the variable the Fitwright site loads.
      sans: { item: "font-inter", site: "--font-inter", fallback: sansFallback },
      mono: {
        item: "font-geist-mono",
        site: "--font-geist-mono",
        fallback: monoFallback,
      },
    },
    tokens: {
      radius: "0.5rem",
      "tracking-heading": "-0.038em",
      "tracking-copy": "-0.01em",
      ...layout,
    },
    light: {
      background: "oklch(0.993 0.001 270)",
      foreground: "oklch(0.205 0.009 270)",
      card: "oklch(1 0 0)",
      "card-foreground": "oklch(0.205 0.009 270)",
      popover: "oklch(1 0 0)",
      "popover-foreground": "oklch(0.205 0.009 270)",
      primary: "oklch(0.245 0.012 270)",
      "primary-foreground": "oklch(1 0 0)",
      secondary: "oklch(0.959 0.004 270)",
      "secondary-foreground": "oklch(0.205 0.009 270)",
      muted: "oklch(0.972 0.003 270)",
      "muted-foreground": "oklch(0.486 0.016 270)",
      accent: "oklch(0.948 0.005 270)",
      "accent-foreground": "oklch(0.205 0.009 270)",
      destructive: "oklch(0.55 0.21 27)",
      border: "oklch(0.918 0.005 270)",
      input: "oklch(0.865 0.007 270)",
      ring: "oklch(0.54 0.125 275)",
      "chart-1": "oklch(0.51 0.138 275)",
      "chart-2": "oklch(0.502 0.096 165)",
      "chart-3": "oklch(0.408 0.073 256)",
      "chart-4": "oklch(0.757 0.076 281)",
      "chart-5": "oklch(0.636 0.099 226)",
      sidebar: "oklch(0.978 0.003 270)",
      "sidebar-foreground": "oklch(0.205 0.009 270)",
      "sidebar-primary": "oklch(0.245 0.012 270)",
      "sidebar-primary-foreground": "oklch(1 0 0)",
      "sidebar-accent": "oklch(0.931 0.008 270)",
      "sidebar-accent-foreground": "oklch(0.205 0.009 270)",
      "sidebar-border": "oklch(0.918 0.005 270)",
      "sidebar-ring": "oklch(0.54 0.125 275)",
      "shadow-float":
        "0 1px 2px oklch(0.2 0.01 286 / 0.06), 0 10px 28px -8px oklch(0.2 0.01 286 / 0.16)",
    },
    dark: {
      background: "oklch(0.158 0.006 270)",
      foreground: "oklch(0.957 0.003 270)",
      card: "oklch(0.196 0.007 270)",
      "card-foreground": "oklch(0.957 0.003 270)",
      popover: "oklch(0.232 0.009 270)",
      "popover-foreground": "oklch(0.957 0.003 270)",
      primary: "oklch(0.933 0.005 270)",
      "primary-foreground": "oklch(0.178 0.006 270)",
      secondary: "oklch(0.265 0.009 270)",
      "secondary-foreground": "oklch(0.957 0.003 270)",
      muted: "oklch(0.231 0.008 270)",
      "muted-foreground": "oklch(0.732 0.016 270)",
      accent: "oklch(0.286 0.011 270)",
      "accent-foreground": "oklch(0.957 0.003 270)",
      destructive: "oklch(0.7 0.17 22)",
      border: "oklch(0.298 0.009 270)",
      input: "oklch(0.371 0.012 270)",
      ring: "oklch(0.73 0.114 275)",
      "chart-1": "oklch(0.758 0.112 275)",
      "chart-2": "oklch(0.752 0.111 165)",
      "chart-3": "oklch(0.683 0.087 256)",
      "chart-4": "oklch(0.866 0.061 281)",
      "chart-5": "oklch(0.767 0.09 226)",
      sidebar: "oklch(0.177 0.006 270)",
      "sidebar-foreground": "oklch(0.957 0.003 270)",
      "sidebar-primary": "oklch(0.933 0.005 270)",
      "sidebar-primary-foreground": "oklch(0.178 0.006 270)",
      "sidebar-accent": "oklch(0.265 0.015 270)",
      "sidebar-accent-foreground": "oklch(0.957 0.003 270)",
      "sidebar-border": "oklch(0.298 0.009 270)",
      "sidebar-ring": "oklch(0.73 0.114 275)",
      "shadow-float":
        "0 1px 2px oklch(0 0 0 / 0.3), 0 12px 32px -8px oklch(0 0 0 / 0.55)",
    },
  },
  {
    name: "geist",
    title: "Geist Duo",
    description:
      "Geist Sans and Geist Mono, black and white, 6px radius, tighter headings.",
    fonts: {
      sans: { item: "font-geist", site: "--font-geist-sans", fallback: sansFallback },
      mono: {
        item: "font-geist-mono",
        site: "--font-geist-mono",
        fallback: monoFallback,
      },
    },
    tokens: {
      radius: "0.375rem",
      "tracking-heading": "-0.04em",
      "tracking-copy": "-0.008em",
      ...layout,
    },
    light: {
      background: "oklch(1 0 0)",
      foreground: "oklch(0.145 0 0)",
      card: "oklch(1 0 0)",
      "card-foreground": "oklch(0.145 0 0)",
      popover: "oklch(1 0 0)",
      "popover-foreground": "oklch(0.145 0 0)",
      primary: "oklch(0.145 0 0)",
      "primary-foreground": "oklch(0.99 0 0)",
      secondary: "oklch(0.96 0 0)",
      "secondary-foreground": "oklch(0.145 0 0)",
      muted: "oklch(0.96 0 0)",
      "muted-foreground": "oklch(0.48 0 0)",
      accent: "oklch(0.95 0 0)",
      "accent-foreground": "oklch(0.145 0 0)",
      destructive: "oklch(0.55 0.21 27)",
      border: "oklch(0.91 0 0)",
      input: "oklch(0.87 0 0)",
      ring: "oklch(0.45 0 0)",
      "chart-1": "oklch(0.145 0 0)",
      "chart-2": "oklch(0.4 0 0)",
      "chart-3": "oklch(0.58 0 0)",
      "chart-4": "oklch(0.74 0 0)",
      "chart-5": "oklch(0.87 0 0)",
      sidebar: "oklch(0.98 0 0)",
      "sidebar-foreground": "oklch(0.145 0 0)",
      "sidebar-primary": "oklch(0.145 0 0)",
      "sidebar-primary-foreground": "oklch(0.99 0 0)",
      "sidebar-accent": "oklch(0.94 0 0)",
      "sidebar-accent-foreground": "oklch(0.145 0 0)",
      "sidebar-border": "oklch(0.91 0 0)",
      "sidebar-ring": "oklch(0.45 0 0)",
      "shadow-float":
        "0 1px 2px oklch(0 0 0 / 0.05), 0 8px 24px -8px oklch(0 0 0 / 0.14)",
    },
    dark: {
      background: "oklch(0.1 0 0)",
      foreground: "oklch(0.985 0 0)",
      card: "oklch(0.14 0 0)",
      "card-foreground": "oklch(0.985 0 0)",
      popover: "oklch(0.16 0 0)",
      "popover-foreground": "oklch(0.985 0 0)",
      primary: "oklch(0.985 0 0)",
      "primary-foreground": "oklch(0.1 0 0)",
      secondary: "oklch(0.22 0 0)",
      "secondary-foreground": "oklch(0.985 0 0)",
      muted: "oklch(0.22 0 0)",
      "muted-foreground": "oklch(0.7 0 0)",
      accent: "oklch(0.23 0 0)",
      "accent-foreground": "oklch(0.985 0 0)",
      destructive: "oklch(0.7 0.17 22)",
      border: "oklch(1 0 0 / 12%)",
      input: "oklch(1 0 0 / 18%)",
      ring: "oklch(0.7 0 0)",
      "chart-1": "oklch(0.985 0 0)",
      "chart-2": "oklch(0.8 0 0)",
      "chart-3": "oklch(0.62 0 0)",
      "chart-4": "oklch(0.46 0 0)",
      "chart-5": "oklch(0.32 0 0)",
      sidebar: "oklch(0.12 0 0)",
      "sidebar-foreground": "oklch(0.985 0 0)",
      "sidebar-primary": "oklch(0.985 0 0)",
      "sidebar-primary-foreground": "oklch(0.1 0 0)",
      "sidebar-accent": "oklch(0.2 0 0)",
      "sidebar-accent-foreground": "oklch(0.985 0 0)",
      "sidebar-border": "oklch(1 0 0 / 12%)",
      "sidebar-ring": "oklch(0.7 0 0)",
      "shadow-float":
        "0 0 0 1px oklch(1 0 0 / 0.08), 0 12px 32px -8px oklch(0 0 0 / 0.7)",
    },
  },
  {
    name: "system",
    title: "System",
    description:
      "The device's own UI and monospace fonts, nothing downloaded. A native-style blue and 8px radius, for apps and internal tools.",
    fonts: {
      // No web fonts: the stacks replace the --font-sans/--font-mono slots.
      sans: {
        stack:
          'system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
      },
      mono: { stack: monoFallback },
    },
    tokens: {
      radius: "0.5rem",
      "tracking-heading": "-0.025em",
      "tracking-copy": "0em",
      ...layout,
    },
    light: {
      background: "oklch(1 0 0)",
      foreground: "oklch(0.2 0.004 265)",
      card: "oklch(1 0 0)",
      "card-foreground": "oklch(0.2 0.004 265)",
      popover: "oklch(1 0 0)",
      "popover-foreground": "oklch(0.2 0.004 265)",
      primary: "oklch(0.53 0.19 255)",
      "primary-foreground": "oklch(1 0 0)",
      secondary: "oklch(0.96 0.004 265)",
      "secondary-foreground": "oklch(0.2 0.004 265)",
      muted: "oklch(0.96 0.004 265)",
      "muted-foreground": "oklch(0.5 0.01 265)",
      accent: "oklch(0.95 0.005 265)",
      "accent-foreground": "oklch(0.2 0.004 265)",
      destructive: "oklch(0.54 0.21 25)",
      border: "oklch(0.9 0.005 265)",
      input: "oklch(0.86 0.006 265)",
      ring: "oklch(0.6 0.17 255)",
      "chart-1": "oklch(0.53 0.19 255)",
      "chart-2": "oklch(0.603 0.129 150)",
      "chart-3": "oklch(0.75 0.15 70)",
      "chart-4": "oklch(0.6 0.2 300)",
      "chart-5": "oklch(0.62 0.2 25)",
      sidebar: "oklch(0.97 0.004 265)",
      "sidebar-foreground": "oklch(0.2 0.004 265)",
      "sidebar-primary": "oklch(0.53 0.19 255)",
      "sidebar-primary-foreground": "oklch(1 0 0)",
      "sidebar-accent": "oklch(0.93 0.006 265)",
      "sidebar-accent-foreground": "oklch(0.2 0.004 265)",
      "sidebar-border": "oklch(0.9 0.005 265)",
      "sidebar-ring": "oklch(0.6 0.17 255)",
      "shadow-float":
        "0 0 0 0.5px oklch(0 0 0 / 0.08), 0 6px 20px -4px oklch(0 0 0 / 0.18)",
    },
    dark: {
      background: "oklch(0.18 0.003 265)",
      foreground: "oklch(0.97 0.002 265)",
      card: "oklch(0.22 0.004 265)",
      "card-foreground": "oklch(0.97 0.002 265)",
      popover: "oklch(0.25 0.004 265)",
      "popover-foreground": "oklch(0.97 0.002 265)",
      primary: "oklch(0.72 0.15 250)",
      "primary-foreground": "oklch(0.17 0.03 255)",
      secondary: "oklch(0.27 0.004 265)",
      "secondary-foreground": "oklch(0.97 0.002 265)",
      muted: "oklch(0.27 0.004 265)",
      "muted-foreground": "oklch(0.73 0.008 265)",
      accent: "oklch(0.29 0.005 265)",
      "accent-foreground": "oklch(0.97 0.002 265)",
      destructive: "oklch(0.7 0.18 25)",
      border: "oklch(1 0 0 / 12%)",
      input: "oklch(1 0 0 / 18%)",
      ring: "oklch(0.68 0.15 250)",
      "chart-1": "oklch(0.72 0.15 250)",
      "chart-2": "oklch(0.76 0.15 150)",
      "chart-3": "oklch(0.8 0.14 75)",
      "chart-4": "oklch(0.7 0.17 300)",
      "chart-5": "oklch(0.7 0.18 25)",
      sidebar: "oklch(0.2 0.003 265)",
      "sidebar-foreground": "oklch(0.97 0.002 265)",
      "sidebar-primary": "oklch(0.72 0.15 250)",
      "sidebar-primary-foreground": "oklch(0.17 0.03 255)",
      "sidebar-accent": "oklch(0.28 0.005 265)",
      "sidebar-accent-foreground": "oklch(0.97 0.002 265)",
      "sidebar-border": "oklch(1 0 0 / 12%)",
      "sidebar-ring": "oklch(0.68 0.15 250)",
      "shadow-float":
        "0 0 0 0.5px oklch(1 0 0 / 0.1), 0 10px 28px -6px oklch(0 0 0 / 0.6)",
    },
  },
]

/**
 * Pairs that must pass WCAG AA. Text pairs need 4.5:1, `ui` pairs (focus
 * rings and other non-text indicators) need 3:1.
 */
export const contrastPairs = [
  ["foreground", "background"],
  ["card-foreground", "card"],
  ["popover-foreground", "popover"],
  ["primary-foreground", "primary"],
  ["primary", "background"],
  ["secondary-foreground", "secondary"],
  ["muted-foreground", "background"],
  ["muted-foreground", "muted"],
  ["muted-foreground", "card"],
  ["accent-foreground", "accent"],
  ["destructive", "background"],
  ["sidebar-foreground", "sidebar"],
  ["sidebar-primary-foreground", "sidebar-primary"],
  ["sidebar-accent-foreground", "sidebar-accent"],
  ["ring", "background", "ui"],
  ["ring", "card", "ui"],
  ["chart-1", "card"],
  ["chart-1", "background", "ui"],
  ["chart-2", "card", "ui"],
]
