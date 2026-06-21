"use client";

import { MessageCircle } from "lucide-react";
import { whatsappLink, siteConfig } from "@/lib/siteConfig";
import { motion } from "framer-motion";

export default function WhatsAppButton() {
  return (
    <motion.a
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 1, type: "spring" }}
      href={whatsappLink(`Hi ${siteConfig.brand.name}, I want to plan a Madhya Pradesh trip.`)}
      target="_blank"
      rel="noreferrer"
      className="fixed bottom-6 right-6 z-50 group"
      aria-label="Chat on WhatsApp"
    >
      <span className="absolute inset-0 rounded-full bg-emerald-500 opacity-60 animate-ping" />
      <span className="relative flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white pl-4 pr-5 py-3 rounded-full shadow-2xl transition-all">
        <MessageCircle className="w-5 h-5" />
        <span className="font-medium text-sm hidden sm:block">Chat on WhatsApp</span>
      </span>
    </motion.a>
  );
}
