import { test, expect } from "@playwright/test"
import { presets } from "../registry/themes/presets.mjs"
import { audit, capture } from "./review.mjs"

for (const mode of ["light", "dark"]) {
  test(`studio ${mode}`, async ({ page }, info) => {
    await page.emulateMedia({ colorScheme: mode })
    for (const { name } of presets) {
      await page.goto(`/preview/service-landing?preset=${name}`)
      await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1)
      const project = page.locator("#studio figure")
      const photo = project.locator("img")
      await expect
        .poll(() => photo.evaluate((img) => img.naturalWidth))
        .toBeGreaterThan(0)
      const height = await project.evaluate((el) => el.offsetHeight)
      await project.getByRole("button", { name: "Drawing" }).press("Space")
      await expect(
        project.getByRole("img", { name: "Courtyard house model" })
      ).toBeVisible()
      expect(await project.evaluate((el) => el.offsetHeight)).toBe(height)
      await project.getByRole("button", { name: "Render" }).click()
      await expect(photo).toBeVisible()
      await audit(page, info, name)
      const edges = await page
        .locator('[data-slot="section-shell"] > div:last-child')
        .evaluateAll((nodes) =>
          nodes.map((node) => Math.round(node.getBoundingClientRect().left))
        )
      expect(edges).toHaveLength(7)
      expect(new Set(edges).size).toBe(1)
      await capture(info, name, page.locator("[data-preset]"))
    }
    await page.getByRole("link", { name: "Explore our services" }).click()
    await expect(page.locator("#services")).toBeInViewport()
    await page.getByRole("link", { name: "Contact us" }).click()
    await expect(page.locator("#contact")).toBeInViewport()
    await expect(
      page.getByRole("link", { name: "Email the studio" })
    ).toHaveAttribute("href", "mailto:studio@example.com")
  })
}

test("project view respects motion preferences", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" })
  await page.goto("/preview/service-landing")
  const panel = page.locator("#studio picture")
  await expect(panel).toHaveCSS("transition-property", "opacity")
  await expect(panel).toHaveCSS("transition-duration", "0.2s")
  await page.getByRole("button", { name: "Drawing" }).click()
  await expect(panel).toHaveCSS("opacity", "0")
  await page.emulateMedia({ reducedMotion: "reduce" })
  await expect(panel).toHaveCSS("transition-duration", "0s")
  await page.getByRole("button", { name: "Render" }).click()
  await expect(panel).toHaveCSS("opacity", "1")
})
