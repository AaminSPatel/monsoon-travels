"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { Menu, X, Mountain } from "lucide-react";
import { siteConfig, whatsappLink } from "@/lib/siteConfig";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const links = [
  { href: "/", label: "Home" },
  { href: "/destinations", label: "Destinations" },
  { href: "/packages", label: "Packages" },
  { href: "/booking", label: "Book Now" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 inset-x-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-white/85 backdrop-blur-md shadow-sm border-b border-stone-200"
          : "bg-transparent"
      )}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-500 to-orange-600 grid place-items-center text-white shadow-md group-hover:scale-105 transition">
            {siteConfig.brand.logoImage ? (
              <img src={siteConfig.brand.logoImage} alt={siteConfig.brand.name} className="w-7 h-7" />
            ) : (
              <Mountain className="w-5 h-5" strokeWidth={2.5} />
            )}
          </div>
          <div className="leading-tight">
            <div className={cn("font-serif font-bold text-base sm:text-lg", scrolled ? "text-stone-900" : "text-stone-900")}>{siteConfig.brand.name}</div>
            <div className="text-[10px] uppercase tracking-widest text-amber-700/80 -mt-0.5 hidden sm:block">{siteConfig.brand.tagline}</div>
          </div>
        </Link>

        <div className="hidden md:flex items-center gap-1">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="px-4 py-2 rounded-full text-sm font-medium text-stone-700 hover:text-amber-700 hover:bg-amber-50 transition"
            >
              {l.label}
            </Link>
          ))}
          <Button
            asChild
            className="ml-3 bg-amber-600 hover:bg-amber-700 text-white rounded-full shadow-md"
          >
            <a href={whatsappLink()} target="_blank" rel="noreferrer">WhatsApp</a>
          </Button>
        </div>

        <button
          className="md:hidden p-2 rounded-lg hover:bg-stone-100"
          onClick={() => setOpen(!open)}
          aria-label="menu"
        >
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </nav>

      {open && (
        <div className="md:hidden bg-white border-t border-stone-200 px-4 py-3 space-y-1">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="block px-4 py-3 rounded-lg text-stone-700 hover:bg-amber-50 hover:text-amber-700 font-medium"
            >
              {l.label}
            </Link>
          ))}
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noreferrer"
            className="block px-4 py-3 rounded-lg bg-amber-600 text-white text-center font-medium"
          >
            WhatsApp Us
          </a>
        </div>
      )}
    </header>
  );
}
