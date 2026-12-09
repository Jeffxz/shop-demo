import { type Locator, type Page } from "@playwright/test";

export class CatalogPage {
  readonly welcomeHeading: Locator;

  constructor(private readonly page: Page) {
    this.welcomeHeading = page.getByRole("heading", { name: "Welcome to Demo Shop" });
  }

  async openCategory(name: string) {
    const categories = this.page
      .locator("section")
      .filter({ has: this.page.getByRole("heading", { name: "Shop by category" }) });
    await categories.getByRole("link", { name }).click();
  }

  async openProduct(name: string) {
    await this.page
      .getByRole("link")
      .filter({ has: this.page.getByRole("heading", { name, exact: true }) })
      .click();
  }
}
