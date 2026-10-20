"use server";

import { redirect } from "next/navigation";
import { refresh } from "next/cache";
import { getProduct } from "./catalog";
import {
  cartLines,
  cartTotal,
  clearSession,
  getCart,
  getUser,
  orders,
  saveCart,
  setUser,
  type Order,
} from "./session";

export type FormState = { error?: string; message?: string };

function safeNext(value: FormDataEntryValue | null) {
  const next = typeof value === "string" ? value : "/";
  return next.startsWith("/") && !next.startsWith("//") ? next : "/";
}

export async function login(_prev: FormState, formData: FormData): Promise<FormState> {
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");

  if (!/^\S+@\S+\.\S+$/.test(email)) return { error: "Enter a valid email address." };
  if (password.length < 4) return { error: "Password must be at least 4 characters." };

  const name = email.split("@")[0].replace(/^\w/, (c) => c.toUpperCase());
  await setUser({ name, email });
  redirect(safeNext(formData.get("next")));
}

export async function logout() {
  await clearSession();
  redirect("/login");
}

export async function addToCart(_prev: FormState, formData: FormData): Promise<FormState> {
  const id = String(formData.get("productId"));
  const quantity = Math.max(1, Math.min(10, Number(formData.get("quantity")) || 1));
  const product = getProduct(id);
  if (!product) return { error: "Product not found." };

  const cart = await getCart();
  cart[id] = Math.min(10, (cart[id] ?? 0) + quantity);
  await saveCart(cart);
  refresh();

  if (formData.get("intent") === "buy") redirect("/checkout");
  return { message: `Added ${quantity} × ${product.name} to cart.` };
}

export async function updateCartItem(formData: FormData) {
  const id = String(formData.get("productId"));
  const quantity = Number(formData.get("quantity"));
  const cart = await getCart();
  if (quantity > 0) cart[id] = Math.min(10, quantity);
  else delete cart[id];
  await saveCart(cart);
  refresh();
}

export async function placeOrder(_prev: FormState, formData: FormData): Promise<FormState> {
  const user = await getUser();
  if (!user) redirect("/login");

  const lines = cartLines(await getCart());
  if (lines.length === 0) return { error: "Your cart is empty." };

  const field = (k: string) => String(formData.get(k) ?? "").trim();
  const shipping = { fullName: field("fullName"), address: field("address"), city: field("city"), zip: field("zip") };
  const card = field("card").replace(/\s+/g, "");

  if (Object.values(shipping).some((v) => !v)) return { error: "Please fill in all shipping fields." };
  if (!/^\d{16}$/.test(card)) return { error: "Card number must be 16 digits (try 4242 4242 4242 4242)." };
  if (!/^\d{2}\/\d{2}$/.test(field("expiry"))) return { error: "Expiry must be MM/YY." };
  if (!/^\d{3,4}$/.test(field("cvc"))) return { error: "CVC must be 3 or 4 digits." };

  // Simulate payment processing latency.
  await new Promise((r) => setTimeout(r, 800));

  const order: Order = {
    id: `ORD-${Date.now().toString(36).toUpperCase()}`,
    user,
    lines,
    total: cartTotal(lines),
    shipping,
    cardLast4: card.slice(-4),
    createdAt: new Date().toISOString(),
  };
  orders.set(order.id, order);
  await saveCart({});
  redirect(`/orders/${order.id}`);
}
