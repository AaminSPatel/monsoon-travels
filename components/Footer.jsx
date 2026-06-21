import Link from "next/link";
import { Mountain, Mail, Phone, MapPin } from "lucide-react";
import { FaInstagram, FaFacebookF, FaYoutube } from "react-icons/fa";

import { siteConfig, whatsappLink } from "@/lib/siteConfig";

export default function Footer() {
  return (
    <footer className="bg-stone-900 text-stone-200 mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid grid-cols-1 md:grid-cols-4 gap-10">
        <div className="md:col-span-1">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-500 to-orange-600 grid place-items-center text-white">
              <Mountain className="w-5 h-5" />
            </div>
            <div>
              <div className="font-serif font-bold text-lg">{siteConfig.brand.name}</div>
              <div className="text-xs text-amber-400/80">{siteConfig.brand.tagline}</div>
            </div>
          </div>
          <p className="text-sm text-stone-400 leading-relaxed">
            Curated journeys through Madhya Pradesh — sacred temples, royal heritage, monsoon waterfalls & wildlife.
          </p>
          <div className="flex gap-3 mt-5">
            <a href={siteConfig.social.instagram} target="_blank" rel="noreferrer" className="w-9 h-9 grid place-items-center rounded-full bg-stone-800 hover:bg-amber-600 transition"><FaInstagram className="w-4 h-4" /></a>
            <a href={siteConfig.social.facebook} target="_blank" rel="noreferrer" className="w-9 h-9 grid place-items-center rounded-full bg-stone-800 hover:bg-amber-600 transition"><FaFacebookF className="w-4 h-4" /></a>
            <a href={siteConfig.social.youtube} target="_blank" rel="noreferrer" className="w-9 h-9 grid place-items-center rounded-full bg-stone-800 hover:bg-amber-600 transition"><FaYoutube className="w-4 h-4" /></a>

          </div>
        </div>

        <div>
          <h4 className="font-semibold text-white mb-4">Quick Links</h4>
          <ul className="space-y-2 text-sm text-stone-400">
            <li><Link href="/" className="hover:text-amber-400">Home</Link></li>
            <li><Link href="/destinations" className="hover:text-amber-400">Destinations</Link></li>
            <li><Link href="/packages" className="hover:text-amber-400">Packages</Link></li>
            <li><Link href="/booking" className="hover:text-amber-400">Book Now</Link></li>
            <li><Link href="/contact" className="hover:text-amber-400">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold text-white mb-4">Popular Tours</h4>
          <ul className="space-y-2 text-sm text-stone-400">
            <li><Link href="/packages" className="hover:text-amber-400">Mahakaleshwar Yatra</Link></li>
            <li><Link href="/packages" className="hover:text-amber-400">Khajuraho Heritage</Link></li>
            <li><Link href="/packages" className="hover:text-amber-400">Pachmarhi Monsoon</Link></li>
            <li><Link href="/packages" className="hover:text-amber-400">Bandhavgarh Safari</Link></li>
            <li><Link href="/packages" className="hover:text-amber-400">Chitrakoot Yatra</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold text-white mb-4">Get in Touch</h4>
          <ul className="space-y-3 text-sm text-stone-400">
            <li className="flex items-start gap-2"><Phone className="w-4 h-4 mt-0.5 text-amber-400" /><a href={`tel:${siteConfig.contact.phone}`}>{siteConfig.contact.phone}</a></li>
            <li className="flex items-start gap-2"><Mail className="w-4 h-4 mt-0.5 text-amber-400" /><a href={`mailto:${siteConfig.contact.email}`}>{siteConfig.contact.email}</a></li>
            <li className="flex items-start gap-2"><MapPin className="w-4 h-4 mt-0.5 text-amber-400" />{siteConfig.contact.address}</li>
          </ul>
          <a href={whatsappLink()} target="_blank" rel="noreferrer" className="inline-block mt-4 px-4 py-2 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-medium">
            Chat on WhatsApp
          </a>
        </div>
      </div>
      <div className="border-t border-stone-800 py-5 text-center text-xs text-stone-500">
        © {new Date().getFullYear()} {siteConfig.brand.name}. All rights reserved. • GST: {siteConfig.business.gstNumber}
      </div>
    </footer>
  );
}
