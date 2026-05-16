import { test, expect } from '@playwright/test';
import { InventoryPage } from '../Pages/InventoryPage';

test.describe('Sort Feature', () => {
  let inventoryPage: InventoryPage;

  test.beforeEach(async ({ page }) => {
    inventoryPage = new InventoryPage(page);

    await page.goto('/inventory.html');
  });

  test('Sort products by Name from A to Z', async () => {
    await inventoryPage.selectSortOption('az');

    const names = await inventoryPage.getProductNames();
    const sortedNames = [...names].sort();

    expect(names).toEqual(sortedNames);
  });

  test('Sort products by Price from High to Low', async () => {
    await inventoryPage.selectSortOption('hilo');

    const prices = await inventoryPage.getProductPrices();
    const sortedPrices = [...prices].sort((a, b) => b - a);

    expect(prices).toEqual(sortedPrices);
  });
});