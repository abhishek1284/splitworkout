import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/homePage.js';

test('Work Schedule Clock In with blank name', async ({ page }) => {
  const homePage = new HomePage(page);

  await homePage.goto();
  await homePage.clickWorkScheduleTab();

  // ❌ Skip filling name
  await homePage.fillTodayDate();
  await homePage.fillWorkDescription('Working from office');

  // Try to Clock In
  await homePage.clickClockIn();

  // ✅ Assert the actual error message
  await expect(page.locator('p.error')).toHaveText('Please enter a name before clocking in', { timeout: 5000 });
});
