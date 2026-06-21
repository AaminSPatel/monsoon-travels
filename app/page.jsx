"use client";

import Hero from "@/components/Hero";

import SectionTitle from "@/components/SectionTitle";
import DestinationCard from "@/components/DestinationCard";
import PackageCard from "@/components/PackageCard";
import { destinations } from "@/lib/destinations";
import { packages } from "@/lib/packages";
import { siteConfig, whatsappLink } from "@/lib/siteConfig";
import { motion } from "framer-motion";
import Link from "next/link";
import { Camera, Star, Shield, Phone, ArrowRight, Quote, Award, Heart, MapPin } from "lucide-react";
//import { Button } from "@/components/ui/button";

const testimonials = [
  { name: "Riya & Aarav Sharma", trip: "Royal Heritage Circuit", text: "The Khajuraho photography session was magical. Our photographer captured moments we'll cherish forever. 10/10 would recommend!", img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200" },
  { name: "Dr. Mehta Family", trip: "Mahakaleshwar Yatra", text: "Bhasma Aarti VIP pass + smooth darshan. Driver Manoj ji was a gem. Truly a divine experience handled with care.", img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200" },
  { name: "Karan Verma", trip: "Tiger Trail Safari", text: "Saw 4 tigers in Bandhavgarh! Naturalist guide was top-notch. Best wildlife trip of my life.", img: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=200" },
];

export default function HomePage() {
  const featured = destinations.slice(0, 6);
  const monsoon = destinations.filter((d) => d.categories.includes("monsoon"));
  const topPackages = packages.slice(0, 3);

  return (
    <>
      <Hero />

      {/* TRUST STRIP */}
      <section className="bg-stone-900 text-white py-8">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-6">
          {siteConfig.stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="text-center"
            >
              <div className="font-serif text-3xl sm:text-4xl font-bold text-amber-400">{s.value}</div>
              <div className="text-xs sm:text-sm text-stone-400 mt-1">{s.label}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* FEATURED DESTINATIONS */}
      <section className="py-20 sm:py-28 px-4 max-w-7xl mx-auto">
        <SectionTitle
          kicker="Top Destinations"
          title="Madhya Pradesh has more wonders than you've ever imagined"
          subtitle="From thousand-year-old temples to roaring tiger reserves, from monsoon waterfalls to royal forts — we've curated the soul of MP for you."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featured.map((d, i) => <DestinationCard key={d.id} d={d} index={i} />)}
        </div>

        <div className="text-center mt-10">
          <Link href="/destinations" className="inline-flex items-center gap-2 text-amber-700 hover:text-amber-800 font-semibold">
            View all 16+ destinations <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* MONSOON BANNER */}
      <section className="relative py-20 px-4 overflow-hidden bg-gradient-to-br from-emerald-900 via-teal-800 to-emerald-900 text-white">
        <div className="absolute inset-0 opacity-30" style={{ backgroundImage: "url(https://images.unsplash.com/photo-1492011221367-f47e3ccd77a0?w=2000)", backgroundSize: "cover", backgroundPosition: "center" }} />
        <div className="relative max-w-7xl mx-auto grid md:grid-cols-2 gap-10 items-center">
          <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <span className="inline-block px-3 py-1 rounded-full bg-white/15 backdrop-blur text-emerald-100 text-xs font-semibold uppercase tracking-widest mb-4">Monsoon Special • July - October</span>
            <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold leading-tight">
              Madhya Pradesh in Monsoon. <br /><span className="text-amber-300">Pure magic.</span>
            </h2>
            <p className="mt-5 text-stone-100/90 text-lg leading-relaxed">
              जब बादल पहाड़ों को चूमते हैं, झरने गरजते हैं, और जंगल ज़िंदा हो जाते हैं — तब MP सबसे सुंदर दिखता है। Pachmarhi, Mandu, Bhedaghat, Patalpani, Amarkantak.
            </p>
            <Link href="/packages" className="inline-flex items-center gap-2 mt-7 px-6 py-3 rounded-full bg-amber-400 hover:bg-amber-500 text-stone-900 font-semibold">
              See Monsoon Packages <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>

          <div className="grid grid-cols-2 gap-4">
            {monsoon.slice(0, 4).map((d, i) => (
              <motion.div
                key={d.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="relative aspect-square rounded-2xl overflow-hidden group"
              >
                <img src={d.image} alt={d.name} className="w-full h-full object-cover group-hover:scale-110 transition duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                <div className="absolute bottom-3 left-3 text-white font-serif font-semibold text-sm">{d.name}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* POPULAR PACKAGES */}
      <section className="py-20 sm:py-28 px-4 max-w-7xl mx-auto">
        <SectionTitle
          kicker="Curated Packages"
          title="Hand-picked yatras crafted by locals"
          subtitle="All inclusive packages — stay, meals, transport, guide, and unforgettable memories. Optional pro photographer add-on with every tour."
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {topPackages.map((p, i) => <PackageCard key={p.id} p={p} index={i} />)}
        </div>
        <div className="text-center mt-10">
          <Link href="/packages" className="inline-flex items-center gap-2 text-amber-700 hover:text-amber-800 font-semibold">
            Browse all packages <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* PHOTOSHOOT SECTION */}
      <section className="py-20 px-4 bg-stone-950 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-20" style={{ backgroundImage: "url(https://images.unsplash.com/photo-1554080353-a576cf803bda?w=2000)", backgroundSize: "cover" }} />
        <div className="relative max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 text-xs font-semibold uppercase tracking-widest mb-4">
              <Camera className="w-3.5 h-3.5" /> Exclusive Add-on
            </span>
            <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold leading-tight">
              {siteConfig.photoshoot.title}
            </h2>
            <p className="mt-5 text-stone-300 text-lg leading-relaxed">
              {siteConfig.photoshoot.description}
            </p>
            <ul className="mt-6 space-y-2.5">
              {siteConfig.photoshoot.bullets.map((b) => (
                <li key={b} className="flex items-start gap-3 text-stone-200">
                  <Camera className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
            <div className="mt-7 flex items-center gap-5 flex-wrap">
              <div>
                <div className="text-xs text-stone-400">Starting from</div>
                <div className="text-4xl font-bold text-amber-400">₹{siteConfig.photoshoot.priceFrom.toLocaleString("en-IN")} <span className="text-sm text-stone-400 font-normal">/ day</span></div>
              </div>
              <Link href="/booking?photoshoot=yes" className="px-6 py-3 rounded-full bg-amber-500 hover:bg-amber-400 text-stone-900 font-semibold">
                Add Photographer
              </Link>
            </div>
          </motion.div>
          <div className="grid grid-cols-2 gap-3">
            {["ph2.jfif", "pik6.avif", "https://images.unsplash.com/photo-1609920658906-8223bd289001?w=600", "ph3.jfif"].map((src, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={`relative rounded-2xl overflow-hidden ${i % 2 === 0 ? "aspect-[3/4]" : "aspect-[3/4] mt-8"}`}
              >
                <img src={src} alt="" className="w-full h-full object-cover" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY US */}
      <section className="py-20 sm:py-28 px-4 max-w-7xl mx-auto">
        <SectionTitle
          kicker="Why Choose Us"
          title="Not a website. A team that picks up your call at 11 PM."
          subtitle="We are based in Bhopal. We've personally driven every road, tasted every meal, and met every host you'll meet."
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {siteConfig.whyUs.map((w, i) => (
            <motion.div
              key={w.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-6 rounded-2xl bg-gradient-to-br from-amber-50 to-orange-50 border border-amber-100 hover:shadow-lg transition"
            >
              <div className="w-12 h-12 rounded-xl bg-amber-600 grid place-items-center text-white mb-4">
                {i === 0 && <MapPin className="w-5 h-5" />}
                {i === 1 && <Camera className="w-5 h-5" />}
                {i === 2 && <Phone className="w-5 h-5" />}
                {i === 3 && <Award className="w-5 h-5" />}
              </div>
              <h3 className="font-serif text-xl font-bold text-stone-900 mb-2">{w.title}</h3>
              <p className="text-sm text-stone-600 leading-relaxed">{w.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-20 px-4 bg-gradient-to-b from-amber-50 to-orange-50">
        <div className="max-w-7xl mx-auto">
          <SectionTitle
            kicker="Travelers Love Us"
            title="12,400+ happy memories. Counting."
          />
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white rounded-2xl p-7 shadow-sm hover:shadow-xl transition"
              >
                <Quote className="w-8 h-8 text-amber-400 mb-3" />
                <p className="text-stone-700 leading-relaxed text-[15px]">{t.text}</p>
                <div className="flex items-center gap-3 mt-5 pt-5 border-t border-stone-100">
                  <img src={t.img} alt={t.name} className="w-12 h-12 rounded-full object-cover" />
                  <div>
                    <div className="font-semibold text-stone-900">{t.name}</div>
                    <div className="text-xs text-amber-700">{t.trip}</div>
                  </div>
                  <div className="ml-auto flex text-amber-500">{[...Array(5)].map((_, j) => <Star key={j} className="w-3.5 h-3.5 fill-current" />)}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4">
        <div className="max-w-5xl mx-auto relative overflow-hidden rounded-3xl bg-stone-900 text-white p-10 sm:p-16 text-center">
          <div className="absolute inset-0 opacity-30" style={{ backgroundImage: "url(https://images.unsplash.com/photo-1561361513-2d000a50f0dc?w=2000)", backgroundSize: "cover", backgroundPosition: "center" }} />
          <div className="absolute inset-0 bg-gradient-to-r from-stone-900 via-stone-900/80 to-transparent" />
          <div className="relative">
            <Heart className="w-10 h-10 text-amber-400 mx-auto mb-4" />
            <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold leading-tight">Ready to write your <span className="text-amber-400">MP story?</span></h2>
            <p className="text-stone-300 max-w-xl mx-auto mt-4 text-lg">Talk to us today. Get a custom itinerary in 24 hours. No pushy sales. Just real travel advice.</p>
            <div className="flex flex-wrap items-center justify-center gap-3 mt-7">
              <Link href="/booking" className="px-7 py-3.5 rounded-full bg-amber-500 hover:bg-amber-400 text-stone-900 font-bold shadow-xl">Book Free Consultation</Link>
              <a href={whatsappLink()} target="_blank" rel="noreferrer" className="px-7 py-3.5 rounded-full bg-white/10 border border-white/20 hover:bg-white/20 text-white font-semibold backdrop-blur">WhatsApp Now</a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
