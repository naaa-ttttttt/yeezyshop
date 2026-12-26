"use client";

import { useState } from "react";
import Link from "next/link";
import { AlertCircle, ArrowRight, Info, ShieldCheck } from "lucide-react";
import ImagePlaceholder from "@/components/ui/ImagePlaceholder";

type View = "login" | "loading" | "otp" | "rate-limit" | "account";

const STATES: [View, string][] = [
  ["login", "Sign In"],
  ["loading", "Loading"],
  ["otp", "OTP Verify"],
  ["rate-limit", "Too Many Attempts"],
  ["account", "Account Portal"],
];

const HEADINGS: Record<View, [string, string]> = {
  login: ["SIGN IN", "Access your YeezyShop NG profile, track Lagos & nationwide deliveries, and review past orders."],
  loading: ["SIGN IN", "Checking your account."],
  otp: ["VERIFY CODE", "Enter the 6-digit verification code to continue to your account."],
  "rate-limit": ["VERIFICATION PAUSED", "Rate-limit protection is active to prevent repeated OTP requests."],
  account: ["YOUR ACCOUNT", "Manage your saved Lagos delivery details, review order history, and adjust preferences."],
};

// Sample data from the Stitch design until real accounts exist.
const ORDERS = [
  { id: "YZ-2048", status: "Delivered", date: "12 Dec 2026", name: "Yeezy Slides 'Glow Green'", size: "EU 42", price: 45000 },
  { id: "YZ-2031", status: "Dispatched", date: "28 Nov 2026", name: "Yeezy Slides 'Ochre'", size: "EU 43", price: 45000 },
];

const CARD = "float-card border border-outline-variant bg-surface-low";
const H2 = "font-display text-headline-md text-on-surface";
const MONO = "font-mono text-mono-sm text-on-surface-variant";
const INPUT =
  "w-full rounded-sm border border-outline-variant bg-surface px-gutter-md py-3 font-body text-body-md text-on-surface outline-none focus:border-primary";
const PRIMARY =
  "inline-flex w-full items-center justify-center gap-gutter-xs rounded-full bg-primary px-gutter-lg py-3.5 font-label text-label-lg text-on-primary transition duration-state-change hover:opacity-90";
const GHOST =
  "flex-1 rounded-full border border-outline-variant bg-surface px-gutter-lg py-3 font-label text-label-lg text-on-surface";

