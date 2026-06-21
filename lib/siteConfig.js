// Re-export existing siteConfig so imports like "@/lib/siteConfig" work.
// Current canonical config lives in: data/siteConfig.js

// The existing file exports `business`, `destinations`, `packages`, etc.
// The app expects `siteConfig` and `whatsappLink`.

import { business } from "@/data/siteConfig";

export const siteConfig = {
  brand: {
    name: business.name,
    tagline: business.tagline,
    // keep compatibility for navbar
    logoImage: null,
  },
  stats: business.stats,
  photoshoot: {
    title: "Add a Pro Photographer to your trip",
    description: business.description,
    bullets: [
      "Professional photographer with your group",
      "200+ edited photos (7 days delivery)",
      "Optional drone shots (where allowed)",
    ],
    priceFrom: 999,
  },
  whyUs: [
    { title: "Local expertise", desc: "We plan with local knowledge of roads, timings & best viewpoints." },
    { title: "Curated experiences", desc: "Temples, wildlife, monsoon trails — nothing random." },
    { title: "Fast support", desc: "WhatsApp manager replies quickly during planning and travel." },
    { title: "Value-first pricing", desc: "Clear inclusions — no hidden charges." },
  ],
  social: {
    instagram: business.socials.instagram,
    facebook: business.socials.facebook,
    youtube: business.socials.youtube,
  },
  hero: {
    title: "Monsoon",
    titleHighlight: "Trails",
    subtitle: "A curated monsoon journey across Madhya Pradesh — temples, wildlife, waterfalls.",
    primaryCta: { label: "Book Free Consultation", href: "/booking" },
    secondaryCta: { label: "Explore Destinations", href: "/destinations" },
  },
  contact: {
    phone: business.contact.phonePrimary,
    email: business.contact.email,
    address: business.contact.address,
  },
  business: {
    operatingHours: business.contact.workingHours,
    gstNumber: "NA",
  },
};

export function whatsappLink(message) {
  const number = business.contact.whatsappNumber;
  const text = encodeURIComponent(message || business.contact.whatsappDefaultMessage);
  return `https://wa.me/${number}?text=${text}`;
}


