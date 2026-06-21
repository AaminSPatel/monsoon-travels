import * as React from "react";
import Link from "next/link";
import { Slot } from "@radix-ui/react-slot";
import { cn } from "@/lib/utils";

export function Button({ className, variant = "default", size = "default", asChild = false, ...props }) {
  const Comp = asChild ? Slot : "button";

  const base =
    "inline-flex items-center justify-center rounded-full font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500/60 disabled:opacity-50 disabled:pointer-events-none";
  const variants = {
    default: "bg-stone-900 text-white hover:bg-amber-600",
    ghost: "bg-transparent text-stone-700 hover:bg-stone-100",
    link: "bg-transparent text-amber-700 hover:underline",
  };
  const sizes = {
    default: "h-10 px-4 text-sm",
    sm: "h-9 px-3 text-sm",
    lg: "h-11 px-6 text-base",
  };

  // If asChild=false and href exists, render next/link
  if (!asChild && props.href) {
    const { href, ...rest } = props;
    return (
      <Link href={href} className={cn(base, variants[variant], sizes[size], className)} {...rest} />
    );
  }

  return (
    <Comp className={cn(base, variants[variant], sizes[size], className)} {...props} />
  );
}

