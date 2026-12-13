import { defineConfig } from "@playwright/test"

const baseURL = "http://127.0.0.1:4320"

export default defineConfig({
  testDir: "./tests",
  reporter: [["list"], ["html", { open: "never" }]],
  webServer: {
    command: "pnpm --filter www start --hostname 127.0.0.1 --port 4320",
    url: baseURL,
  },
  use: {
    baseURL,
    reducedMotion: "reduce",
    screenshot: "only-on-failure",
  },
  projects: [390, 768, 1440].map((width) => ({
    name: String(width),
    use: { viewport: { width, height: 900 } },
  })),
})
