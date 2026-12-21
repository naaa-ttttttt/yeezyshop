"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Lock } from "lucide-react";
import ImagePlaceholder from "@/components/ui/ImagePlaceholder";

// Sample order until the real bag exists.
const ITEMS = [
  { name: "Yeezy Slides 'Glow Green'", size: "EU 42", qty: 1, price: 45000 },
  { name: "Yeezy Slides 'Ochre'", size: "EU 43", qty: 1, price: 45000 },
];
const STATES = ["Lagos", "FCT Abuja", "Rivers", "Oyo", "Ogun", "Enugu", "Kano", "Other"];

const CARD = "flex flex-col gap-gutter-md rounded border border-outline-variant bg-surface-low p-gutter-lg";
const CARD_HEAD = "flex items-center justify-between border-b border-outline-variant pb-gutter-sm";
const H2 = "font-display text-headline-md text-on-surface";
const TAG = "font-mono text-mono-sm text-on-surface-variant";
const LABEL = "font-label text-label-lg text-on-surface";
const INPUT =
  "w-full rounded border bg-surface px-gutter-md py-3 text-on-surface outline-none placeholder:text-on-surface-variant focus:border-primary";

type Field = "fullName" | "email" | "phone" | "city" | "address";
const MESSAGES: Record<Field, string> = {
  fullName: "Please enter your full name.",
  email: "Enter a valid email address.",
  phone: "Enter a valid Nigerian phone number.",
  city: "Please enter your city.",
  address: "Please enter your full delivery address.",
};

