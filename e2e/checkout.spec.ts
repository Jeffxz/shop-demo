import { expect, test } from "@playwright/test";

for (const { category, categoryLink, product, price } of [
  { category: "electronics", categoryLink: /Electronics Gadgets and gear/, product: "Mechanical Keyboard", price: "$89.00" },
  { category: "clothing", categoryLink: /Clothing Everyday apparel/, product: "Denim Jacket", price: "$79.00" },
]) {
  test(`purchases ${product} from ${category} through the cart`, async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("heading", { name: "Sign in to Demo Shop" })).toBeVisible();
    await page.getByLabel("Email").fill("demo@example.com");
    await page.getByLabel("Password").fill("demo");
    await page.getByRole("button", { name: "Sign in" }).click();

    await expect(page.getByRole("heading", { name: "Welcome to Demo Shop" })).toBeVisible();
    await page.getByRole("link", { name: categoryLink }).click();
    await expect(page).toHaveURL(new RegExp(`/category/${category}$`));
    await page.getByRole("link", { name: new RegExp(product) }).click();
    await expect(page.getByRole("heading", { name: product })).toBeVisible();
    await page.getByRole("button", { name: "Add to cart" }).click();
    await expect(page.getByText(`Added 1 × ${product} to cart.`)).toBeVisible();
    await page.getByRole("link", { name: "View cart" }).click();

    await expect(page.getByRole("heading", { name: "Your cart" })).toBeVisible();
    await expect(page.getByRole("link", { name: product })).toBeVisible();
    await expect(page.getByRole("complementary").getByText("Total", { exact: true }).locator("..")).toContainText(price);
    await page.getByRole("link", { name: "Proceed to checkout" }).click();

    await expect(page.getByRole("heading", { name: "Checkout" })).toBeVisible();
    await expect(page.getByRole("listitem").filter({ hasText: `${product} × 1` })).toBeVisible();
    await page.getByRole("button", { name: `Pay ${price}` }).click();

    await expect(page).toHaveURL(/\/orders\/ORD-[A-Z0-9]+$/);
    await expect(page.getByRole("heading", { name: "Thanks for your order!" })).toBeVisible();
    await expect(page.getByRole("listitem").filter({ hasText: `${product} × 1` })).toBeVisible();
    await expect(page.getByText("Total paid", { exact: true }).filter({ visible: true }).locator("..")).toContainText(price);
    await expect(page.getByText("1 Demo Street")).toBeVisible();
    await expect(page.getByText("Card ending in 4242")).toBeVisible();
    await page.getByRole("link", { name: /Cart/ }).click();
    await expect(page.getByText("Your cart is empty.")).toBeVisible();
  });
}
