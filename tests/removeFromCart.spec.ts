import { test, expect } from '@playwright/test';
import { InventoryPage } from '../Pages/InventoryPage';
import { CartPage } from '../Pages/CartPage';

test.describe('Remove From Cart Feature', () => {
  let inventoryPage: InventoryPage;
  let cartPage: CartPage;

  test.beforeEach(async ({ page }) => {
    inventoryPage = new InventoryPage(page);
    cartPage = new CartPage(page);

    await page.goto('/inventory.html');
  });

  test('Add one item, remove it, and verify cart is empty', async () => {
    await inventoryPage.addItemToCart('sauce-labs-backpack');

    expect(await inventoryPage.getCartCount()).toBe(1);

    await inventoryPage.openCart();

    expect(await cartPage.isItemInCart('Sauce Labs Backpack')).toBeTruthy();

    await cartPage.removeItemFromCart('sauce-labs-backpack');

    expect(await cartPage.getCartItemsCount()).toBe(0);
  });

  test('Add multiple items, remove one, then remove next and verify cart is empty', async () => {
    await inventoryPage.addItemToCart('sauce-labs-backpack');
    await inventoryPage.addItemToCart('sauce-labs-bike-light');

    expect(await inventoryPage.getCartCount()).toBe(2);

    await inventoryPage.openCart();

    await cartPage.removeItemFromCart('sauce-labs-backpack');

    expect(await cartPage.isItemInCart('Sauce Labs Backpack')).toBeFalsy();
    expect(await cartPage.isItemInCart('Sauce Labs Bike Light')).toBeTruthy();
    expect(await cartPage.getCartItemsCount()).toBe(1);

    await cartPage.removeItemFromCart('sauce-labs-bike-light');

    expect(await cartPage.getCartItemsCount()).toBe(0);
  });

  test('Continue shopping button returns to inventory page', async ({ page }) => {
    await inventoryPage.addItemToCart('sauce-labs-backpack');
    await inventoryPage.openCart();

    await cartPage.continueShopping();

    await expect(page).toHaveURL(/inventory\.html/);
  });
});