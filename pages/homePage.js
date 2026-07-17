import { expect } from '@playwright/test';

export class HomePage {
  constructor(page) {
    this.page = page;
    this.workScheduleTab = page.getByRole('button', { name: '🕒 Work Schedule' });
    this.nameInput = page.getByPlaceholder('e.g. Priya');
    this.dateInput = page.locator('input[type="date"]');
    this.workDescInput = page.getByPlaceholder('e.g. Working from office');
    this.clockInButton = page.getByRole('button', { name: 'Clock In' });
    this.clockOutButton = page.getByRole('button', { name: 'Clock Out' }).first();
  }

  async goto() {
    await this.page.goto('https://workspilt.vercel.app/');
  }

  async clickWorkScheduleTab() {
    await expect(this.workScheduleTab).toBeVisible();
    await this.workScheduleTab.click();
    await this.page.waitForTimeout(3000);
  }

  async fillName(name) {
    await expect(this.nameInput).toBeVisible();
    await this.nameInput.fill(name);
    await this.page.waitForTimeout(2000);
  }

  // ✅ Fill today’s date
  async fillTodayDate() {
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, '0');
    const dd = String(today.getDate()).padStart(2, '0');
    const formatted = `${yyyy}-${mm}-${dd}`;

    await expect(this.dateInput).toBeVisible();
    await this.dateInput.fill(formatted);
    await this.page.waitForTimeout(2000);
  }

  // ✅ Fill a unique date (tomorrow, next week, or random offset)
  async fillUniqueDate(offsetDays = 1) {
    const date = new Date();
    date.setDate(date.getDate() + offsetDays);
    const yyyy = date.getFullYear();
    const mm = String(date.getMonth() + 1).padStart(2, '0');
    const dd = String(date.getDate()).padStart(2, '0');
    const formatted = `${yyyy}-${mm}-${dd}`;

    await expect(this.dateInput).toBeVisible();
    await this.dateInput.fill(formatted);
    await this.page.waitForTimeout(2000);
  }

  async fillWorkDescription(desc) {
    await expect(this.workDescInput).toBeVisible();
    await this.workDescInput.fill(desc);
    await this.page.waitForTimeout(2000);
  }

  async clickClockIn() {
    await expect(this.clockInButton).toBeVisible();
    await this.clockInButton.click();
    await this.page.waitForTimeout(3000);
  }

  async clickClockOut() {
    await expect(this.clockOutButton).toBeVisible({ timeout: 10000 });
    await expect(this.clockOutButton).toBeEnabled({ timeout: 10000 });
    await this.clockOutButton.scrollIntoViewIfNeeded();
    await this.clockOutButton.click();
    await this.page.waitForTimeout(3000);
  }
}
