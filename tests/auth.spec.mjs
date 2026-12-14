import { test, expect } from "@playwright/test"
import { presets } from "../registry/themes/presets.mjs"
import { audit, capture } from "./review.mjs"

for (const mode of ["light", "dark"]) {
  test(`account forms ${mode}`, async ({ page }, info) => {
    await page.emulateMedia({ colorScheme: mode })
    const writes = []
    page.on("request", (request) => {
      if (request.method() !== "GET") writes.push(request.method())
    })
    for (const { name } of presets) {
      await page.goto(`/preview/sign-in-01?preset=${name}`)
      for (const register of [false, true]) {
        const block = register ? "sign-up-01" : "sign-in-01"
        await expect(page).toHaveURL(
          new RegExp(block + "\\?preset=" + name + "$")
        )
        const form = page.getByRole("form")
        const email = page.getByLabel("Email address", { exact: true })
        const password = page.getByLabel("Password", { exact: true })
        const submit = form.getByRole("button", {
          name: register ? "Create account" : "Sign in",
          exact: true,
        })
        await audit(page, info, block + "-" + name)
        await capture(info, block + "-" + name, page.locator("[data-preset]"))
        await submit.click()
        await expect(email).toBeFocused()
        await email.fill("preview@example.com")
        await password.fill("test")
        if (register) {
          await submit.click()
          await expect(password).toBeFocused()
          await password.fill("sample preview only")
        }
        await form.getByRole("button", { name: "Show password" }).press("Space")
        await expect(password).toHaveAttribute("type", "text")
        await submit.click()
        await expect(page.getByRole("status")).toContainText(
          "No details were sent"
        )
        await expect(password).toHaveAttribute("type", "password")
        await expect(password).toHaveValue("")
        await expect(email).toHaveValue("")
        await page
          .getByRole("link", {
            name: register ? "Sign in" : "Create an account",
          })
          .click()
      }
      await expect(page).toHaveURL(
        new RegExp("sign-in-01\\?preset=" + name + "$")
      )
    }
    expect(writes).toEqual([])
  })
}
