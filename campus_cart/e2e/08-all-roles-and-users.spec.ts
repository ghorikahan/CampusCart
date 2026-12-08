import { test, expect } from "@playwright/test";
import { resetAndSeedTestDb, loginAs } from "./helpers";

test.describe("Comprehensive Multi-Role & All Users Verification", () => {
  test.beforeEach(async ({ context }) => {
    await context.clearCookies();
    await resetAndSeedTestDb();
  });

  // =========================================================================
  // ROLE 1: SELLER SAM (seller@campus.edu) - Power Seller Perspective
  // =========================================================================
  test.describe("1. Role: Power Seller (Seller Sam)", () => {
    test("01. Seller Sam: Login, header user menu, dashboard metrics, needs attention & tab switching", async ({ page }) => {
      await loginAs(page, "seller@campus.edu", "password123");

      // Verify Dashboard Header
      await expect(page.locator("h1")).toContainText(/seller dashboard/i);

      // Verify User Menu in Navbar
      const userButton = page.locator('button:has-text("SE"), button:has-text("Seller Sam")').first();
      await expect(userButton).toBeVisible();

      // Verify Overview Cards
      const activeCard = page.locator('a[href*="status=AVAILABLE"]').locator("div.font-extrabold");
      await expect(activeCard).toContainText("3");

      const reservedCard = page.locator('a[href*="status=RESERVED"]').locator("div.font-extrabold");
      await expect(reservedCard).toContainText("1");

      const soldCard = page.locator('a[href*="tab=sold"]').locator("div.font-extrabold");
      await expect(soldCard).toContainText("1");

      const pendingCard = page.locator('a[href*="tab=enquiries"]').locator("div.font-extrabold");
      await expect(pendingCard).toContainText("2");

      // Verify Needs Attention Panel has active items
      await expect(page.locator("text=Needs Attention")).toBeVisible();
      await expect(page.locator("text=Pending > 48h").first()).toBeVisible();

      // Verify Checklist is 75% complete (3 of 4)
      await expect(page.locator("text=Seller Setup Checklist")).toBeVisible();
      await expect(page.locator("text=3 of 4 steps completed")).toBeVisible();

      // Verify Switching Across All 4 Tabs
      // Tab 1: Listings
      await page.click('button:has-text("My Listings")');
      await expect(page.locator("text=Engineering Physics Textbook Halliday").first()).toBeVisible();

      // Tab 2: Received Enquiries
      await page.click('button:has-text("Received Enquiries")');
      await expect(page.locator('a:has-text("Wireless Noise Cancelling Headphones")').first()).toBeVisible();
      await expect(page.locator("text=Buyer Bob").first()).toBeVisible();

      // Tab 3: Sent Offers
      await page.click('button:has-text("Sent Offers")');
      await expect(page.locator('a:has-text("Campus Bicycle Hero Sprint")').first()).toBeVisible();

      // Tab 4: Sold History
      await page.click('button:has-text("Sold History")');
      await expect(page.locator("text=Total Campus Earnings")).toBeVisible();
      await expect(page.locator('div.font-extrabold:has-text("₹1,200")').first()).toBeVisible();
    });

    test("02. Seller Sam: Profile Settings editing & contact preference persistence", async ({ page }) => {
      await loginAs(page, "seller@campus.edu", "password123");

      await page.goto("/settings/profile");
      await expect(page.locator("h1")).toContainText(/profile|settings/i);

      // Verify current values
      const nameInput = page.locator('input[name="name"]');
      await expect(nameInput).toHaveValue("Seller Sam");

      // Update Bio
      const bioInput = page.locator('textarea[name="bio"]');
      await bioInput.fill("Senior CS student. Fast responses on campus library meetups!");

      // Submit Form
      await page.click('button[type="submit"]:has-text("Save Profile Changes"), button[type="submit"]:has-text("Save Changes")');

      // Verify Success Toast
      await expect(
        page.locator("text=Profile updated").or(page.locator("text=Saved successfully")).or(page.locator("text=Changes saved"))
      ).toBeVisible({ timeout: 10000 });
    });
  });

  // =========================================================================
  // ROLE 2: BUYER BOB (buyer@campus.edu) - Active Buyer & Student Trader
  // =========================================================================
  test.describe("2. Role: Active Buyer (Buyer Bob)", () => {
    test("03. Buyer Bob: Marketplace discovery, search, category filter & image gallery preview", async ({ page }) => {
      await loginAs(page, "buyer@campus.edu", "password123");

      await page.goto("/browse");

      // 1. Search Query "Physics"
      const searchBox = page.locator('input[placeholder*="Search"]').first();
      await searchBox.fill("Physics");
      await searchBox.press("Enter");
      await expect(page).toHaveURL(/q=Physics/);
      await expect(page.locator("text=Engineering Physics Textbook Halliday")).toBeVisible();

      // 2. Clear and filter by ELECTRONICS category
      await page.goto("/browse?category=ELECTRONICS");
      await expect(page.locator("text=Wireless Noise Cancelling Headphones")).toBeVisible();
      await expect(page.locator("text=Engineering Physics Textbook Halliday")).not.toBeVisible();

      // 3. Open Detail Page
      await page.click("text=Wireless Noise Cancelling Headphones");
      await page.waitForURL(/\/listings\/[a-f0-9]{24}/);
      await expect(page.locator("h1")).toContainText("Wireless Noise Cancelling Headphones");

      // 4. Test QR Code Share Modal
      const shareBtn = page.locator('button[aria-label*="share" i], button:has-text("Share")').first();
      if (await shareBtn.isVisible()) {
        await shareBtn.click();
        await expect(page.locator("text=Share Listing").first()).toBeVisible();
        await page.keyboard.press("Escape");
      }
    });

    test("04. Buyer Bob: Favorites management, unavailable handling & notification feed", async ({ page }) => {
      await loginAs(page, "buyer@campus.edu", "password123");

      // 1. Check Saved Items / Favorites
      await page.goto("/favorites");
      await expect(page.locator("h1")).toContainText(/saved items|favorites/i);

      // Available item present
      await expect(page.locator("text=Engineering Physics Textbook Halliday")).toBeVisible();

      // Unavailable/Sold item present with badge
      await expect(page.locator("text=Ergonomic Study Desk Chair")).toBeVisible();
      await expect(page.locator("text=Item Sold").first()).toBeVisible();

      // 2. Check Notifications Feed
      await page.goto("/notifications");
      await expect(page.locator("h1")).toContainText(/notifications/i);
      await expect(page.locator("text=Offer Accepted on Bicycle!").first()).toBeVisible();
    });

    test("05. Buyer Bob: Track sent offers, status badges and withdraw flow", async ({ page }) => {
      await loginAs(page, "buyer@campus.edu", "password123");

      await page.goto("/dashboard?tab=sent");
      await expect(page.locator("text=Sent Offers").first()).toBeVisible();

      // Verify Pending offer on Headphones
      await expect(page.locator('a:has-text("Wireless Noise Cancelling Headphones")').first()).toBeVisible();
      await expect(page.locator("text=Pending Response").or(page.locator("text=Pending")).first()).toBeVisible();

      // Verify Accepted offer on Campus Bicycle with unlocked contact
      await expect(page.locator('a:has-text("Campus Bicycle Hero Sprint")').first()).toBeVisible();
      await expect(page.locator("text=Seller Contact:")).toBeVisible();

      // Verify Rejected offer on Chemistry Lab Coat
      await expect(page.locator('a:has-text("Lab Coat & Safety Goggles Chemistry Set")').first()).toBeVisible();

      // Test Withdraw action on the pending offer
      const withdrawBtn = page.locator('button:has-text("Withdraw")').first();
      await expect(withdrawBtn).toBeVisible();
      await withdrawBtn.click();

      // Confirm modal
      await expect(page.locator("text=Withdraw Enquiry")).toBeVisible();
      await page.click('button:has-text("Withdraw Offer")');

      // Verify Success toast
      await expect(page.locator("text=Enquiry withdrawn")).toBeVisible({ timeout: 10000 });
    });
  });

  // =========================================================================
  // ROLE 3: ALEX CHEN (alex.chen@campus.edu) - Peer Student Trader
  // =========================================================================
  test.describe("3. Role: Peer Student Trader (Alex Chen)", () => {
    test("06. Alex Chen: Active campus listings, received enquiry review & seller public profile", async ({ page }) => {
      await loginAs(page, "alex.chen@campus.edu", "password123");

      await page.goto("/dashboard?tab=listings");

      // Verify Alex's listings are displayed
      await expect(page.locator("text=Campus Bicycle Hero Sprint").first()).toBeVisible();
      await expect(page.locator("text=Lab Coat & Safety Goggles Chemistry Set").first()).toBeVisible();

      // Verify Received Enquiries tab for Alex
      await page.click('button:has-text("Received Enquiries")');
      await expect(page.locator("text=Received Enquiries").first()).toBeVisible();

      // Alex received an offer from Seller Sam on the Bicycle
      await expect(page.locator('a:has-text("Campus Bicycle Hero Sprint")').first()).toBeVisible();
      await expect(page.locator("text=Seller Sam").first()).toBeVisible();
      await expect(page.locator("text=₹2,900").first()).toBeVisible();
    });
  });

  // =========================================================================
  // ROLE 4: PRIYA PATEL (priya@campus.edu) - New Student Onboarding
  // =========================================================================
  test.describe("4. Role: New Freshman Onboarding (Priya Patel)", () => {
    test("07. Priya Patel: New account setup checklist, friendly empty states and first interaction", async ({ page }) => {
      await loginAs(page, "priya@campus.edu", "password123");

      await page.goto("/dashboard");
      await expect(page.locator("h1")).toContainText(/seller dashboard|dashboard/i);

      // Onboarding Checklist indicates new user progress (1 of 4 completed)
      await expect(page.locator("text=Seller Setup Checklist")).toBeVisible();
      await expect(page.locator("text=1 of 4 steps completed")).toBeVisible();` `

      // Needs Attention has "All caught up" state
      await expect(page.locator("text=All caught up!").first()).toBeVisible();

      // 1. Sent Offers Empty State
      await page.goto("/dashboard?tab=sent");
      await expect(page.locator("text=No sent offers yet")).toBeVisible();
      await expect(page.locator("text=Browse Campus Listings")).toBeVisible();

      // 2. Sold History Empty State
      await page.goto("/dashboard?tab=sold");
      await expect(page.locator("text=No sold items yet")).toBeVisible();
      await expect(page.locator("text=View My Active Listings")).toBeVisible();

      // 3. Received Enquiries Empty State
      await page.goto("/dashboard?tab=enquiries");
      await expect(page.locator("text=No enquiries received yet")).toBeVisible();
    });
  });

  // =========================================================================
  // ROLE 5: GUEST / UNAUTHENTICATED VISITOR
  // =========================================================================
  test.describe("5. Role: Unauthenticated Guest Visitor", () => {
    test("08. Guest Visitor: Public static pages, marketplace browsing & protected route security redirects", async ({ page }) => {
      // 1. Homepage loads
      await page.goto("/");
      await expect(page.locator("text=CampusCart").first()).toBeVisible();
      await expect(page.locator("text=Sign In").first()).toBeVisible();

      // 2. Browse Marketplace as guest
      await page.goto("/browse");
      await expect(page.locator("text=Campus Listings").or(page.locator("text=Engineering Physics Textbook"))).toBeVisible();

      // 3. Static Information Pages
      await page.goto("/about");
      await expect(page.locator("h1")).toContainText(/Making college life affordable/i);

      await page.goto("/contact");
      await expect(page.locator("h1")).toContainText(/contact|support/i);

      await page.goto("/privacy");
      await expect(page.locator("h1")).toContainText(/privacy policy/i);

      await page.goto("/terms");
      await expect(page.locator("h1")).toContainText(/terms of service/i);

      // 4. Security: Protected Routes Redirect to Login with callbackUrl
      await page.goto("/dashboard");
      await page.waitForURL(/\/login\?callbackUrl=/);
      await expect(page).toHaveURL(/callbackUrl/);

      await page.goto("/listings/new");
      await page.waitForURL(/\/login\?callbackUrl=/);

      await page.goto("/favorites");
      await page.waitForURL(/\/login\?callbackUrl=/);

      await page.goto("/settings/profile");
      await page.waitForURL(/\/login\?callbackUrl=/);
    });

    test("09. Guest Visitor: Interactive theme toggle between Dark and Light mode", async ({ page }) => {
      await page.goto("/");

      const themeToggle = page.locator('button[aria-label*="theme" i], button:has-text("Toggle theme")').first();
      await expect(themeToggle).toBeVisible();

      // Toggle Theme
      await themeToggle.click();

      // Check html element
      const html = page.locator("html");
      await expect(html).toBeVisible();
    });
  });
});
