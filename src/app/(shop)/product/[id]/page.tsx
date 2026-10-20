import Link from "next/link";
import { notFound } from "next/navigation";
import { formatPrice, getCategory, getProduct, getProductsByCategory, products } from "@/lib/catalog";
import { AddToCartForm } from "@/components/add-to-cart-form";
import { ProductCard } from "@/components/product-card";

export function generateStaticParams() {
  return products.map((p) => ({ id: p.id }));
}

export default async function ProductPage({ params }: PageProps<"/product/[id]">) {
  const { id } = await params;
  const product = getProduct(id);
  if (!product) notFound();
  const category = getCategory(product.category)!;
  const related = getProductsByCategory(product.category).filter((p) => p.id !== product.id).slice(0, 4);

  return (
    <div className="space-y-12">
      <div>
        <nav className="mb-4 text-sm text-slate-500">
          <Link href="/" className="hover:underline">Home</Link> /{" "}
          <Link href={`/category/${category.slug}`} className="hover:underline">{category.name}</Link> /{" "}
          {product.name}
        </nav>
        <div className="grid gap-8 md:grid-cols-2">
          <div className="flex aspect-square items-center justify-center rounded-3xl border border-slate-200 bg-white text-[10rem]">
            {product.emoji}
          </div>
          <div>
            <h1 className="text-3xl font-semibold">{product.name}</h1>
            <div className="mt-2 text-amber-600">★ {product.rating.toFixed(1)} / 5</div>
            <div className="mt-4 text-3xl font-bold">{formatPrice(product.price)}</div>
            <p className="mt-4 text-slate-600">{product.summary}</p>
            <ul className="mt-4 list-inside list-disc space-y-1 text-sm text-slate-600">
              {product.details.map((d) => (
                <li key={d}>{d}</li>
              ))}
            </ul>
            <div className="mt-6">
              <AddToCartForm productId={product.id} />
            </div>
            <p className="mt-4 text-xs text-slate-400">Free shipping · 30-day returns (pretend)</p>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section>
          <h2 className="mb-4 text-xl font-semibold">More in {category.name}</h2>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
