import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('/');
});

test('lands on the up page with the counter at zero', async ({ page }) => {
  await expect(page).toHaveURL(/\/up$/);
  await expect(page.locator('.counter__value')).toHaveText('0');
});

test('increases the counter from the up page', async ({ page }) => {
  const button = page.getByRole('button', { name: 'Increase counter' });
  await button.click();
  await button.click();
  await expect(page.locator('.counter__value')).toHaveText('2');
});

test('decreases the counter from the down page', async ({ page }) => {
  await page.getByRole('link', { name: 'Down' }).click();
  await page.getByRole('button', { name: 'Decrease counter' }).click();
  await expect(page.locator('.counter__value')).toHaveText('-1');
});

test('keeps the counter after a reload', async ({ page }) => {
  await page.getByRole('button', { name: 'Increase counter' }).click();
  await page.reload();
  await expect(page.locator('.counter__value')).toHaveText('1');
});

test('resets the counter when the birthdate is over 18', async ({ page }) => {
  await page.getByRole('button', { name: 'Increase counter' }).click();
  await page.getByRole('link', { name: 'Reset' }).click();
  await page.locator('input[type=date]').fill('1990-05-15');
  await page.getByRole('button', { name: 'Validate' }).click();
  await expect(page.locator('.counter__value')).toHaveText('0');
});