export default function AccountPortal() {
  const [view, setView] = useState<View>("login");
  const [method, setMethod] = useState<"email" | "phone">("email");
  const [identifier, setIdentifier] = useState("");
  const [loginErr, setLoginErr] = useState(false);
  const [code, setCode] = useState("");
  const [otpErr, setOtpErr] = useState(false);
  const [selected, setSelected] = useState(ORDERS[0].id);

  const order = ORDERS.find((o) => o.id === selected)!;
  const [title, subtitle] = HEADINGS[view];

  const submitLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const bad = identifier.trim().length < 5;
    setLoginErr(bad);
    if (!bad) setView("otp");
  };
  const submitOtp = (e: React.FormEvent) => {
    e.preventDefault();
    const bad = !/^\d{6}$/.test(code.trim());
    setOtpErr(bad);
    if (!bad) setView("account");
  };

  return (
    <main>
      <section className="border-b border-outline-variant bg-surface-low px-gutter-md py-gutter-xl lg:px-page-margin">
        <div className="mx-auto flex max-w-[1360px] flex-col gap-gutter-md">
          <nav aria-label="Breadcrumb" className="flex items-center gap-gutter-xs font-mono text-mono-sm text-on-surface-variant">
            <Link href="/" className="hover:text-on-surface">Home</Link>
            <span aria-hidden="true">/</span>
            <span className="text-on-surface">Account</span>
          </nav>
          <div className="flex flex-col justify-between gap-gutter-lg lg:flex-row lg:items-end">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-mono text-mono-sm uppercase text-eyebrow">Customer Portal</span>
              <h1 className="font-display text-display-xl-mobile lg:text-display-xl text-on-surface">{title}</h1>
              <p className="font-body text-body-lg text-on-surface-variant">{subtitle}</p>
            </div>
            <div className="flex flex-col gap-gutter-xs">
              <span className={MONO}>UI STATE PREVIEW (OFFLINE)</span>
              <div className="flex flex-wrap items-center gap-gutter-xs">
                {STATES.map(([s, label]) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setView(s)}
                    className={`rounded-full px-gutter-md py-1.5 font-label text-label-sm ${
                      view === s
                        ? "bg-primary text-on-primary"
                        : "border border-outline-variant bg-surface text-on-surface-variant"
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="px-gutter-md py-section lg:px-page-margin">
        <div className="mx-auto max-w-[1360px]">
          {view !== "account" ? (
            <div className="mx-auto max-w-lg">
              <div className={`${CARD} flex flex-col gap-gutter-lg p-gutter-xl`}>
                <div className="flex items-start gap-gutter-sm rounded-sm border border-outline-variant bg-surface-mid p-gutter-sm">
                  <Info size={18} className="mt-0.5 shrink-0 text-eyebrow" aria-hidden="true" />
                  <p className={MONO}>
                    Authentication UI preview. Live OTP delivery is paused while rate-limit (&quot;Too many attempts&quot;) handling is resolved.
                  </p>
                </div>

                {view === "login" && (
                  <form onSubmit={submitLogin} noValidate className="flex flex-col gap-gutter-md">
                    <div className="flex flex-col gap-gutter-xs">
                      <h2 className={H2}>Email or Phone</h2>
                      <p className="text-balance font-body text-body-md text-on-surface-variant">
                        Enter your email address or Nigerian phone number to receive a one-time verification code.
                      </p>
                    </div>
                    <div className="grid grid-cols-2 gap-gutter-xs rounded-full border border-outline-variant bg-surface-mid p-1">
                      {(["email", "phone"] as const).map((m) => (
                        <button
                          key={m}
                          type="button"
                          onClick={() => { setMethod(m); setIdentifier(""); setLoginErr(false); }}
                          className={`rounded-full py-2 font-label text-label-lg ${
                            method === m
                              ? "border border-outline-variant bg-surface-low text-on-surface"
                              : "text-on-surface-variant"
                          }`}
                        >
                          {m === "email" ? "Email" : "Phone (+234)"}
                        </button>
                      ))}
                    </div>
                    <div className="flex flex-col gap-gutter-xs">
                      <label htmlFor="identifier" className="font-label text-label-lg text-on-surface">
                        {method === "email" ? "Email address" : "Phone number"}
                      </label>
                      <input
                        id="identifier"
                        type={method === "email" ? "email" : "tel"}
                        value={identifier}
                        onChange={(e) => setIdentifier(e.target.value)}
                        placeholder={method === "email" ? "you@example.com" : "+234 803 000 0000"}
                        className={INPUT}
                      />
                      {loginErr && (
                        <p role="alert" className="font-mono text-mono-sm text-error">
                          Please enter a valid email address or Nigerian phone number.
                        </p>
                      )}
                    </div>
                    <button type="submit" className={PRIMARY}>
                      Continue <ArrowRight size={18} aria-hidden="true" />
                    </button>
                  </form>
                )}

                {view === "loading" && (
                  <div className="flex flex-col items-center gap-gutter-md py-gutter-xl text-center">
                    <div className="h-12 w-12 animate-spin rounded-full border-2 border-outline-variant border-t-primary" aria-hidden="true" />
                    <div className="flex flex-col gap-gutter-xs">
                      <h2 className={H2}>Checking Account…</h2>
                      <p className="font-body text-body-md text-on-surface-variant">
                        Preparing your one-time verification step without re-triggering live OTP limits.
                      </p>
                    </div>
                    <button type="button" onClick={() => setView("otp")} className="font-mono text-mono-sm text-eyebrow underline underline-offset-4">
                      Preview OTP Verification →
                    </button>
                  </div>
                )}

                {view === "otp" && (
                  <form onSubmit={submitOtp} noValidate className="flex flex-col gap-gutter-md">
                    <div className="flex items-start justify-between gap-gutter-sm">
                      <div className="flex flex-col gap-gutter-xs">
                        <h2 className={H2}>Enter Verification Code</h2>
                        <p className="font-body text-body-md text-on-surface-variant">
                          Enter the 6-digit code sent to{" "}
                          <span className="font-mono text-on-surface">{identifier.trim() || "your email or phone"}</span>.
                        </p>
                      </div>
                      <button type="button" onClick={() => setView("login")} className="shrink-0 font-mono text-mono-sm text-on-surface-variant underline">
                        Change
                      </button>
                    </div>
                    <div className="flex flex-col gap-gutter-xs">
                      <label htmlFor="otp" className="font-label text-label-lg text-on-surface">6-digit code</label>
                      <input
                        id="otp"
                        inputMode="numeric"
                        maxLength={6}
                        value={code}
                        onChange={(e) => setCode(e.target.value)}
                        placeholder="000000"
                        className={`${INPUT} text-center font-mono text-headline-md tracking-widest tabular-nums`}
                      />
                      {otpErr && (
                        <p role="alert" className="font-mono text-mono-sm text-error">
                          Invalid 6-digit code. Please check your message and try again.
                        </p>
                      )}
                    </div>
                    <button type="submit" className={PRIMARY}>
                      Verify &amp; Continue <ShieldCheck size={18} aria-hidden="true" />
                    </button>
                    <div className="flex items-center justify-between border-t border-outline-variant pt-gutter-xs font-mono text-mono-sm">
                      <span className="text-on-surface-variant">Resend available in 00:45</span>
                      <button type="button" onClick={() => setView("rate-limit")} className="text-eyebrow hover:underline">
                        Resend code
                      </button>
                    </div>
                  </form>
                )}

                {view === "rate-limit" && (
                  <div className="flex flex-col gap-gutter-md">
                    <div role="alert" className="flex items-start gap-gutter-sm rounded-sm border border-error bg-error/10 p-gutter-md">
                      <AlertCircle size={22} className="shrink-0 text-error" aria-hidden="true" />
                      <div className="flex flex-col gap-gutter-xs">
                        <h2 className="font-title text-title-md text-on-surface">Too many attempts</h2>
                        <p className="font-body text-body-md text-on-surface-variant">
                          OTP verification is temporarily paused after multiple requests. Please wait before trying again instead of repeating OTP requests.
                        </p>
                      </div>
                    </div>
                    <div className="flex flex-col gap-gutter-xs rounded-sm border border-outline-variant bg-surface p-gutter-md font-mono text-mono-sm text-on-surface-variant">
                      <span className="text-on-surface">Need help with an existing order?</span>
                      <span>Email: yeezyshop7@gmail.com</span>
                      <span>Phone / WhatsApp: +234 905 685 5608</span>
                    </div>
                    <div className="flex flex-wrap items-center gap-gutter-sm">
                      <button type="button" onClick={() => setView("login")} className={GHOST}>Back to Sign In</button>
                      <button type="button" onClick={() => setView("account")} className={`${GHOST} border-transparent bg-primary text-on-primary`}>
                        Preview Account
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 items-start gap-gutter-xl lg:grid-cols-12">
              <aside className="flex flex-col gap-gutter-lg lg:col-span-4">
                <div className={`${CARD} flex flex-col gap-gutter-md p-gutter-lg`}>
                  <div className="flex items-start justify-between gap-gutter-sm">
                    <div className="flex items-center gap-gutter-sm">
                      <div className="grid h-12 w-12 place-items-center rounded-full border border-outline-variant bg-surface-high font-display text-title-lg text-eyebrow">AO</div>
                      <div>
                        <h2 className="font-title text-title-lg text-on-surface">Adebayo Ogunleye</h2>
                        <span className={MONO}>Lagos Member</span>
                      </div>
                    </div>
                    <button type="button" onClick={() => setView("login")} className="font-mono text-mono-sm text-on-surface-variant underline hover:text-error">
                      Sign out
                    </button>
                  </div>
                  <div className="flex flex-col gap-gutter-sm border-t border-outline-variant pt-gutter-md font-body text-body-md">
                    {[
                      ["Email", "adebayo.lagos@gmail.com"],
                      ["Phone", "+234 803 412 8890"],
                      ["Saved Delivery Address", "14 Admiralty Way, Lekki Phase 1, Lagos"],
                    ].map(([k, val]) => (
                      <div key={k} className="flex flex-col">
                        <span className={MONO}>{k}</span>
                        <span className="text-on-surface">{val}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className={`${CARD} flex flex-col gap-gutter-md p-gutter-lg`}>
                  <h2 className={H2}>Account Settings</h2>
                  <div className="flex items-center justify-between gap-gutter-md border-t border-outline-variant pt-gutter-sm">
                    <div>
                      <p className="font-label text-label-lg text-on-surface">Dispatch SMS &amp; Email Updates</p>
                      <p className={MONO}>Lagos courier tracking alerts</p>
                    </div>
                    <input type="checkbox" defaultChecked aria-label="Dispatch SMS and Email Updates" className="h-5 w-5 accent-primary" />
                  </div>
                  <div className="flex items-center justify-between gap-gutter-md border-t border-outline-variant pt-gutter-sm">
                    <div>
                      <p className="font-label text-label-lg text-on-surface">Preferred Currency</p>
                      <p className={MONO}>Switchable in header</p>
                    </div>
                    <span className="rounded-sm bg-surface-mid px-2.5 py-1 font-mono text-mono-sm text-on-surface">NGN ₦</span>
                  </div>
                </div>
              </aside>

              <div className="flex flex-col gap-gutter-lg lg:col-span-8">
                <div className="flex items-center justify-between gap-gutter-md">
                  <h2 className="font-display text-headline-lg text-on-surface">Order History</h2>
                  <span className={`${MONO} tabular-nums`}>{ORDERS.length} Orders</span>
                </div>

                <div className="flex flex-col gap-gutter-md">
                  {ORDERS.map((o) => (
                    <button
                      key={o.id}
                      type="button"
                      onClick={() => setSelected(o.id)}
                      className={`${CARD} flex flex-col gap-gutter-md p-gutter-lg text-left ${
                        selected === o.id ? "border-2 border-primary" : ""
                      }`}
                    >
                      <div className="flex w-full flex-wrap items-center justify-between gap-gutter-sm">
                        <div className="flex items-center gap-gutter-sm">
                          <span className="font-mono text-mono-md tabular-nums text-on-surface">#{o.id}</span>
                          <span className={`rounded-sm px-2 py-0.5 font-mono text-mono-sm ${
                            o.status === "Delivered" ? "bg-success text-on-success" : "bg-surface-high text-on-surface"
                          }`}>
                            {o.status}
                          </span>
                        </div>
                        <span className={MONO}>{o.date}</span>
                      </div>
                      <div className="flex w-full items-center gap-gutter-md">
                        <ImagePlaceholder label="" className="h-20 w-16 shrink-0 rounded-sm border border-outline-variant" />
                        <div className="min-w-0 flex-1">
                          <h3 className="truncate font-title text-title-md text-on-surface">{o.name}</h3>
                          <p className={MONO}>Size {o.size} • Qty 1</p>
                        </div>
                        <span className="shrink-0 font-mono text-mono-md tabular-nums text-eyebrow">
                          ₦{o.price.toLocaleString("en-NG")}
                        </span>
                      </div>
                    </button>
                  ))}
                </div>

                <div className={`${CARD} flex flex-col gap-gutter-md p-gutter-lg`}>
                  <div className="flex items-center justify-between gap-gutter-md border-b border-outline-variant pb-gutter-sm">
                    <h3 className={H2}>Order Details — <span className="font-mono">#{order.id}</span></h3>
                    <span className={`rounded-sm px-2.5 py-0.5 font-mono text-mono-sm ${
                      order.status === "Delivered" ? "bg-success text-on-success" : "bg-surface-high text-on-surface"
                    }`}>
                      {order.status}
                    </span>
                  </div>
                  <div className="grid grid-cols-1 gap-gutter-md font-body text-body-md sm:grid-cols-2">
                    {[
                      ["Delivery Destination", "14 Admiralty Way, Lekki Phase 1, Lagos"],
                      ["Checkout Reference", "Bumpa Checkout • Verified"],
                      ["Item", `${order.name} (${order.size}) × 1`],
                      ["Order Subtotal", `₦${order.price.toLocaleString("en-NG")}`],
                    ].map(([k, val]) => (
                      <div key={k} className="flex flex-col gap-1">
                        <span className={MONO}>{k}</span>
                        <span className="text-on-surface">{val}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
