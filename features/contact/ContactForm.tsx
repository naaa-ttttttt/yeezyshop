"use client";

import { useState } from "react";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";

type Field = "name" | "email" | "phone" | "subject" | "message";
const REQUIRED: Field[] = ["name", "email", "message"];

const CARDS = [
  { Icon: Phone, label: "Phone", value: "+234 905 685 5608", href: "tel:+2349056855608" },
  { Icon: Mail, label: "Email", value: "yeezyshop7@gmail.com", href: "mailto:yeezyshop7@gmail.com" },
  { Icon: MapPin, label: "Location", value: "Lagos, Nigeria", href: undefined },
];

const INPUT =
  "w-full rounded-sm border bg-surface px-gutter-md py-3 font-body text-body-md text-on-surface outline-none placeholder:text-on-surface-variant focus:border-primary";

export default function ContactForm() {
  const [v, setV] = useState<Record<Field, string>>({
    name: "", email: "", phone: "", subject: "", message: "",
  });
  const [bad, setBad] = useState<Partial<Record<Field, boolean>>>({});
  const [sent, setSent] = useState(false);

  const change =
    (f: Field) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setV((s) => ({ ...s, [f]: e.target.value }));

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const next: Partial<Record<Field, boolean>> = {};
    REQUIRED.forEach((f) => {
      const t = v[f].trim();
      next[f] = !(t.length > 1 && (f !== "email" || t.includes("@")));
    });
    setBad(next);
    setSent(!Object.values(next).some(Boolean));
  };

  const input = (f: Field, placeholder: string, type = "text") => (
    <input
      type={type}
      value={v[f]}
      onChange={change(f)}
      placeholder={placeholder}
      aria-label={placeholder}
      className={`${INPUT} ${bad[f] ? "border-error" : "border-outline-variant"}`}
    />
  );

  return (
    <main>
      <section className="border-b border-outline-variant bg-surface-low px-gutter-md py-gutter-xl lg:px-page-margin">
        <div className="mx-auto flex max-w-[1360px] flex-col gap-gutter-xs">
          <nav aria-label="Breadcrumb" className="flex items-center gap-gutter-xs font-mono text-mono-sm text-on-surface-variant">
            <Link href="/" className="hover:text-on-surface">Home</Link>
            <span aria-hidden="true">/</span>
            <span className="text-on-surface">Contact</span>
          </nav>
          <h1 className="font-display text-display-xl-mobile lg:text-display-xl text-on-surface">CONTACT US</h1>
          <p className="text-balance font-body text-body-lg text-on-surface-variant">
            Reach YEEZYSHOP NG for order enquiries, sizing questions, or Lagos delivery coordination.
          </p>
        </div>
      </section>

      <section className="px-gutter-md py-section lg:px-page-margin">
        <div className="mx-auto grid max-w-[1360px] grid-cols-1 items-start gap-gutter-xl lg:grid-cols-12">
          <div className="flex flex-col gap-gutter-sm lg:col-span-5">
            {CARDS.map(({ Icon, label, value, href }) => (
              <div key={label} className="flex items-center gap-gutter-sm float-card border border-outline-variant bg-surface-low p-gutter-md">
                <Icon size={20} className="shrink-0 text-eyebrow" aria-hidden="true" />
                <div className="min-w-0">
                  <span className="block font-mono text-mono-sm text-on-surface-variant">{label}</span>
                  {href ? (
                    <a href={href} className="block truncate font-mono text-mono-md text-on-surface">{value}</a>
                  ) : (
                    <span className="font-title text-title-md text-on-surface">{value}</span>
                  )}
                </div>
              </div>
            ))}
          </div>

          <form
            onSubmit={submit}
            noValidate
            className="flex flex-col gap-gutter-sm float-card border border-outline-variant bg-surface-low p-gutter-lg lg:col-span-7"
          >
            <h2 className="font-display text-headline-md text-on-surface">Send a Message</h2>
            {input("name", "Name")}
            <div className="grid grid-cols-1 gap-gutter-sm sm:grid-cols-2">
              {input("email", "Email", "email")}
              {input("phone", "Phone (+234)", "tel")}
            </div>
            {input("subject", "Subject")}
            <textarea
              rows={5}
              value={v.message}
              onChange={change("message")}
              placeholder="Message"
              aria-label="Message"
              className={`${INPUT} ${bad.message ? "border-error" : "border-outline-variant"}`}
            />
            {Object.values(bad).some(Boolean) && (
              <p className="font-mono text-mono-sm text-error">
                Please add your name, a valid email and a message.
              </p>
            )}
            <button
              type="submit"
              className="mt-1 w-full rounded-full bg-primary py-3.5 font-label text-label-lg text-on-primary transition duration-state-change hover:opacity-90"
            >
              Submit
            </button>
            {sent && (
              <div role="status" className="rounded border border-primary bg-surface p-gutter-md font-mono text-mono-sm text-on-surface">
                Message validated (preview mode — nothing is sent yet).
              </div>
            )}
          </form>
        </div>
      </section>
    </main>
  );
}
