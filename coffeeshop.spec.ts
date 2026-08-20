import { test, expect } from '@playwright/test';

const url = 'https://seleniumbase.io/coffee/';

test('Coffee_001 - Verify total price once buy one coffee', async ({ page }) => {
  await page.goto(url);

  
  const cafeLatte = page.getByRole('listitem').filter({
    hasText: 'Cafe Latte'
  });
  await cafeLatte.getByRole('button').click();

  
  await page.getByRole('link', { name: /cart/i }).click();

  
  await expect(page.getByText('Total: $16.00')).toBeVisible();
});


test('Coffee_002 - Verify total price once buy three coffee', async ({ page }) => {
  await page.goto(url);

  
  const mocha = page.getByRole('listitem').filter({
    hasText: 'Mocha'
  });
  await mocha.getByRole('button').click();

  
  const flatWhite = page.getByRole('listitem').filter({
    hasText: 'Flat White'
  });
  await flatWhite.getByRole('button').click();

  
  const cappuccino = page.getByRole('listitem').filter({
    hasText: 'Cappuccino'
  });
  await cappuccino.getByRole('button').click();

  
  await page.getByRole('link', { name: /cart/i }).click();

  
  await expect(page.getByText('Total: $45.00')).toBeVisible();
});


test('Coffee_003 - Verify total price once buy same coffee 2 units', async ({ page }) => {
  await page.goto(url);

  
  const americano = page.getByRole('listitem').filter({
    hasText: 'Americano'
  });
  await americano.getByRole('button').click();

  
  await page.getByRole('link', { name: /cart/i }).click();

  
  await page.getByRole('button', { name: '+' }).click();

  
  await expect(page.getByText('Total: $14.00')).toBeVisible();
});