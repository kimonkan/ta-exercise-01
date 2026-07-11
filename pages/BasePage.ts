import { Page, Locator } from '@playwright/test';

export class BasePage {

  protected page: Page;

  // Common locators for all pages
  protected homeMenuLink: Locator;
  protected loginMenuLink: Locator;
  protected cartMenuLink: Locator;

  constructor(page: Page) {

    this.page = page;

    this.homeMenuLink = this.page.getByRole('link', { name: 'Home' });
    this.loginMenuLink = this.page.getByRole('link', { name: 'Login' });
    this.cartMenuLink = this.page.getByRole('link', { name: 'Cart' });
  }

  // Generic method to navigate to a specific path
  async navigateTo(path: string) {
    await this.page.goto(path);
  }

  async clickLoginMenuLink() {
    await this.loginMenuLink.click();
  }

  async clickHomeMenuLink() {
    await this.homeMenuLink.click();
  }

  async clickCartMenuLink() {
    await this.cartMenuLink.click();
  }
}