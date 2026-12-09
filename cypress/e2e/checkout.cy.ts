const purchases = [
  { category: "electronics", categoryName: "Electronics", product: "Mechanical Keyboard", price: "$89.00" },
  { category: "clothing", categoryName: "Clothing", product: "Denim Jacket", price: "$79.00" },
];

describe("Login", () => {
  it("redirects anonymous visitors to the login page", () => {
    cy.visit("/cart");
    cy.location("pathname").should("eq", "/login");
    cy.location("search").should("include", "next=%2Fcart");
  });

  it("signs in with the demo account", () => {
    cy.signIn();
    cy.contains("h1", "Welcome to Demo Shop").should("be.visible");
  });
});

describe("Checkout", () => {
  for (const { category, categoryName, product, price } of purchases) {
    it(`purchases ${product} from ${category} through the cart`, () => {
      cy.signIn();
      cy.contains("h1", "Welcome to Demo Shop").should("be.visible");

      cy.contains("section", "Shop by category").contains("a", categoryName).click();
      cy.location("pathname").should("eq", `/category/${category}`);
      cy.contains("a", product).click();
      cy.contains("h1", product).should("be.visible");
      cy.contains("button", "Add to cart").click();
      cy.contains(`Added 1 × ${product} to cart.`).should("be.visible");
      cy.contains("a", "View cart").click();

      cy.contains("h1", "Your cart").should("be.visible");
      cy.contains("a", product).should("be.visible");
      cy.contains("aside", "Total").should("contain.text", price);
      cy.contains("a", "Proceed to checkout").click();

      cy.contains("h1", "Checkout").should("be.visible");
      cy.contains("li", `${product} × 1`).should("be.visible");
      cy.contains("button", `Pay ${price}`).click();

      cy.location("pathname").should("match", /^\/orders\/ORD-[A-Z0-9]+$/);
      cy.contains("h1", "Thanks for your order!").should("be.visible");
      cy.contains("li", `${product} × 1`).should("be.visible");
      cy.contains("1 Demo Street").should("be.visible");
      cy.contains("Card ending in 4242").should("be.visible");
      cy.contains("a", /Cart/).click();
      cy.contains("Your cart is empty.").should("be.visible");
    });
  }
});