export default function CheckoutForm() {
  const [values, setValues] = useState<Record<Field, string>>({
    fullName: "", email: "", phone: "", city: "", address: "",
  });
  const [errors, setErrors] = useState<Partial<Record<Field, boolean>>>({});
  const [state, setState] = useState("Lagos");
  const [delivery, setDelivery] = useState("lagos-same-day");
  const [done, setDone] = useState(false);

  const total = ITEMS.reduce((s, i) => s + i.price * i.qty, 0);

  const set = (f: Field) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setValues((v) => ({ ...v, [f]: e.target.value }));

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const next: Partial<Record<Field, boolean>> = {};
    (Object.keys(values) as Field[]).forEach((f) => {
      const v = values[f].trim();
      next[f] = !(v.length > 1 && (f !== "email" || v.includes("@")));
    });
    setErrors(next);
    setDone(!Object.values(next).some(Boolean));
  };

  const field = (f: Field, label: string, placeholder: string, type = "text") => (
    <div className="flex flex-col gap-gutter-xs">
      <label htmlFor={f} className={LABEL}>{label}</label>
      <input
        id={f}
        type={type}
        value={values[f]}
        onChange={set(f)}
        placeholder={placeholder}
        className={`${INPUT} ${errors[f] ? "border-error" : "border-outline-variant"}`}
      />
      {errors[f] && <span className="font-mono text-mono-sm text-error">{MESSAGES[f]}</span>}
    </div>
  );

  return (
    <div className="flex min-h-screen flex-col">
      {/* Minimal header */}
      <header className="sticky top-0 z-40 border-b border-outline-variant bg-surface/95 px-gutter-md py-gutter-md lg:px-page-margin">
        <div className="mx-auto flex max-w-[1360px] items-center justify-between gap-gutter-md">
          <Link href="/" className="font-display text-title-lg tracking-tight text-on-surface">
            YEEZYSHOP NG
          </Link>
          <Link
            href="/shop"
            className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-on-surface-variant hover:text-on-surface"
          >
            <ArrowLeft size={18} aria-hidden="true" />
            Back to Shop
          </Link>
        </div>
      </header>

      <main className="flex-1">
        <section className="border-b border-outline-variant bg-surface-low px-gutter-md py-gutter-xl lg:px-page-margin">
          <div className="mx-auto flex max-w-[1360px] flex-col gap-gutter-xs">
            <nav aria-label="Breadcrumb" className="flex items-center gap-gutter-xs font-mono text-mono-sm text-on-surface-variant">
              <Link href="/shop" className="hover:text-on-surface">Shop</Link>
              <span aria-hidden="true">/</span>
              <span className="text-on-surface">Checkout</span>
            </nav>
            <h1 className="font-display text-display-xl-mobile lg:text-display-xl text-on-surface">CHECKOUT</h1>
            <p className="font-body text-body-lg text-on-surface-variant">
              Enter your contact and delivery details to prepare your order for Bumpa Checkout.
            </p>
          </div>
        </section>

        <section className="px-gutter-md py-section lg:px-page-margin">
          <form
            onSubmit={submit}
            noValidate
            className="mx-auto grid max-w-[1360px] grid-cols-1 items-start gap-gutter-xl lg:grid-cols-12"
          >
            <div className="flex flex-col gap-gutter-xl lg:col-span-7">
              <div className={CARD}>
                <div className={CARD_HEAD}>
                  <h2 className={H2}>1. Contact Information</h2>
                  <span className={TAG}>Required</span>
                </div>
                {field("fullName", "Full Name", "e.g. Tunde Adeyemi")}
                <div className="grid grid-cols-1 gap-gutter-md sm:grid-cols-2">
                  {field("email", "Email Address", "you@example.com", "email")}
                  {field("phone", "Phone Number", "+234 800 000 0000", "tel")}
                </div>
              </div>

              <div className={CARD}>
                <div className={CARD_HEAD}>
                  <h2 className={H2}>2. Delivery Address</h2>
                  <span className={TAG}>Nigeria</span>
                </div>
                <div className="grid grid-cols-1 gap-gutter-md sm:grid-cols-2">
                  <div className="flex flex-col gap-gutter-xs">
                    <label htmlFor="state" className={LABEL}>State</label>
                    <select
                      id="state"
                      value={state}
                      onChange={(e) => setState(e.target.value)}
                      className={`${INPUT} border-outline-variant`}
                    >
                      {STATES.map((s) => (
                        <option key={s} value={s}>{s === "Other" ? "Other State" : s}</option>
                      ))}
                    </select>
                  </div>
                  {field("city", "City", "e.g. Lekki / Victoria Island")}
                </div>
                {field("address", "Delivery Address", "Street name, house / apartment number, and nearest landmark")}
              </div>

              <div className={CARD}>
                <div className={CARD_HEAD}>
                  <h2 className={H2}>3. Delivery Method</h2>
                  <span className={TAG}>Store Options</span>
                </div>
                {[
                  ["lagos-same-day", "Lagos Same-Day Dispatch", "Available for Lagos orders placed before 2:00 PM."],
                  ["nationwide", "Nationwide Delivery", "Tracked courier dispatch across all Nigerian states."],
                ].map(([value, title, desc]) => (
                  <label
                    key={value}
                    className={`flex cursor-pointer items-start justify-between gap-gutter-md rounded bg-surface p-gutter-md ${
                      delivery === value ? "border-2 border-primary" : "border border-outline-variant"
                    }`}
                  >
                    <div className="flex items-start gap-gutter-sm">
                      <input
                        type="radio"
                        name="deliveryMethod"
                        checked={delivery === value}
                        onChange={() => setDelivery(value)}
                        className="mt-1 accent-primary"
                      />
                      <div className="flex flex-col gap-1">
                        <span className="font-title text-title-md text-on-surface">{title}</span>
                        <span className="font-body text-body-md text-on-surface-variant">{desc}</span>
                      </div>
                    </div>
                    <span className={`${TAG} shrink-0`}>Confirmed at Bumpa</span>
                  </label>
                ))}
              </div>

              <div className={CARD}>
                <div className={CARD_HEAD}>
                  <h2 className={H2}>4. Payment</h2>
                  <span className="rounded-sm bg-success px-2 py-0.5 font-mono text-mono-sm text-on-success">Selected</span>
                </div>
                <div className="flex items-start justify-between gap-gutter-md rounded border-2 border-primary bg-surface p-gutter-md">
                  <div className="flex flex-col gap-1">
                    <span className="font-title text-title-md text-on-surface">Bumpa Checkout</span>
                    <span className="font-body text-body-md text-on-surface-variant">
                      Your order details will hand off to Bumpa Checkout to complete payment
                      securely. Live payment processing is not connected in this preview.
                    </span>
                  </div>
                  <Lock size={22} className="shrink-0 text-eyebrow" aria-hidden="true" />
                </div>
              </div>
            </div>

            <aside className="flex flex-col gap-gutter-lg rounded border border-outline-variant bg-surface-low p-gutter-lg lg:sticky lg:top-24 lg:col-span-5">
              <div className={CARD_HEAD}>
                <h2 className={H2}>Order Summary</h2>
                <Link href="/shop" className="font-mono text-mono-sm text-eyebrow hover:underline">
                  Edit Bag
                </Link>
              </div>

              <div className="flex flex-col gap-gutter-md">
                {ITEMS.map((i) => (
                  <div key={i.name} className="flex items-center gap-gutter-md">
                    <ImagePlaceholder label="" className="h-20 w-16 shrink-0 rounded-sm border border-outline-variant" />
                    <div className="min-w-0 flex-1">
                      <p className="truncate font-title text-title-md text-on-surface">{i.name}</p>
                      <p className={TAG}>{i.size} • Qty {i.qty}</p>
                    </div>
                    <span className="shrink-0 font-mono text-mono-md tabular-nums text-on-surface">
                      ₦{i.price.toLocaleString("en-NG")}
                    </span>
                  </div>
                ))}
              </div>

              <div className="flex flex-col gap-gutter-sm border-t border-outline-variant pt-gutter-md font-body text-body-md text-on-surface-variant">
                <div className="flex items-center justify-between">
                  <span>Subtotal</span>
                  <span className="font-mono text-mono-md tabular-nums text-on-surface">₦{total.toLocaleString("en-NG")}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>Delivery</span>
                  <span className="font-mono text-mono-sm">Confirmed at Bumpa Checkout</span>
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-outline-variant pt-gutter-md">
                <span className="font-title text-title-lg text-on-surface">Total</span>
                <span className="font-mono text-headline-md tabular-nums text-on-surface">₦{total.toLocaleString("en-NG")}</span>
              </div>

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-gutter-xs rounded-full bg-primary px-gutter-lg py-3.5 font-label text-label-lg text-on-primary transition duration-state-change hover:opacity-90"
              >
                Place Order via Bumpa Checkout
                <ArrowRight size={18} aria-hidden="true" />
              </button>

              {done && (
                <div role="status" className="rounded border border-primary bg-surface p-gutter-md font-mono text-mono-sm text-on-surface">
                  Order details validated. Ready to hand off to Bumpa Checkout (preview mode — no charge made).
                </div>
              )}

              <p className="text-center font-mono text-mono-sm text-on-surface-variant">
                Need help? +234 905 685 5608 • yeezyshop7@gmail.com
              </p>
            </aside>
          </form>
        </section>
      </main>

      <footer className="border-t border-outline-variant bg-surface-low px-gutter-md py-gutter-lg lg:px-page-margin">
        <div className="mx-auto flex max-w-[1360px] flex-col items-center justify-between gap-gutter-md font-mono text-mono-sm text-on-surface-variant sm:flex-row">
          <span>© 2026 YEEZYSHOP NG • Lagos, Nigeria</span>
          <span>+234 905 685 5608 • yeezyshop7@gmail.com</span>
        </div>
      </footer>
    </div>
  );
}
