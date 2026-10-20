import Link from "next/link";
import { Suspense } from "react";
import { formatPrice } from "@/lib/catalog";
import { cartLines, cartTotal, getCart } from "@/lib/session";
import { updateCartItem } from "@/lib/actions";

async function CartContents() {
  const lines = cartLines(await getCart());

  if (lines.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center">
        <p className="text-slate-500">Your cart is empty.</p>
        <Link href="/" className="mt-4 inline-block font-medium text-indigo-600 hover:underline">
          Continue shopping →
        </Link>
      </div>
    );
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_320px]">
      <ul className="divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white">
        {lines.map(({ product, quantity, lineTotal }) => (
          <li key={product.id} className="flex items-center gap-4 p-4">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-3xl">
              {product.emoji}
            </div>
            <div className="min-w-0 flex-1">
              <Link href={`/product/${product.id}`} className="font-medium hover:underline">
                {product.name}
              </Link>
              <div className="text-sm text-slate-500">{formatPrice(product.price)} each</div>
            </div>
            <form action={updateCartItem} className="flex items-center gap-2">
              <input type="hidden" name="productId" value={product.id} />
              <button name="quantity" value={quantity - 1} className="h-8 w-8 rounded-lg border border-slate-300 hover:bg-slate-100" aria-label="Decrease">−</button>
              <span className="w-6 text-center">{quantity}</span>
              <button name="quantity" value={quantity + 1} disabled={quantity >= 10} className="h-8 w-8 rounded-lg border border-slate-300 hover:bg-slate-100 disabled:opacity-40" aria-label="Increase">+</button>
              <button name="quantity" value={0} className="ml-2 text-sm text-red-600 hover:underline">Remove</button>
            </form>
            <div className="w-24 text-right font-semibold">{formatPrice(lineTotal)}</div>
          </li>
        ))}
      </ul>
      <aside className="h-fit rounded-2xl border border-slate-200 bg-white p-6">
        <div className="flex justify-between text-slate-600">
          <span>Subtotal</span>
          <span>{formatPrice(cartTotal(lines))}</span>
        </div>
        <div className="mt-2 flex justify-between text-slate-600">
          <span>Shipping</span>
          <span>Free</span>
        </div>
        <div className="mt-4 flex justify-between border-t border-slate-200 pt-4 text-lg font-semibold">
          <span>Total</span>
          <span>{formatPrice(cartTotal(lines))}</span>
        </div>
        <Link
          href="/checkout"
          className="mt-6 block rounded-lg bg-indigo-600 py-2.5 text-center font-medium text-white hover:bg-indigo-700"
        >
          Proceed to checkout
        </Link>
      </aside>
    </div>
  );
}

export default function CartPage() {
  return (
    <div>
      <h1 className="mb-6 text-2xl font-semibold">Your cart</h1>
      <Suspense fallback={<div className="h-40 animate-pulse rounded-2xl bg-slate-100" />}>
        <CartContents />
      </Suspense>
    </div>
  );
}
