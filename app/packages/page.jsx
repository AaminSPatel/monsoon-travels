"use client";

import { packages } from "@/lib/packages";
import PackageCard from "@/components/PackageCard";

import { siteConfig, whatsappLink } from "@/lib/siteConfig";
import { motion } from "framer-motion";
import { Camera, Phone } from "lucide-react";
import Link from "next/link";

export default function PackagesPage() {
  return (
    <>
      <section className="relative pt-16 pb-12 bg-gradient-to-b from-amber-50 to-stone-50 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 text-center pt-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <span className="inline-block px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-semibold uppercase tracking-widest mb-3">Tour Packages</span>
            <h1 className="font-serif text-4xl sm:text-6xl font-bold text-stone-900 leading-[1.05] tracking-tight">
              Curated <span className="text-shimmer">MP Yatras</span>
            </h1>
            <p className="max-w-2xl mx-auto text-stone-600 text-lg mt-4">
              All-inclusive packages with stay, meals, transport, guide, and unforgettable moments. Add a pro photographer to any package.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="px-4 max-w-7xl mx-auto py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {packages.map((p, i) => <PackageCard key={p.id} p={p} index={i} />)}
        </div>
      </section>

      {/* Photoshoot bar */}
      <section className="px-4 max-w-7xl mx-auto pb-20">
        <div className="bg-gradient-to-r from-stone-900 to-stone-800 text-white rounded-3xl p-8 md:p-12 grid md:grid-cols-[1fr_auto] gap-6 items-center">
          <div>
            <div className="flex items-center gap-2 text-amber-400 text-xs uppercase tracking-widest mb-2">
              <Camera className="w-4 h-4" /> Add-on Service
            </div>
            <h3 className="font-serif text-3xl font-bold">Add a Pro Photographer to any package</h3>
            <p className="text-stone-300 mt-2">
              From <span className="font-semibold text-amber-300">₹{siteConfig.photoshoot.priceFrom.toLocaleString("en-IN")}/day</span> — 200+ edited photos, drone shots optional. Charges are separate from package price.
            </p>
          </div>
          <div className="flex gap-3">
            <Link href="/booking?photoshoot=yes" className="px-5 py-3 rounded-full bg-amber-500 hover:bg-amber-400 text-stone-900 font-semibold">Add to my trip</Link>
            <a href={whatsappLink()} target="_blank" rel="noreferrer" className="px-5 py-3 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 font-semibold"><Phone className="w-4 h-4 inline mr-1" /> Ask</a>
          </div>
        </div>
      </section>
    </>
  );
}
