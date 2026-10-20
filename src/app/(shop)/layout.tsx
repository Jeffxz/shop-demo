import Link from "next/link";
import { Suspense } from "react";
import { categories } from "@/lib/catalog";
import { getCart, getUser } from "@/lib/session";
import { logout } from "@/lib/actions";

async function UserMenu() {
  const [user, cart] = await Promise.all([getUser(), getCart()]);
  const count = Object.values(cart).reduce((a, b) => a + b, 0);

  return (
    <div className="flex items-center gap-4 text-sm">
      <Link href="/cart" className="relative rounded-lg px-2 py-1 hover:bg-slate-100">
        🛒 Cart
        {count > 0 && (
          <span className="ml-1 rounded-full bg-indigo-600 px-2 py-0.5 text-xs font-semibold text-white">
            {count}
          </span>
        )}
      </Link>
      {user && <span className="hidden text-slate-600 sm:inline">Hi, {user.name}</span>}
      <form action={logout}>
        <button className="rounded-lg border border-slate-300 px-3 py-1 hover:bg-slate-100">Sign out</button>
      </form>
    </div>
  );
}

export default function ShopLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      <header className="sticky top-0 z-10 border-b border-slate-200 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
          <Link href="/" className="text-lg font-bold">
            🛍️ Demo Shop
          </Link>
          <nav className="hidden gap-1 md:flex">
            {categories.map((c) => (
              <Link
                key={c.slug}
                href={`/category/${c.slug}`}
                className="rounded-lg px-3 py-1 text-sm text-slate-600 hover:bg-slate-100 hover:text-slate-900"
              >
                {c.name}
              </Link>
            ))}
          </nav>
          <Suspense fallback={<div className="h-8 w-40 animate-pulse rounded bg-slate-100" />}>
            <UserMenu />
          </Suspense>
        </div>
      </header>
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8">{children}</main>
      <footer className="border-t border-slate-200 py-6 text-center text-xs text-slate-400">
        Demo store — no real payments are processed.
      </footer>
    </>
  );
}
