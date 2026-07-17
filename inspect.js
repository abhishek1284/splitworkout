const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();
  await page.goto('https://workspilt.vercel.app/');
  await page.getByRole('button', { name: 'Add People' }).click();
  for (const name of ['Alice', 'Bob', 'Zaas']) {
    await page.locator("input[placeholder='Add a person']").fill(name);
    await page.getByRole('button', { name: 'Add' }).click();
    await page.waitForTimeout(400);
  }
  await page.getByRole('button', { name: 'Continue to New Split' }).click();
  await page.waitForTimeout(2000);
  console.log(await page.locator('body').innerText());
  await browser.close();
})();
