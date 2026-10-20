import Link from "next/link";
import { formatPrice, type Product } from "@/lib/catalog";

export function ProductCard({ product }: { product: Product }) {
  return (
    <Link
      href={`/product/${product.id}`}
      className="group flex flex-col rounded-2xl border border-slate-200 bg-white p-4 transition hover:-translate-y-0.5 hover:shadow-md"
    >
      <div className="flex aspect-square items-center justify-center rounded-xl bg-slate-100 text-6xl transition group-hover:scale-[1.02]">
        {product.emoji}
      </div>
      <h3 className="mt-3 font-medium">{product.name}</h3>
      <p className="mt-1 line-clamp-2 text-sm text-slate-500">{product.summary}</p>
      <div className="mt-auto flex items-center justify-between pt-3">
        <span className="font-semibold">{formatPrice(product.price)}</span>
        <span className="text-sm text-amber-600">★ {product.rating.toFixed(1)}</span>
      </div>
    </Link>
  );
}
