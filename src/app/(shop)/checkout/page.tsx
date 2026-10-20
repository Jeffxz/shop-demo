import Link from "next/link";
import { Suspense } from "react";
import { formatPrice } from "@/lib/catalog";
import { cartLines, cartTotal, getCart, getUser } from "@/lib/session";
import { CheckoutForm } from "@/components/checkout-form";

async function Checkout() {
  const [user, cart] = await Promise.all([getUser(), getCart()]);
  const lines = cartLines(cart);

  if (lines.length === 0) {
    return (
      <p className="text-slate-500">
        Nothing to check out.{" "}
        <Link href="/" className="font-medium text-indigo-600 hover:underline">Go shopping →</Link>
      </p>
    );
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_340px]">
      <CheckoutForm defaultName={user?.name ?? ""} total={formatPrice(cartTotal(lines))} />
      <aside className="h-fit rounded-2xl border border-slate-200 bg-white p-6">
        <h2 className="mb-4 font-semibold">Order summary</h2>
        <ul className="space-y-3 text-sm">
          {lines.map(({ product, quantity, lineTotal }) => (
            <li key={product.id} className="flex justify-between gap-2">
              <span>
                {product.emoji} {product.name} × {quantity}
              </span>
              <span>{formatPrice(lineTotal)}</span>
            </li>
          ))}
        </ul>
        <div className="mt-4 flex justify-between border-t border-slate-200 pt-4 font-semibold">
          <span>Total</span>
          <span>{formatPrice(cartTotal(lines))}</span>
        </div>
      </aside>
    </div>
  );
}

export default function CheckoutPage() {
  return (
    <div>
      <h1 className="mb-6 text-2xl font-semibold">Checkout</h1>
      <Suspense fallback={<div className="h-64 animate-pulse rounded-2xl bg-slate-100" />}>
        <Checkout />
      </Suspense>
    </div>
  );
}
