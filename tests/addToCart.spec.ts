import { test, expect } from '@playwright/test';
import { CartPage } from '../pages/CartPage';
import { InventoryPage } from '../pages/InventoryPage';

test.describe('Add to Cart Feature', () => {
  let inventoryPage: InventoryPage;
  let cartPage: CartPage;

  test.beforeEach(async ({ page }) => {
    inventoryPage = new InventoryPage(page);
    cartPage = new CartPage(page);

    await page.goto('/inventory.html');
  });

  test('Add a single item to cart and verify it in cart', async () => {
    await inventoryPage.addItemToCart('sauce-labs-backpack');

    const count = await inventoryPage.getCartCount();
    expect(count).toBe(1);

    await inventoryPage.openCart();

    const itemVisible = await cartPage.isItemInCart('Sauce Labs Backpack');
    expect(itemVisible).toBeTruthy();
  });

  test('Add multiple items to cart and verify cart count', async () => {
    await inventoryPage.addItemToCart('sauce-labs-backpack');
    await inventoryPage.addItemToCart('sauce-labs-bike-light');

    const count = await inventoryPage.getCartCount();
    expect(count).toBe(2);

    await inventoryPage.openCart();

    expect(await cartPage.isItemInCart('Sauce Labs Backpack')).toBeTruthy();
    expect(await cartPage.isItemInCart('Sauce Labs Bike Light')).toBeTruthy();
  });
});