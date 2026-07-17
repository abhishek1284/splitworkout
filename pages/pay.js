import { expect } from '@playwright/test';

export class PayPage {
  constructor(page) {
    this.page = page;
    this.titleInput = page.getByPlaceholder('e.g. Dinner at Cafe');
    this.amountInput = page.locator('input[type="number"]');
    this.paidByDropdown = page.locator('select');
    this.peopleList = page.locator('li');
    this.submitButton = page.getByRole('button', { name: 'Create Split' });

    //  Create Split button
    this.createSplitButton = page.getByRole('button', { name: 'Create Split' });
  }

  async fillPaymentDetails(title, amount, paidBy) {
    await expect(this.titleInput).toBeVisible();
    await expect(this.amountInput).toBeVisible();

    await this.titleInput.fill(title);
    await this.amountInput.fill(amount.toString());

    await expect(this.paidByDropdown).toBeVisible();
    await this.paidByDropdown.selectOption({ label: paidBy });

    await expect(this.submitButton).toBeEnabled();
  }

  async clickPerson(name) {
    const personEntry = this.peopleList.filter({ hasText: name }).first();
    await expect(personEntry).toBeVisible();
    await personEntry.click();
  }

  async clickCreateSplit() {
    await expect(this.createSplitButton).toBeVisible();
    await this.createSplitButton.click();
    await this.page.waitForTimeout(2000);
  }

  async submitPayment() {
    await this.submitButton.click();
    await expect(this.page.locator('.payment-summary')).toBeVisible();
  }
}
