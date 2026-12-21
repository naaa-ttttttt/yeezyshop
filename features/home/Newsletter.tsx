"use client";

import { useState } from "react";

export default function Newsletter() {
  const [joined, setJoined] = useState(false);

  return (
    <section className="border-t border-outline-variant bg-surface px-gutter-md py-section lg:px-page-margin">
      <div className="mx-auto grid max-w-[1360px] grid-cols-1 items-center gap-gutter-xl lg:grid-cols-12">
        <div className="flex flex-col gap-gutter-xs lg:col-span-6">
          <span className="font-mono text-mono-sm uppercase text-eyebrow">
            Restock Alerts
          </span>
          <h2 className="font-display text-headline-lg text-on-surface">
            Join the YEEZYSHOP NG Drop List
          </h2>
          <p className="font-body text-body-md text-on-surface-variant">
            First access when Slate Grey, Resin, and Foam RNNR restocks land in
            Lagos.
          </p>
        </div>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setJoined(true);
            e.currentTarget.reset();
          }}
          className="flex flex-col items-stretch gap-gutter-sm sm:flex-row sm:items-center lg:col-span-6"
        >
          <input
            type="email"
            required
            placeholder="you@domain.com"
            aria-label="Email address for restock alerts"
            className="flex-1 rounded-full border border-outline-variant bg-surface-low px-gutter-lg py-3 text-body-md text-on-surface outline-none placeholder:text-on-surface-variant focus:border-primary"
          />
          <button
            type="submit"
            className="whitespace-nowrap rounded-full bg-primary px-gutter-xl py-3 font-label text-label-lg text-on-primary transition duration-state-change hover:opacity-90"
          >
            {joined ? "Joined Drop List ✓" : "Subscribe"}
          </button>
        </form>
      </div>
    </section>
  );
}
