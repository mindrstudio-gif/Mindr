"use client";

import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost";
type Size = "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition-all duration-200 select-none " +
  "focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-[3px] focus-visible:outline-pulse " +
  "disabled:cursor-not-allowed disabled:opacity-50";

const variants: Record<Variant, string> = {
  primary:
    "bg-pulse text-night hover:bg-pulse-soft hover:shadow-glow-sm active:translate-y-px",
  secondary:
    "border border-seam-strong bg-surface text-snow hover:border-pulse/60 hover:bg-raised active:translate-y-px",
  ghost: "text-fog hover:text-snow hover:bg-surface",
};

const sizes: Record<Size, string> = {
  md: "min-h-[44px] px-5 text-base",
  lg: "min-h-[52px] px-7 text-lg",
};

interface CommonProps {
  variant?: Variant;
  size?: Size;
  className?: string;
  children: ReactNode;
}

type ButtonAsButton = CommonProps &
  ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined };
type ButtonAsLink = CommonProps & { href: string };

export default function Button(props: ButtonAsButton | ButtonAsLink) {
  const { variant = "primary", size = "md", className = "", children } = props;
  const cls = [base, variants[variant], sizes[size], className].join(" ");

  if ("href" in props && typeof props.href === "string") {
    return (
      <Link href={props.href} className={cls}>
        {children}
      </Link>
    );
  }

  const { variant: _v, size: _s, className: _c, children: _ch, ...rest } =
    props as ButtonAsButton;
  return (
    <button type="button" {...rest} className={cls}>
      {children}
    </button>
  );
}
