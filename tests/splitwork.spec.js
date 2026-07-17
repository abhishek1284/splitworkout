import { test } from '@playwright/test';
import { SplitMoneyPage } from '../pages/splitMoneyPage.js';

test.describe('SplitWork - Add People Only', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('https://workspilt.vercel.app/');
  });

  test('Verify people are added', async ({ page }) => {
    const splitMoney = new SplitMoneyPage(page);
    await splitMoney.addMultiplePeople(['Virat', 'Messi', 'Dhoni']);
    await splitMoney.continueToNewSplit();
  });
});
