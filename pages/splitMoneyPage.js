import { expect } from '@playwright/test';

export class SplitMoneyPage {
  constructor(page) {
    this.page = page;
    this.addPeopleButton = page.getByRole('button', { name: 'Add People' });
    this.personInput = page.locator('input[placeholder="Add a person"]');
    this.addButton = page.getByRole('button', { name: 'Add' });
    this.continueButton = page.getByRole('button', { name: 'Continue to New Split' });
    this.peopleList = page.locator('.split-list .split-item');
  }

  async addMultiplePeople(names) {
    // Ensure the input is visible before adding people
    if (!(await this.personInput.isVisible())) {
      await this.addPeopleButton.click();
      await expect(this.personInput).toBeVisible();
    }

    // Loop through each name and add them
    for (const name of names) {
      await this.personInput.fill(name);
      await expect(this.addButton).toBeEnabled();
      await this.addButton.click();

      // Verify the person was added to the list
      const personEntry = this.peopleList.filter({ hasText: name }).first();
      await expect(personEntry).toBeVisible({ timeout: 10000 });
    }
  }

  async continueToNewSplit() {
    await expect(this.continueButton).toBeVisible();
    await this.continueButton.click();
    await this.page.waitForTimeout(2000);
  }
}
