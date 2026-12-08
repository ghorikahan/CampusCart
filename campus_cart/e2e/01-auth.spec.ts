import { test, expect } from "@playwright/test";
import { resetAndSeedTestDb } from "./helpers";

test.describe("Authentication (Register & Login)", () => {
  test.beforeAll(async () => {
    await resetAndSeedTestDb();
  });

  test.beforeEach(async ({ context }) => {
    await context.clearCookies();
    await resetAndSeedTestDb();
  });

  test("should register a new student user and redirect to dashboard", async ({ page }) => {
    const timestamp = Date.now();
    const uniqueEmail = `student_${timestamp}@campus.edu`;

    await page.goto("/register");
    await expect(page.locator("h1")).toContainText(/Join CampusCart|register|create/i);

    await page.fill('input[name="name"]', "Test Student");
    await page.fill('input[name="email"]', uniqueEmail);
    await page.fill('input[name="password"]', "password123");
    await page.fill('input[name="confirmPassword"]', "password123");

    await page
      .locator("form")
      .filter({ has: page.locator('input[name="confirmPassword"]') })
      .locator('button[type="submit"]')
      .click();

    // Should redirect to dashboard or away from register
    await page.waitForURL("**/dashboard", { timeout: 15000 });
    await expect(page).toHaveURL(/\/dashboard/);
  });

  test("should successfully login with existing credentials", async ({ page }) => {
    await page.goto("/login");
    await expect(page.locator("h1")).toContainText(/Welcome back|sign in|log in/i);

    await page.fill('input[name="email"]', "seller@campus.edu");
    await page.fill('input[name="password"]', "password123");

    await page
      .locator("form")
      .filter({ has: page.locator('input[name="password"]') })
      .locator('button[type="submit"]')
      .click();

    await page.waitForURL("**/dashboard", { timeout: 15000 });
    await expect(page).toHaveURL(/\/dashboard/);
  });

  test("should display an error message on invalid credentials", async ({ page }) => {
    await page.goto("/login");
    await page.fill('input[name="email"]', "wrong@campus.edu");
    await page.fill('input[name="password"]', "wrongpassword");

    await page
      .locator("form")
      .filter({ has: page.locator('input[name="password"]') })
      .locator('button[type="submit"]')
      .click();

    await expect(page.getByText(/Invalid email or password/i)).toBeVisible({ timeout: 10000 });
  });

  test("should show EyeOff when password is masked and Eye when visible on register and login", async ({ page }) => {
    await page.goto("/register");
    const regPasswordInput = page.locator("#password");
    const regToggleBtn = page.getByRole("button", { name: "Show password" });

    await expect(regPasswordInput).toHaveAttribute("type", "password");
    await expect(regToggleBtn.locator("svg.lucide-eye-off")).toBeVisible();

    await regToggleBtn.click();
    await expect(regPasswordInput).toHaveAttribute("type", "text");
    await expect(page.getByRole("button", { name: "Hide password" }).locator("svg.lucide-eye")).toBeVisible();

    await page.goto("/login");
    const loginPasswordInput = page.locator("#password");
    const loginToggleBtn = page.getByRole("button", { name: "Show password" });

    await expect(loginPasswordInput).toHaveAttribute("type", "password");
    await expect(loginToggleBtn.locator("svg.lucide-eye-off")).toBeVisible();

    await loginToggleBtn.click();
    await expect(loginPasswordInput).toHaveAttribute("type", "text");
    await expect(page.getByRole("button", { name: "Hide password" }).locator("svg.lucide-eye")).toBeVisible();
  });
});
