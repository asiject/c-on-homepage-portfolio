import { expect, test } from "@playwright/test"

test.describe("smoke", () => {
  test("homepage loads", async ({ page }) => {
    await page.goto("/")
    await expect(page).toHaveTitle(/C-ON|C ON|홈|Home/i)
    await expect(page.locator("body")).toBeVisible()
  })

  test("admin demo login reaches dashboard", async ({ page }) => {
    await page.goto("/admin")
    const demoButton = page.getByRole("button", { name: /데모 로그인/i })
    await expect(demoButton).toBeVisible({ timeout: 15_000 })
    await demoButton.click()
    await expect(page).toHaveURL(/\/admin\/dashboard/, { timeout: 15_000 })
  })
})
