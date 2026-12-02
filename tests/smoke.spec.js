import { test, expect } from '@playwright/test';

test('home page loads with its main heading', async ({ page }) => {
  await page.goto('./');

  await expect(page).toHaveTitle('ProtoCommerce');
  await expect(
    page.getByRole('heading', { name: 'Protractor Tutorial' }),
  ).toBeVisible();
});

test('name and email fields accept input', async ({ page }) => {
  await page.goto('./');

  const nameInput = page.locator('form input[name="name"]');
  const emailInput = page.locator('form input[name="email"]');

  await nameInput.fill('Taylor Tester');
  await emailInput.fill('taylor@example.com');

  await expect(nameInput).toHaveValue('Taylor Tester');
  await expect(emailInput).toHaveValue('taylor@example.com');
});

test('gender and ice cream checkbox can be selected', async ({ page }) => {
  await page.goto('./');

  await page.locator('select').selectOption({ label: 'Female' });
  const iceCreamCheckbox = page.getByRole('checkbox', {
    name: 'Check me out if you Love IceCreams!',
  });
  await iceCreamCheckbox.check();

  await expect(page.locator('select')).toHaveValue('Female');
  await expect(iceCreamCheckbox).toBeChecked();
});
