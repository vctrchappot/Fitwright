import { test, expect } from "@playwright/test"
import { presets } from "../registry/themes/presets.mjs"
import { audit, capture } from "./review.mjs"

for (const mode of ["light", "dark"]) {
  test(`studio ${mode}`, async ({ page }, info) => {
    await page.emulateMedia({ colorScheme: mode })
    for (const { name } of presets) {
      await page.goto(`/preview/service-landing?preset=${name}`)
      await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1)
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
