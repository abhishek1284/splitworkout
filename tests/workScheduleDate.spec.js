import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/homePage.js';

test('Work Schedule Clock In and Clock Out flow with unique date', async ({ page }) => {
  const homePage = new HomePage(page);

  await homePage.goto();
  await homePage.clickWorkScheduleTab();
  await homePage.fillName('Abhishek');

  //  Use tomorrow’s date for uniqueness
  await homePage.fillUniqueDate(2);

  await homePage.fillWorkDescription('Working from office');
  await homePage.clickClockIn();

  await expect(homePage.clockOutButton).toBeVisible({ timeout: 10000 });
  await homePage.clickClockOut();
  await expect(homePage.clockInButton).toBeVisible({ timeout: 10000 });
});
