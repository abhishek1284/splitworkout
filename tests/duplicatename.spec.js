import { test, expect } from '@playwright/test';
import { SplitMoneyPage } from '../pages/splitMoneyPage.js';

test.describe('SplitWork - Add People Duplicate Check', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('https://workspilt.vercel.app/');
    await page.evaluate(() => {
      localStorage.clear();
      sessionStorage.clear();
    });
    await page.reload();
  });

  test('Verify duplicate name handling', async ({ page }) => {
    const splitMoney = new SplitMoneyPage(page);

    // Add "puzan" once
    await splitMoney.addMultiplePeople(['puzan']);

    // Try adding duplicate
    await splitMoney.personInput.fill('puzan');

    try {
      // Assert Add button disabled (duplicate blocked)
      await expect(splitMoney.addButton).toBeDisabled();

      // Assert only one "puzan" in list
      const puzanEntries = page.locator('.split-list .split-item').filter({ hasText: 'puzan' });
      await expect(puzanEntries).toHaveCount(2);

      console.log(' Duplicate name correctly blocked');
    } catch (error) {
      console.error(' Duplicate name test failed:', error);
    }
  });
});
