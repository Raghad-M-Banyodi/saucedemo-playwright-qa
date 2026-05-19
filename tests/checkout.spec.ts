import { test, expect } from '@playwright/test';
import { CartPage } from '../pages/CartPage';
import { InventoryPage } from '../pages/InventoryPage';
import { CheckoutPage } from '../pages/CheckoutPage';

test.describe('Checkout Feature', () => {
  let inventoryPage: InventoryPage;
  let cartPage: CartPage;
  let checkoutPage: CheckoutPage;

  test.beforeEach(async ({ page }) => {
    inventoryPage = new InventoryPage(page);
    cartPage = new CartPage(page);
    checkoutPage = new CheckoutPage(page);

    await page.goto('/inventory.html');
  });

  test('Complete checkout with one item', async () => {
    await inventoryPage.addItemToCart('sauce-labs-backpack');
    await inventoryPage.openCart();
    await cartPage.goToCheckout();

    await checkoutPage.fillCheckoutForm('Raghad', 'Bani Odeh', '00970');
    await checkoutPage.finishOrder();

    await expect(checkoutPage.completeHeader()).toHaveText('Thank you for your order!');
  });

  test('Complete checkout with multiple items', async () => {
    await inventoryPage.addItemToCart('sauce-labs-backpack');
    await inventoryPage.addItemToCart('sauce-labs-bike-light');
    await inventoryPage.openCart();
    await cartPage.goToCheckout();

    await checkoutPage.fillCheckoutForm('Raghad', 'Bani Odeh', '00970');
    await checkoutPage.finishOrder();

    await expect(checkoutPage.completeHeader()).toHaveText('Thank you for your order!');
  });

  test('Missing first name shows error message', async () => {
    await inventoryPage.addItemToCart('sauce-labs-backpack');
    await inventoryPage.openCart();
    await cartPage.goToCheckout();

    await checkoutPage.fillCheckoutForm('', 'Bani Odeh', '00970');

    await expect(checkoutPage.errorMessage()).toBeVisible();
  });

  test('Cancel checkout returns to cart page', async ({ page }) => {
    await inventoryPage.addItemToCart('sauce-labs-backpack');
    await inventoryPage.openCart();
    await cartPage.goToCheckout();

    await checkoutPage.cancelCheckout();

    await expect(page).toHaveURL(/cart\.html/);
  });
});