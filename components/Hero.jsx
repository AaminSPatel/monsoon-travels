"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Link from "next/link";
import { ArrowRight, Sparkles, MapPin } from "lucide-react";
import { siteConfig } from "@/lib/siteConfig";

export default function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });

  // Layered parallax: text rises while mountains stay
  const textY = useTransform(scrollYProgress, [0, 1], [0, -180]);
  const titleY = useTransform(scrollYProgress, [0, 1], [0, -240]);
  const m1Y = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const m2Y = useTransform(scrollYProgress, [0, 1], [0, 140]);
  const m3Y = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const sunY = useTransform(scrollYProgress, [0, 1], [0, -60]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section ref={ref} className="relative h-[100vh] min-h-[640px] overflow-hidden bg-gradient-to-b from-amber-50 via-orange-100 to-rose-100">
      {/* Sun glow */}
      <motion.div
        style={{ y: sunY }}
        className="absolute top-24 left-1/2 -translate-x-1/2 w-[520px] h-[520px] rounded-full bg-gradient-radial from-amber-300/70 via-orange-200/40 to-transparent blur-3xl"
      />

      {/* Decorative floating particles */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-amber-400/60 rounded-full"
            style={{ left: `${(i * 53) % 100}%`, top: `${(i * 37) % 80}%` }}
            animate={{ y: [0, -20, 0], opacity: [0.3, 1, 0.3] }}
            transition={{ duration: 3 + (i % 4), repeat: Infinity, delay: i * 0.2 }}
          />
        ))}
      </div>

      {/* CENTER TEXT (behind mountains, sticks out from behind) */}
      <motion.div style={{ y: titleY, opacity }} className="absolute inset-x-0 top-[18%] z-10 text-center px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/70 backdrop-blur border border-amber-200 text-amber-800 text-xs font-medium mb-5"
        >
          <Sparkles className="w-3.5 h-3.5" />
          MP Tourism’s Most Loved Curator — 4.9 ★ (12,400+ travelers)
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.1 }}
          className="font-serif font-black leading-[0.95] tracking-tight text-stone-900"
        >
          <span className="block text-5xl sm:text-7xl md:text-[8rem]">{siteConfig.hero.title}</span>
          <span className="block text-6xl sm:text-8xl md:text-[10rem] text-shimmer">{siteConfig.hero.titleHighlight}</span>
        </motion.h1>
      </motion.div>

      {/* Subtitle + CTAs (in front, on top) */}
      <motion.div
        style={{ y: textY, opacity }}
        className="absolute inset-x-0 bottom-[24%] z-30 text-center px-4"
      >
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 1 }}
          className="max-w-2xl mx-auto text-stone-800 text-base sm:text-lg md:text-xl leading-relaxed font-medium"
        >
          {siteConfig.hero.subtitle}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2 }}
          className="flex flex-wrap items-center justify-center gap-3 mt-7"
        >
          <Link
            href={siteConfig.hero.primaryCta.href}
            className="group inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-stone-900 text-white font-semibold shadow-xl hover:bg-amber-600 transition-all"
          >
            {siteConfig.hero.primaryCta.label}
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition" />
          </Link>
          <Link
            href={siteConfig.hero.secondaryCta.href}
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white/80 backdrop-blur border-2 border-stone-900/10 text-stone-900 font-semibold hover:bg-white transition"
          >
            <MapPin className="w-4 h-4" />
            {siteConfig.hero.secondaryCta.label}
          </Link>
        </motion.div>
      </motion.div>

      {/* MOUNTAIN LAYERS (in front of text, hiding bottom half) */}
      <motion.svg
        style={{ y: m1Y }}
        viewBox="0 0 1440 600" preserveAspectRatio="none"
        className="absolute bottom-0 inset-x-0 w-full h-[55%] z-20"
      >
        <defs>
          <linearGradient id="mtn1" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="#78350f" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#451a03" />
          </linearGradient>
        </defs>
        <path fill="url(#mtn1)" d="M0,400 L120,300 L240,360 L360,220 L480,320 L600,180 L720,300 L840,200 L960,310 L1080,240 L1200,330 L1320,260 L1440,340 L1440,600 L0,600 Z" />
      </motion.svg>

      <motion.svg
        style={{ y: m2Y }}
        viewBox="0 0 1440 500" preserveAspectRatio="none"
        className="absolute bottom-0 inset-x-0 w-full h-[45%] z-20"
      >
        <defs>
          <linearGradient id="mtn2" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="#92400e" />
            <stop offset="100%" stopColor="#7c2d12" />
          </linearGradient>
        </defs>
        <path fill="url(#mtn2)" d="M0,360 L100,260 L200,340 L320,200 L440,300 L560,240 L680,330 L800,220 L920,310 L1040,260 L1160,340 L1280,270 L1440,330 L1440,500 L0,500 Z" />
      </motion.svg>

      <motion.svg
        style={{ y: m3Y }}
        viewBox="0 0 1440 400" preserveAspectRatio="none"
        className="absolute bottom-0 inset-x-0 w-full h-[35%] z-20"
      >
        <defs>
          <linearGradient id="mtn3" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="#b45309" />
            <stop offset="100%" stopColor="#78350f" />
          </linearGradient>
        </defs>
        <path fill="url(#mtn3)" d="M0,320 L160,180 L320,280 L480,160 L640,260 L800,180 L960,280 L1120,200 L1280,290 L1440,220 L1440,400 L0,400 Z" />
      </motion.svg>

      {/* Scroll hint */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 8, 0] }}
        transition={{ delay: 1.6, y: { repeat: Infinity, duration: 1.8 } }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-40 text-xs uppercase tracking-[0.3em] text-amber-100/90"
      >
        ↓ Scroll to explore
      </motion.div>
    </section>
  );
}
