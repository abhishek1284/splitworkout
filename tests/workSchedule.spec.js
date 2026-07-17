import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/homePage.js';

test('Work Schedule Clock In and Clock Out flow (slow demo)', async ({ page }) => {
  const homePage = new HomePage(page);

  await homePage.goto();
  await homePage.clickWorkScheduleTab();
  await homePage.fillName('Abhishek');
  await homePage.fillTodayDate();
  await homePage.fillWorkDescription('Working from office');
  await homePage.clickClockIn();

  // Verify Clock Out button appears
  await expect(homePage.clockOutButton).toBeVisible({ timeout: 10000 });

  // Click Clock Out
  await homePage.clickClockOut();

  // Verify Clock In button reappears
  await expect(homePage.clockInButton).toBeVisible({ timeout: 10000 });
});
