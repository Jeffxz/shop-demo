declare global {
  // eslint-disable-next-line @typescript-eslint/no-namespace
  namespace Cypress {
    interface Chainable {
      signIn(email?: string, password?: string): Chainable<void>;
    }
  }
}

Cypress.Commands.add("signIn", (email = "demo@example.com", password = "demo") => {
  cy.visit("/");
  cy.contains("h1, h2", "Sign in to Demo Shop").should("be.visible");
  cy.get('input[name="email"]').clear().type(email);
  cy.get('input[name="password"]').clear().type(password);
  cy.contains("button", "Sign in").click();
});

export {};
