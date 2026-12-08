import { test, expect } from "@playwright/test";
import { resetAndSeedTestDb, loginAs } from "./helpers";

test.describe("Buyer and Seller Dashboards with Dummy Data", () => {
  test.beforeEach(async ({ context }) => {
    await context.clearCookies();
    await resetAndSeedTestDb();
  });

  // ==========================================
  // SELLER DASHBOARD TESTS
  // ==========================================
  test.describe("Seller Perspective (seller@campus.edu)", () => {
    test("01. Seller overview metrics, activity chart, checklist and needs attention alerts", async ({ page }) => {
      await loginAs(page, "seller@campus.edu", "password123");

      await page.goto("/dashboard");
      await expect(page.locator("h1")).toContainText(/seller dashboard/i);

      // 1. Overview Cards Metrics
      // Active Listings: 3 (Physics Textbook, Headphones, Math Notes)
      const activeCard = page.locator('a[href*="status=AVAILABLE"]').locator("div.font-extrabold");
      await expect(activeCard).toContainText("3");

      // Reserved Items: 1 (Graphic Drawing Tablet)
      const reservedCard = page.locator('a[href*="status=RESERVED"]').locator("div.font-extrabold");
      await expect(reservedCard).toContainText("1");

      // Items Sold: 1 (Desk Chair)
      const soldCard = page.locator('a[href*="tab=sold"]').locator("div.font-extrabold");
      await expect(soldCard).toContainText("1");

      // Pending Offers: 2
      const pendingCard = page.locator('a[href*="tab=enquiries"]').locator("div.font-extrabold");
      await expect(pendingCard).toContainText("2");

      // 2. "Needs Attention" Panel
      await expect(page.locator("text=Needs Attention")).toBeVisible();
      await expect(page.locator("text=Pending > 48h").first()).toBeVisible();
      await expect(page.locator("text=0 Views").first()).toBeVisible();

      // 3. Activity Chart is rendered
      await expect(page.locator("text=30-Day Activity")).toBeVisible();

      // 4. Seller Setup Checklist (3/4 completed = 75%)
      await expect(page.locator("text=Seller Setup Checklist")).toBeVisible();
      await expect(page.locator("text=3 of 4 steps completed")).toBeVisible();
    });

    test("02. Seller listings tab filter pills and real-time search", async ({ page }) => {
      await loginAs(page, "seller@campus.edu", "password123");

      await page.goto("/dashboard?tab=listings");
      await expect(page.locator("text=My Listings").first()).toBeVisible();

      // Check all listings are present initially (5 total)
      await expect(page.locator("text=Engineering Physics Textbook Halliday").first()).toBeVisible();
      await expect(page.locator("text=Wireless Noise Cancelling Headphones").first()).toBeVisible();
      await expect(page.locator("text=Ergonomic Study Desk Chair").first()).toBeVisible();

      // Filter by 'Reserved' status
      const reservedPill = page.getByRole("button", { name: "Reserved", exact: true });
      await reservedPill.click();
      const table = page.locator("table");
      await expect(table.locator("text=Graphic Drawing Tablet Wacom")).toBeVisible();
      await expect(table.locator("text=Wireless Noise Cancelling Headphones")).not.toBeVisible();

      // Filter by 'Sold' status
      const soldPill = page.getByRole("button", { name: "Sold", exact: true });
      await soldPill.click();
      await expect(table.locator("text=Ergonomic Study Desk Chair")).toBeVisible();
      await expect(table.locator("text=Graphic Drawing Tablet Wacom")).not.toBeVisible();

      // Filter back to 'All'
      const allPill = page.getByRole("button", { name: "All", exact: true });
      await allPill.click();

      // Real-time Search in listings table
      const searchBox = page.locator('input[placeholder*="Search my listings"]');
      await searchBox.fill("Headphones");
      await expect(table.locator("text=Wireless Noise Cancelling Headphones")).toBeVisible();
      await expect(table.locator("text=Engineering Physics Textbook Halliday")).not.toBeVisible();

      // Clear search
      await searchBox.fill("");
      await expect(table.locator("text=Engineering Physics Textbook Halliday")).toBeVisible();
    });

    test("03. Seller received enquiries, incoming offers and sent offers tab", async ({ page }) => {
      await loginAs(page, "seller@campus.edu", "password123");

      // 1. Check Received Enquiries Tab
      await page.goto("/dashboard?tab=enquiries");
      await expect(page.locator("text=Received Enquiries").first()).toBeVisible();

      // Offer from Buyer Bob on Headphones
      await expect(page.locator('a:has-text("Wireless Noise Cancelling Headphones")').first()).toBeVisible();
      await expect(page.locator("text=Buyer Bob").first()).toBeVisible();
      await expect(page.locator("text=₹1,600").first()).toBeVisible();

      // Offer from Alex Chen on Drawing Tablet
      await expect(page.locator('a:has-text("Graphic Drawing Tablet Wacom")').first()).toBeVisible();
      await expect(page.locator("text=Alex Chen").first()).toBeVisible();
      await expect(page.locator("text=₹2,200").first()).toBeVisible();

      // 2. Switch to Sent Offers Tab
      await page.click('button:has-text("Sent Offers")');
      await expect(page).toHaveURL(/tab=sent/);

      // Offer sent by Seller Sam to Alex Chen on Bicycle
      await expect(page.locator('a:has-text("Campus Bicycle Hero Sprint")').first()).toBeVisible();
      await expect(page.locator("text=Alex Chen").first()).toBeVisible();
      await expect(page.locator("text=₹2,900").first()).toBeVisible();
    });

    test("04. Seller sold history tab and campus revenue calculation", async ({ page }) => {
      await loginAs(page, "seller@campus.edu", "password123");

      await page.goto("/dashboard?tab=sold");
      await expect(page.locator("text=Sold History").first()).toBeVisible();

      // Total Campus Earnings should display ₹1,200
      await expect(page.locator("text=Total Campus Earnings")).toBeVisible();
      await expect(page.locator('div.font-extrabold:has-text("₹1,200")').first()).toBeVisible();
      await expect(page.locator("text=100% direct student keep")).toBeVisible();

      // Sold item detail
      await expect(page.locator("text=Ergonomic Study Desk Chair").first()).toBeVisible();
      await expect(page.locator("text=Sold on").first()).toBeVisible();
    });
  });

  // ==========================================
  // BUYER DASHBOARD TESTS
  // ==========================================
  test.describe("Buyer Perspective (buyer@campus.edu)", () => {
    test("05. Buyer overview metrics, student dual-role capability and completed checklist state", async ({ page }) => {
      await loginAs(page, "buyer@campus.edu", "password123");

      await page.goto("/dashboard");
      await expect(page.locator("h1")).toContainText(/seller dashboard|dashboard/i);

      // Buyer Bob has his own student listings:
      // Active: 1 (TI-84 Calculator)
      const activeCard = page.locator('a[href*="status=AVAILABLE"]').locator("div.font-extrabold");
      await expect(activeCard).toContainText("1");

      // Reserved: 1 (Calculus Book)
      const reservedCard = page.locator('a[href*="status=RESERVED"]').locator("div.font-extrabold");
      await expect(reservedCard).toContainText("1");

      // Items Sold: 1 (Desk Lamp for ₹800)
      const soldCard = page.locator('a[href*="tab=sold"]').locator("div.font-extrabold");
      await expect(soldCard).toContainText("1");

      // Total Views
      await expect(page.locator("text=Total Listing Views").first()).toBeVisible();

      // Pending Offers received: 1 (Alex Chen on Calculator)
      const pendingCard = page.locator('a[href*="tab=enquiries"]').locator("div.font-extrabold");
      await expect(pendingCard).toContainText("1");

      // Buyer Bob has completed all 4 setup steps (profile, first listing, saved favorite, sold item)
      // So onboarding checklist is gracefully dismissed as intended
      await expect(page.locator("text=Seller Setup Checklist")).not.toBeVisible();
    });

    test("06. Buyer sent offers tab, status badges, contact reveal and withdraw offer", async ({ page }) => {
      await loginAs(page, "buyer@campus.edu", "password123");

      // Go directly to Sent Offers
      await page.goto("/dashboard?tab=sent");
      await expect(page.locator("text=Sent Offers").first()).toBeVisible();

      // 1. Pending Offer on Headphones (Seller Sam)
      await expect(page.locator('a:has-text("Wireless Noise Cancelling Headphones")').first()).toBeVisible();
      await expect(page.locator("text=Seller Sam").first()).toBeVisible();
      await expect(page.locator("text=₹1,600").first()).toBeVisible();

      // 2. Accepted Offer on Campus Bicycle (Alex Chen) - contact details unlocked
      await expect(page.locator('a:has-text("Campus Bicycle Hero Sprint")').first()).toBeVisible();
      await expect(page.locator("text=Seller Contact:")).toBeVisible();

      // 3. Rejected Offer on Chemistry Lab Coat
      await expect(page.locator('a:has-text("Lab Coat & Safety Goggles Chemistry Set")').first()).toBeVisible();

      // 4. Test "Withdraw" on the Pending Offer
      const withdrawBtn = page.locator('button:has-text("Withdraw")').first();
      await expect(withdrawBtn).toBeVisible();
      await withdrawBtn.click();

      // Confirm modal
      await expect(page.locator("text=Withdraw Enquiry")).toBeVisible();
      const confirmWithdraw = page.locator('button:has-text("Withdraw Offer")');
      await expect(confirmWithdraw).toBeVisible();
      await confirmWithdraw.click();

      // Wait for success toast
      await expect(page.locator("text=Enquiry withdrawn")).toBeVisible({ timeout: 10000 });
    });

    test("07. Buyer received enquiries tab, accept incoming offer flow", async ({ page }) => {
      await loginAs(page, "buyer@campus.edu", "password123");

      // Visit Received Enquiries tab
      await page.goto("/dashboard?tab=enquiries");
      await expect(page.locator("text=Received Enquiries").first()).toBeVisible();

      // Buyer Bob received an offer from Alex Chen on his TI-84 Calculator
      await expect(page.locator('a:has-text("Texas Instruments TI-84 Plus CE Calculator")').first()).toBeVisible();
      await expect(page.locator("text=Alex Chen").first()).toBeVisible();
      await expect(page.locator("text=₹3,900").first()).toBeVisible();

      // Accept the offer
      const acceptBtn = page.locator('button:has-text("Accept Offer"), button:has-text("Accept")').first();
      await expect(acceptBtn).toBeVisible();
      await acceptBtn.click();

      // Confirm modal
      const confirmBtn = page.locator('button:has-text("Confirm & Accept")');
      await expect(confirmBtn).toBeVisible({ timeout: 5000 });
      await confirmBtn.click();

      // Verify success
      await expect(page.locator("text=Offer accepted").first()).toBeVisible({ timeout: 10000 });
    });

    test("08. Buyer sold history tab and earnings from completed sales", async ({ page }) => {
      await loginAs(page, "buyer@campus.edu", "password123");

      await page.goto("/dashboard?tab=sold");
      await expect(page.locator("text=Sold History").first()).toBeVisible();

      // Buyer Bob sold his desk lamp for ₹800
      await expect(page.locator("text=Total Campus Earnings")).toBeVisible();
      await expect(page.locator('div.font-extrabold:has-text("₹800")').first()).toBeVisible();
      await expect(page.locator("text=LED Study Desk Lamp with Wireless Charger").first()).toBeVisible();
    });

    test("09. Seller decline incoming offer workflow in Received Enquiries", async ({ page }) => {
      await loginAs(page, "seller@campus.edu", "password123");

      await page.goto("/dashboard?tab=enquiries");
      await expect(page.locator("text=Received Enquiries").first()).toBeVisible();

      // Click Decline on the second pending offer (Alex Chen on Drawing Tablet)
      const declineBtn = page.locator('button:has-text("Decline")').last();
      await expect(declineBtn).toBeVisible();
      await declineBtn.click();

      // Reject modal should open
      await expect(page.locator("text=Decline Offer from Alex Chen")).toBeVisible();

      // Submit decline
      const submitDecline = page.locator('button[type="submit"]:has-text("Confirm Decline")');
      await expect(submitDecline).toBeVisible();
      await submitDecline.click();

      // Verify notification toast
      await expect(page.locator("text=Offer declined").first()).toBeVisible({ timeout: 10000 });
    });

    test("10. Seller bulk actions on listings (checkbox select, bulk status update)", async ({ page }) => {
      await loginAs(page, "seller@campus.edu", "password123");

      await page.goto("/dashboard?tab=listings");
      await expect(page.locator("text=My Listings").first()).toBeVisible();

      // Select listing using its specific accessible checkbox
      const itemCheckbox = page.locator('button[aria-label="Select Engineering Physics Textbook Halliday"]').first();
      await expect(itemCheckbox).toBeVisible();
      await itemCheckbox.click();

      // Floating action bar appears
      await expect(page.locator("text=1 item selected")).toBeVisible();

      // Click bulk "Reserved" button inside the floating bar
      const bulkReservedBtn = page.locator('div.sticky button:has-text("Reserved")');
      await bulkReservedBtn.click();

      // Verify bulk update toast
      await expect(page.locator("text=Updated 1 listings to RESERVED")).toBeVisible({ timeout: 10000 });

      // Clean up: select again and mark back to Available
      await itemCheckbox.click();
      await expect(page.locator("text=1 item selected")).toBeVisible();
      const bulkAvailableBtn = page.locator('div.sticky button:has-text("Available")');
      await bulkAvailableBtn.click();
      await expect(page.locator("text=Updated 1 listings to AVAILABLE")).toBeVisible({ timeout: 10000 });
    });

    test("11. Overview metric cards click-through navigation & checklist interactive collapse", async ({ page }) => {
      await loginAs(page, "seller@campus.edu", "password123");

      await page.goto("/dashboard");

      // 1. Checklist Collapse / Expand
      await expect(page.locator("text=Seller Setup Checklist")).toBeVisible();
      const hideBtn = page.locator('button:has-text("Hide")');
      await expect(hideBtn).toBeVisible();
      await hideBtn.click();

      // Now "Show steps" button appears
      const showBtn = page.locator('button:has-text("Show steps")');
      await expect(showBtn).toBeVisible();
      await showBtn.click();
      await expect(page.locator('button:has-text("Hide")')).toBeVisible();

      // 2. Click "Items Sold" card -> navigates to tab=sold
      await page.locator('a[href*="tab=sold"]').click();
      await expect(page).toHaveURL(/tab=sold/);
      await expect(page.locator("text=Total Campus Earnings")).toBeVisible();

      // 3. Click "Active Listings" card -> navigates to tab=listings&status=AVAILABLE
      await page.locator('a[href*="status=AVAILABLE"]').click();
      await expect(page).toHaveURL(/status=AVAILABLE/);
    });

    test("12. Empty states handling on tabs for student without activity", async ({ page }) => {
      // Priya Patel has 0 listings, 0 sent offers and 0 sold items in seed data
      await loginAs(page, "priya@campus.edu", "password123");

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
});
