"use client";

import { useActionState } from "react";
import Link from "next/link";
import { addToCart } from "@/lib/actions";

export function AddToCartForm({ productId }: { productId: string }) {
  const [state, action, pending] = useActionState(addToCart, {});

  return (
    <form action={action} className="space-y-3">
      <input type="hidden" name="productId" value={productId} />
      <label className="flex items-center gap-3 text-sm">
        Quantity
        <select name="quantity" defaultValue="1" className="rounded-lg border border-slate-300 bg-white px-3 py-2">
          {Array.from({ length: 10 }, (_, i) => (
            <option key={i + 1} value={i + 1}>
              {i + 1}
            </option>
          ))}
        </select>
      </label>
      <div className="flex gap-3">
        <button
          name="intent"
          value="add"
          disabled={pending}
          className="flex-1 rounded-lg border border-indigo-600 py-2.5 font-medium text-indigo-700 hover:bg-indigo-50 disabled:opacity-60"
        >
          Add to cart
        </button>
        <button
          name="intent"
          value="buy"
          disabled={pending}
          className="flex-1 rounded-lg bg-indigo-600 py-2.5 font-medium text-white hover:bg-indigo-700 disabled:opacity-60"
        >
          Buy now
        </button>
      </div>
      {state.message && (
        <p className="text-sm text-green-700">
          ✓ {state.message}{" "}
          <Link href="/cart" className="font-medium underline">
            View cart
          </Link>
        </p>
      )}
      {state.error && <p className="text-sm text-red-600">{state.error}</p>}
    </form>
  );
}
