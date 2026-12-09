"use client";

import { useState } from "react";
import Link from "next/link";
import FormField, { inputClass } from "@/components/FormField";
import OrderSummary from "@/components/OrderSummary";
import PageHeader from "@/components/PageHeader";
import { useCart } from "@/context/CartContext";

// Rupandehi district, Lumbini Province — the Bhairahawa–Butwal corridor.
const deliveryAreas = ["Butwal", "Tilottama", "Siddharthanagar (Bhairahawa)"];

const payments = [
  { id: "cod", label: "Cash on delivery", note: "Pay when your order arrives" },
  { id: "esewa", label: "eSewa", note: "Pay from your eSewa wallet" },
  { id: "khalti", label: "Khalti", note: "Pay from your Khalti wallet" },
];

export default function CheckoutPage() {
  const { items, clear } = useCart();
  const [payment, setPayment] = useState("cod");
  const [placed, setPlaced] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    // UI only for now — this will send the order to the Express API later.
    clear();
    setPlaced(true);
  }

  if (placed) {
    return (
      <main>
        <PageHeader title="Order placed" subtitle="Thank you. We'll call to confirm before we deliver." />
        <div className="mx-auto max-w-6xl px-4">
          <Link href="/" className="mt-8 inline-block text-sm text-ink underline underline-offset-4">Continue shopping</Link>
        </div>
      </main>
    );
  }

  if (items.length === 0) {
    return (
      <main>
        <PageHeader title="Checkout" subtitle="Your cart is empty." />
        <div className="mx-auto max-w-6xl px-4">
          <Link href="/" className="mt-8 inline-block text-sm text-ink underline underline-offset-4">Go to the shop</Link>
        </div>
      </main>
    );
  }

  return (
    <main>
      <PageHeader title="Checkout" />
      <form onSubmit={handleSubmit} className="mx-auto mt-8 grid max-w-6xl gap-10 px-4 lg:grid-cols-[1fr_320px]">
        <div className="space-y-12">
          <section>
            <h2 className="border-b border-line pb-3 font-medium text-ink">Delivery address</h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <FormField label="Full name">
                <input required className={inputClass} />
              </FormField>
              <FormField label="Phone">
                <input required type="tel" pattern="9[0-9]{9}" className={inputClass} placeholder="98XXXXXXXX" />
              </FormField>
              <FormField label="Area">
                <select required className={inputClass} defaultValue="">
                  <option value="" disabled>Select</option>
                  {deliveryAreas.map((a) => <option key={a}>{a}</option>)}
                </select>
              </FormField>
              <FormField label="Ward no.">
                <input required type="number" min={1} max={35} className={inputClass} />
              </FormField>
              <div className="sm:col-span-2">
                <FormField label="Street or landmark">
                  <input required className={inputClass} placeholder="e.g. near Traffic Chowk, blue gate" />
                </FormField>
              </div>
              <p className="text-xs text-muted sm:col-span-2">
                We currently deliver in Rupandehi, from Bhairahawa to Butwal.
              </p>
              <div className="sm:col-span-2">
                <FormField label="Note for the rider (optional)">
                  <textarea rows={2} className={inputClass} />
                </FormField>
              </div>
            </div>
          </section>

          <section>
            <h2 className="border-b border-line pb-3 font-medium text-ink">Payment</h2>
            <div className="mt-6 divide-y divide-line rounded-md border border-line bg-white">
              {payments.map((p) => (
                <label key={p.id} className="flex cursor-pointer items-center gap-3 px-4 py-3">
                  <input
                    type="radio"
                    name="payment"
                    value={p.id}
                    checked={payment === p.id}
                    onChange={() => setPayment(p.id)}
                    className="accent-sea"
                  />
                  <span className="text-sm text-ink">{p.label}</span>
                  <span className="text-sm text-muted">{p.note}</span>
                </label>
              ))}
            </div>
          </section>
        </div>

        <div className="lg:sticky lg:top-20 lg:self-start">
          <OrderSummary>
            <button type="submit" className="mt-5 w-full rounded-md bg-sea px-5 py-3 text-sm font-medium text-white hover:bg-sea-dark">
              Place order
            </button>
          </OrderSummary>
        </div>
      </form>
    </main>
  );
}
