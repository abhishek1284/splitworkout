import { test, expect } from '@playwright/test';
import { SplitMoneyPage } from '../pages/splitMoneyPage.js';
import { PayPage } from '../pages/pay.js';

test('Add people, select payer, click person, and create split', async ({ page }) => {
  const splitPage = new SplitMoneyPage(page);
  const payPage = new PayPage(page);

  await page.goto('https://workspilt.vercel.app/');

  // Step 1: Add multiple people
  await splitPage.addMultiplePeople(['Alice', 'Bob', 'Zaas']);
  await splitPage.continueToNewSplit();

  // Step 2: Fill payment details with dropdown selection
  await payPage.fillPaymentDetails('Dinner at Cafe', 1200, 'Zaas');

  // // Step 3: Click multiple people after dropdown
  // await payPage.clickPerson('Bob');
  // await payPage.clickPerson('Abhishek');
  // await payPage.clickPerson('Bikram');


  // Step 4: Click Create Split button
  await payPage.clickCreateSplit();

  // Final assertion
  await expect(page.locator('body')).toContainText('Dinner at Cafe');
  await expect(page.locator('body')).toContainText('1,200.00');
  await expect(page.locator('body')).toContainText('Zaas');
});
