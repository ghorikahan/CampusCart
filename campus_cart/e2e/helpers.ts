import { Page, expect } from "@playwright/test";
import { seedTestDatabase } from "../scripts/seed-test-db";

export async function resetAndSeedTestDb() {
  await seedTestDatabase();
}

export async function loginAs(page: Page, email = "alex.chen@campus.edu", password = "password123") {
  if (page.url().includes("/dashboard")) {
    return;
  }
  await page.goto("/login");
  if (page.url().includes("/dashboard")) {
    return;
  }
  await page.waitForSelector('input[name="email"]', { timeout: 10000 });
  await page.fill('input[name="email"]', email);
  await page.fill('input[name="password"]', password);
  await page.locator('form').filter({ has: page.locator('input[name="password"]') }).locator('button[type="submit"]').click();
  // Wait until navigated to dashboard or away from login
  await page.waitForURL("**/dashboard", { timeout: 20000 });
  await expect(page).toHaveURL(/\/dashboard/);
};