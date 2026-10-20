import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { formatPrice } from "@/lib/catalog";
import { getUser, orders } from "@/lib/session";

async function OrderDetails({ params }: { params: Promise<{ id: string }> }) {
  const [{ id }, user] = await Promise.all([params, getUser()]);
  const order = orders.get(id);
  if (!order || order.user.email !== user?.email) notFound();

  return (
    <div className="mx-auto max-w-2xl rounded-2xl border border-slate-200 bg-white p-8">
      <div className="text-center">
        <div className="text-5xl">🎉</div>
        <h1 className="mt-3 text-2xl font-semibold">Thanks for your order!</h1>
        <p className="mt-1 text-slate-500">
          Order <span className="font-mono">{order.id}</span> · {new Date(order.createdAt).toLocaleString()}
        </p>
      </div>
      <ul className="mt-8 divide-y divide-slate-200">
        {order.lines.map(({ product, quantity, lineTotal }) => (
          <li key={product.id} className="flex justify-between py-3">
            <span>
              {product.emoji} {product.name} × {quantity}
            </span>
            <span>{formatPrice(lineTotal)}</span>
          </li>
        ))}
      </ul>
      <div className="flex justify-between border-t border-slate-200 pt-4 text-lg font-semibold">
        <span>Total paid</span>
        <span>{formatPrice(order.total)}</span>
      </div>
      <div className="mt-6 grid gap-4 text-sm text-slate-600 sm:grid-cols-2">
        <div>
          <div className="font-medium text-slate-900">Ship to</div>
          {order.shipping.fullName}
          <br />
          {order.shipping.address}
          <br />
          {order.shipping.city} {order.shipping.zip}
        </div>
        <div>
          <div className="font-medium text-slate-900">Payment</div>
          Card ending in {order.cardLast4}
        </div>
      </div>
      <Link
        href="/"
        className="mt-8 block rounded-lg bg-indigo-600 py-2.5 text-center font-medium text-white hover:bg-indigo-700"
      >
        Continue shopping
      </Link>
    </div>
  );
}

export default function OrderPage({ params }: PageProps<"/orders/[id]">) {
  return (
    <Suspense fallback={<div className="mx-auto h-96 max-w-2xl animate-pulse rounded-2xl bg-slate-100" />}>
      <OrderDetails params={params} />
    </Suspense>
  );
}
