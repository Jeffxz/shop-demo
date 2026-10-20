import { cookies } from "next/headers";
import { getProduct, type Product } from "./catalog";
import { SESSION_COOKIE } from "./constants";

// Simulated auth/cart state stored in plain cookies. Demo only — not secure.
const CART_COOKIE = "demo_cart";

export type User = { name: string; email: string };
export type Cart = Record<string, number>;
export type CartLine = { product: Product; quantity: number; lineTotal: number };

export type Order = {
  id: string;
  user: User;
  lines: CartLine[];
  total: number;
  shipping: { fullName: string; address: string; city: string; zip: string };
  cardLast4: string;
  createdAt: string;
};

function parse<T>(raw: string | undefined): T | null {
  if (!raw) return null;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return null;
  }
}

export async function getUser() {
  return parse<User>((await cookies()).get(SESSION_COOKIE)?.value);
}

export async function setUser(user: User) {
  (await cookies()).set(SESSION_COOKIE, JSON.stringify(user), { httpOnly: true, path: "/", sameSite: "lax" });
}

export async function clearSession() {
  const store = await cookies();
  store.delete(SESSION_COOKIE);
  store.delete(CART_COOKIE);
}

export async function getCart(): Promise<Cart> {
  return parse<Cart>((await cookies()).get(CART_COOKIE)?.value) ?? {};
}

export async function saveCart(cart: Cart) {
  (await cookies()).set(CART_COOKIE, JSON.stringify(cart), { httpOnly: true, path: "/", sameSite: "lax" });
}

export function cartLines(cart: Cart): CartLine[] {
  return Object.entries(cart).flatMap(([id, quantity]) => {
    const product = getProduct(id);
    return product && quantity > 0 ? [{ product, quantity, lineTotal: product.price * quantity }] : [];
  });
}

export function cartTotal(lines: CartLine[]) {
  return lines.reduce((sum, l) => sum + l.lineTotal, 0);
}

// In-memory order store; kept on globalThis so it survives dev hot reloads.
const globalStore = globalThis as unknown as { __orders?: Map<string, Order> };
export const orders = (globalStore.__orders ??= new Map<string, Order>());
