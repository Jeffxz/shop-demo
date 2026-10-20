import { Suspense } from "react";
import { LoginForm } from "@/components/login-form";

export default function LoginPage() {
  return (
    <main className="flex flex-1 items-center justify-center p-6">
      <div className="w-full max-w-sm rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
        <div className="mb-6 text-center">
          <div className="text-4xl">🛍️</div>
          <h1 className="mt-2 text-2xl font-semibold">Sign in to Demo Shop</h1>
          <p className="mt-1 text-sm text-slate-500">
            Simulated login — any email and a password of 4+ characters works.
          </p>
        </div>
        <Suspense>
          <LoginForm />
        </Suspense>
      </div>
    </main>
  );
}
