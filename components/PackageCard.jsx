"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { Star, Calendar, Check, Camera } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export default function PackageCard({ p, index = 0 }) {
  const discount = Math.round(((p.originalPrice - p.price) / p.originalPrice) * 100);
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: (index % 3) * 0.08 }}
      className="group relative bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-500 flex flex-col"
    >
      <div className="relative aspect-[16/10] overflow-hidden">
        <img src={p.image} alt={p.name} loading="lazy" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
        <Badge className="absolute top-4 left-4 bg-amber-500 text-stone-900 hover:bg-amber-500">{p.badge}</Badge>
        <div className="absolute top-4 right-4 bg-rose-600 text-white text-xs font-bold px-2.5 py-1 rounded-full">
          {discount}% OFF
        </div>
        {p.photoshootEligible && (
          <div className="absolute bottom-4 left-4 flex items-center gap-1 bg-black/60 backdrop-blur px-2.5 py-1 rounded-full text-white text-[11px]">
            <Camera className="w-3 h-3" /> Photographer Add-on Available
          </div>
        )}
      </div>

      <div className="p-6 flex flex-col flex-1">
        <div className="flex items-center gap-1 text-xs text-stone-500 mb-1">
          <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
          <span className="font-semibold text-stone-700">{p.rating}</span>
          <span>({p.reviews} reviews)</span>
          <span className="mx-1">•</span>
          <Calendar className="w-3.5 h-3.5" />
          <span>{p.days}D / {p.nights}N</span>
        </div>
        <h3 className="font-serif text-2xl font-bold text-stone-900 leading-snug">{p.name}</h3>
        <p className="text-sm text-stone-600 mt-1">{p.tagline}</p>

        <ul className="mt-4 space-y-1.5">
          {p.inclusions.slice(0, 4).map((inc) => (
            <li key={inc} className="flex items-start gap-2 text-sm text-stone-700">
              <Check className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
              <span>{inc}</span>
            </li>
          ))}
        </ul>

        <div className="flex items-end justify-between mt-5 pt-5 border-t border-stone-100">
          <div>
            <div className="text-xs text-stone-500 line-through">₹{p.originalPrice.toLocaleString("en-IN")}</div>
            <div className="text-2xl font-bold text-stone-900">₹{p.price.toLocaleString("en-IN")} <span className="text-xs font-normal text-stone-500">/ person</span></div>
          </div>
          <Link
            href={`/booking?package=${p.id}`}
            className="px-5 py-2.5 rounded-full bg-stone-900 hover:bg-amber-600 text-white text-sm font-semibold transition shadow-lg"
          >
            Book Now
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
