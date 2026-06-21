"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { Star, Clock, MapPin } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export default function DestinationCard({ d, index = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: (index % 6) * 0.05 }}
      className="group relative overflow-hidden rounded-3xl bg-white shadow-sm hover:shadow-2xl transition-all duration-500"
    >
      <div className="relative aspect-[4/5] overflow-hidden">
        <img
          src={d.image}
          alt={d.name}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-[1.2s]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
        <div className="absolute top-4 left-4 flex gap-2">
          {d.categories.slice(0, 2).map((c) => (
            <Badge key={c} className="bg-white/95 text-stone-900 hover:bg-white capitalize text-xs">{c}</Badge>
          ))}
        </div>
        <div className="absolute top-4 right-4 flex items-center gap-1 bg-white/95 px-2.5 py-1 rounded-full text-xs font-semibold">
          <Star className="w-3 h-3 fill-amber-500 text-amber-500" />
          {d.rating}
        </div>

        <div className="absolute inset-x-0 bottom-0 p-6 text-white">
          <div className="text-xs uppercase tracking-widest text-amber-300 mb-1 flex items-center gap-1">
            <MapPin className="w-3 h-3" /> {d.region}
          </div>
          <h3 className="font-serif text-2xl font-bold leading-tight">{d.name}</h3>
          <p className="text-sm text-stone-200 mt-1 line-clamp-2">{d.tagline}</p>
          <div className="mt-3 flex items-center justify-between text-xs">
            <span className="flex items-center gap-1 text-stone-300"><Clock className="w-3 h-3" /> {d.duration} • {d.bestTime}</span>
            <Link
              href={`/booking?destination=${encodeURIComponent(d.name)}`}
              className="px-3 py-1.5 rounded-full bg-amber-500 hover:bg-amber-600 text-stone-900 font-semibold transition"
            >
              Plan Trip →
            </Link>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
