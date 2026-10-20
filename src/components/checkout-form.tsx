"use client";

import { useActionState } from "react";
import { placeOrder } from "@/lib/actions";

const input =
  "mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200";

function Field({ label, className, ...props }: { label: string } & React.ComponentProps<"input">) {
  return (
    <label className={`block ${className ?? ""}`}>
      <span className="text-sm font-medium">{label}</span>
      <input className={input} required {...props} />
    </label>
  );
}

export function CheckoutForm({ defaultName, total }: { defaultName: string; total: string }) {
  const [state, action, pending] = useActionState(placeOrder, {});

  return (
    <form action={action} className="space-y-6 rounded-2xl border border-slate-200 bg-white p-6">
      <fieldset className="grid grid-cols-2 gap-4">
        <legend className="mb-2 font-semibold">Shipping</legend>
        <Field label="Full name" name="fullName" defaultValue={defaultName} className="col-span-2" />
        <Field label="Address" name="address" defaultValue="1 Demo Street" className="col-span-2" />
        <Field label="City" name="city" defaultValue="Springfield" />
        <Field label="ZIP" name="zip" defaultValue="12345" />
      </fieldset>
      <fieldset className="grid grid-cols-2 gap-4">
        <legend className="mb-2 font-semibold">Payment (fake)</legend>
        <Field label="Card number" name="card" defaultValue="4242 4242 4242 4242" inputMode="numeric" className="col-span-2" />
        <Field label="Expiry (MM/YY)" name="expiry" defaultValue="12/30" />
        <Field label="CVC" name="cvc" defaultValue="123" inputMode="numeric" />
      </fieldset>
      {state.error && <p className="text-sm text-red-600">{state.error}</p>}
      <button
        disabled={pending}
        className="w-full rounded-lg bg-indigo-600 py-3 font-medium text-white hover:bg-indigo-700 disabled:opacity-60"
      >
        {pending ? "Processing payment…" : `Pay ${total}`}
      </button>
    </form>
  );
}
