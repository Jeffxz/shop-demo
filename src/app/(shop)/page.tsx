import Link from "next/link";
import { categories, getProductsByCategory, products } from "@/lib/catalog";
import { ProductCard } from "@/components/product-card";

export default function HomePage() {
  const featured = [...products].sort((a, b) => b.rating - a.rating).slice(0, 4);

  return (
    <div className="space-y-12">
      <section className="rounded-3xl bg-gradient-to-br from-indigo-600 to-violet-600 px-8 py-12 text-white">
        <h1 className="text-3xl font-bold sm:text-4xl">Welcome to Demo Shop</h1>
        <p className="mt-2 max-w-xl text-indigo-100">
          Browse categories, open a product, add it to your cart and check out. Everything is simulated.
        </p>
      </section>

      <section>
        <h2 className="mb-4 text-xl font-semibold">Shop by category</h2>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {categories.map((c) => (
            <Link
              key={c.slug}
              href={`/category/${c.slug}`}
              className="rounded-2xl border border-slate-200 bg-white p-6 transition hover:border-indigo-300 hover:shadow-md"
            >
              <div className="text-4xl">{c.emoji}</div>
              <div className="mt-3 font-medium">{c.name}</div>
              <div className="text-sm text-slate-500">
                {c.description} · {getProductsByCategory(c.slug).length} items
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section>
        <h2 className="mb-4 text-xl font-semibold">Top rated</h2>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {featured.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>
    </div>
  );
}
