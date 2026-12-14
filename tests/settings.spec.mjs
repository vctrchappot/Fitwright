import { test, expect } from "@playwright/test"
import { presets } from "../registry/themes/presets.mjs"
import { audit, capture } from "./review.mjs"

for (const mode of ["light", "dark"]) {
  test(`settings ${mode}`, async ({ page }, info) => {
    await page.emulateMedia({ colorScheme: mode })
    const button = (name) => page.getByRole("button", { name, exact: true })
    const weekly = page.getByRole("switch", { name: "Weekly summary" })
    const save = button("Save changes")
    const email = page.getByLabel("Recipient email 1")
    for (const { name } of presets) {
      await page.goto(`/preview/settings?preset=${name}`)
      await expect(page.getByRole("heading", { level: 1 })).toHaveText(
        "Workspace settings"
      )
      await audit(page, info, name)
      await capture(info, name, page.locator("[data-preset]"))
      await expect(save).toBeDisabled()
      await weekly.press("Space")
      await expect(weekly).toBeChecked()
      await button("Discard").click()
      await expect(weekly).not.toBeChecked()
      await button("Add recipient").click()
      await expect(email).toBeFocused()
      await email.fill("invalid")
      await save.click()
      await expect(email).toBeFocused()
      await email.fill("MAYA@example.com")
      await expect(
        page.getByText("Enter a different address for each recipient.")
      ).toBeVisible()
      await expect(save).toBeDisabled()
      await email.fill("ops@example.com")
      await save.click()
      await expect(
        page.getByText("Changes applied to this preview.")
      ).toBeVisible()
      await audit(page, info, name + "-saved")
      await button("Remove recipient 1").click()
      await expect(page.getByText("No additional recipients")).toBeVisible()
      await button("Discard").click()
      await expect(email).toHaveValue("ops@example.com")
    }
    await page.reload()
    await expect(page.getByText("No additional recipients")).toBeVisible()
  })
}
