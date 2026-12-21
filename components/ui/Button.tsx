import Link from "next/link";
import { ArrowRight } from "lucide-react";

type ButtonProps = {
  href: string;
  variant?: "primary" | "secondary";
  withArrow?: boolean;
  children: React.ReactNode;
};

const BASE =
  "inline-flex items-center justify-center gap-gutter-sm whitespace-nowrap rounded-full py-3.5 font-label text-label-lg transition duration-state-change ease-state-change hover:scale-105 active:scale-95";

const VARIANTS = {
  primary: "bg-primary px-gutter-xl text-on-primary hover:opacity-90",
  secondary:
    "border border-outline-variant bg-surface-low px-gutter-lg text-on-surface hover:border-primary",
};

export default function Button({
  href,
  variant = "primary",
  withArrow = false,
  children,
}: ButtonProps) {
  return (
    <Link href={href} className={`${BASE} ${VARIANTS[variant]}`}>
      {children}
      {withArrow && <ArrowRight size={18} aria-hidden="true" />}
    </Link>
  );
}
