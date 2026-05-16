import { Page } from '@playwright/test';

export class InventoryPage {
  constructor(private page: Page) {}

  addToCartButton = (itemName: string) =>
    this.page.locator(`[data-test="add-to-cart-${itemName}"]`);

  removeButton = (itemName: string) =>
    this.page.locator(`[data-test="remove-${itemName}"]`);

  shoppingCartBadge = () =>
    this.page.locator('.shopping_cart_badge');

  shoppingCartLink = () =>
    this.page.locator('.shopping_cart_link');

  sortDropdown = () =>
    this.page.locator('[data-test="product-sort-container"]');

  async addItemToCart(itemName: string) {
    await this.addToCartButton(itemName).click();
  }

  async removeItem(itemName: string) {
    await this.removeButton(itemName).click();
  }

  async openCart() {
    await this.shoppingCartLink().click();
  }

  async getCartCount(): Promise<number> {
    if (await this.shoppingCartBadge().count() === 0) {
      return 0;
    }

    const text = await this.shoppingCartBadge().innerText();
    return parseInt(text, 10);
  }

  async selectSortOption(option: string) {
    await this.sortDropdown().selectOption(option);
  }

  async getProductNames(): Promise<string[]> {
    return await this.page.locator('.inventory_item_name').allTextContents();
  }

  async getProductPrices(): Promise<number[]> {
    const priceTexts = await this.page.locator('.inventory_item_price').allTextContents();
    return priceTexts.map(price => parseFloat(price.replace('$', '')));
  }
}