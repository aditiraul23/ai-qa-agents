import { Page, Locator } from '@playwright/test';

export class InventoryPage {
  readonly title: Locator;

  constructor(private readonly page: Page) {
    this.title = page.locator('[data-test="title"]');
  }

  async goto() {
    await this.page.goto('/inventory.html');
  }
}
