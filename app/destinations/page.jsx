"use client";

import { useState, useMemo } from "react";
import { destinations, categories } from "@/lib/destinations";
import DestinationCard from "@/components/DestinationCard";
import SectionTitle from "@/components/SectionTitle";
import { cn } from "@/lib/utils";

import { motion } from "framer-motion";

export default function DestinationsPage() {
  const [active, setActive] = useState("all");
  const filtered = useMemo(() => {
    if (active === "all") return destinations;
    return destinations.filter((d) => d.categories.includes(active));
  }, [active]);

  return (
    <>
      <section className="relative pt-16 pb-12 bg-gradient-to-b from-amber-50 to-stone-50 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl mx-auto text-center pt-10">
            <span className="inline-block px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-semibold uppercase tracking-widest mb-3">Explore</span>
            <h1 className="font-serif text-4xl sm:text-6xl font-bold text-stone-900 leading-[1.05] tracking-tight">All Destinations in <span className="text-shimmer">Madhya Pradesh</span></h1>
            <p className="text-stone-600 text-lg mt-4">16 hand-picked destinations — temples, forts, jungles, waterfalls. Filter by your mood.</p>
          </motion.div>

          <div className="flex flex-wrap items-center justify-center gap-2 mt-8">
            {categories.map((c) => (
              <button
                key={c.id}
                onClick={() => setActive(c.id)}
                className={cn(
                  "px-4 py-2 rounded-full text-sm font-medium transition",
                  active === c.id
                    ? "bg-stone-900 text-white shadow-md"
                    : "bg-white border border-stone-200 text-stone-700 hover:border-amber-500"
                )}
              >
                {c.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 max-w-7xl mx-auto py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((d, i) => <DestinationCard key={d.id} d={d} index={i} />)}
        </div>
        {filtered.length === 0 && <p className="text-center text-stone-500 py-20">No destinations in this category yet.</p>}
      </section>
    </>
  );
}
