import { Fraunces, Inter } from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/lib/siteConfig";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
//import { Toaster } from "@/components/ui/sonner";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
  weight: ["400", "500", "600", "700", "800", "900"],
});
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL("https://temple-explorer-19.preview.emergentagent.com"),
  title: {
    default: `${siteConfig.brand.name} | ${siteConfig.brand.tagline}`,
    template: `%s | ${siteConfig.brand.name}`,
  },
  description:
    "Best Madhya Pradesh tour packages — Mahakaleshwar, Omkareshwar, Khajuraho, Pachmarhi, Bandhavgarh, Kanha, Mandu, Orchha, Chitrakoot. Monsoon specials & curated yatras with optional pro photographer.",
  keywords: [
    "Madhya Pradesh tour packages",
    "MP tourism",
    "Mahakaleshwar Ujjain tour",
    "Omkareshwar Jyotirlinga package",
    "Khajuraho tour",
    "Pachmarhi monsoon trip",
    "Bandhavgarh tiger safari",
    "Kanha National Park",
    "Mandu monsoon",
    "Chitrakoot yatra",
    "MP temple tour",
    "Bhedaghat Marble Rocks",
  ],
  openGraph: {
    title: `${siteConfig.brand.name} — ${siteConfig.brand.tagline}`,
    description:
      "Curated tours through Madhya Pradesh — Temples, Tigers, Waterfalls & Heritage. Optional photographer add-on.",
    type: "website",
    locale: "en_IN",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${fraunces.variable} ${inter.variable}`}>
      <body className="min-h-screen bg-stone-50 text-stone-900 font-sans antialiased">
        <Navbar />
        <main className="pt-16">{children}</main>
        <Footer />
        <WhatsAppButton />
        {/* Toaster component was referenced but not imported. Commenting it out to unblock build. */}
        {/* <Toaster richColors position="top-center" /> */}

      </body>
    </html>
  );
}
