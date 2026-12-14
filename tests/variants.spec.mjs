import { test, expect } from "@playwright/test"
import { presets } from "../registry/themes/presets.mjs"
import { audit, capture } from "./review.mjs"

const blocks = [
  "navbar-02",
  "feature-grid-02",
  "bento-02",
  "feature-split-02",
  "hero-04",
  "hero-05",
  "hero-06",
  "hero-07",
  "hero-08",
  "bento-03",
  "bento-04",
  "feature-split-03",
  "feature-tabs-01",
]

for (const mode of ["light", "dark"]) {
  for (const block of blocks) {
    test(`${block} ${mode}`, async ({ page }, info) => {
      await page.emulateMedia({ colorScheme: mode })
      for (const { name } of presets) {
        await page.goto(`/preview/${block}?preset=${name}`)
        if (block === "navbar-02") {
          const menu = page.getByRole("button", { name: "Menu" })
          const features = page.getByRole("link", { name: "Features" })
          if (page.viewportSize().width < 768) {
            await expect(features).toBeHidden()
            await menu.press("Enter")
            await page.keyboard.press("Tab")
            await expect(features).toBeFocused()
            await page.keyboard.press("Escape")
            await expect(menu).toBeFocused()
            await expect(menu).toHaveAttribute("aria-expanded", "false")
            await menu.click()
          }
          await expect(features).toBeVisible()
        }
        if (block === "feature-split-02") {
          const panel = page.locator('[aria-live="polite"]')
          const sample = panel.locator(':scope > [aria-hidden="false"]')
          await page.evaluate(() => document.fonts.ready.then(() => undefined))
          const height = await panel.evaluate((node) => node.offsetHeight)
          await expect(sample).toContainText("09:12 UTC")
          await page.getByRole("button", { name: "Monitoring" }).press("Space")
          await expect(sample).toContainText("backup gateway")
          await page.getByRole("button", { name: "Resolved" }).click()
          await expect(sample).toContainText("09:38 UTC")
          expect(await panel.evaluate((node) => node.offsetHeight)).toBe(height)
        }
        if (block === "feature-tabs-01") {
          const alerts = page.getByRole("tab", {
            name: /Alert the right person/,
          })
          await page.getByRole("tab", { name: /Check from everywhere/ }).focus()
          // shadcn's Tabs keeps Base UI horizontal, so arrows move left/right.
          await page.keyboard.press("ArrowRight")
          await expect(alerts).toBeFocused()
          await page.keyboard.press("Enter")
          await expect(alerts).toHaveAttribute("aria-selected", "true")
          await expect(
            page.getByRole("tabpanel", { name: /Alert the right person/ })
          ).toContainText("Jonas Keller")
        }
        await audit(page, info, block + "-" + name)
        await capture(info, block + "-" + name, page.locator("[data-preset]"))
      }
    })
  }
}
