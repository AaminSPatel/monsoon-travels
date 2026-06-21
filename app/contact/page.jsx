"use client";

import { useState } from "react";
import { siteConfig, whatsappLink } from "@/lib/siteConfig";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Clock, MessageCircle, Send } from "lucide-react";

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.message) { toast.error("Name and message required"); return; }
    setLoading(true);
    try {
      const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) });
      if (!res.ok) throw new Error("Failed");
      toast.success("Message sent! We'll reply within 2 hours.");
      setForm({ name: "", email: "", phone: "", message: "" });
    } catch (e) { toast.error("Failed to send"); } finally { setLoading(false); }
  };

  return (
    <div>
      <section className="pt-16 pb-10 bg-gradient-to-b from-amber-50 to-stone-50">
        <div className="max-w-4xl mx-auto px-4 text-center pt-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <span className="inline-block px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-semibold uppercase tracking-widest mb-3">Get in Touch</span>
            <h1 className="font-serif text-4xl sm:text-6xl font-bold text-stone-900 leading-tight">Let's plan your <span className="text-shimmer">dream MP trip</span></h1>
            <p className="text-stone-600 mt-3 text-lg">We reply on WhatsApp instantly. Or fill the form below.</p>
          </motion.div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 py-12 grid lg:grid-cols-[1fr_1.2fr] gap-8">
        <div className="space-y-5">
          <div className="rounded-3xl bg-stone-900 text-white p-8">
            <h3 className="font-serif text-2xl font-bold mb-5">Reach out directly</h3>
            <div className="space-y-5">
              <a href={`tel:${siteConfig.contact.phone}`} className="flex items-start gap-3 group">
                <div className="w-10 h-10 rounded-xl bg-amber-500 grid place-items-center"><Phone className="w-4 h-4 text-stone-900" /></div>
                <div>
                  <div className="text-xs uppercase tracking-widest text-stone-400">Call</div>
                  <div className="font-semibold group-hover:text-amber-400">{siteConfig.contact.phone}</div>
                </div>
              </a>
              <a href={whatsappLink()} target="_blank" rel="noreferrer" className="flex items-start gap-3 group">
                <div className="w-10 h-10 rounded-xl bg-emerald-500 grid place-items-center"><MessageCircle className="w-4 h-4 text-white" /></div>
                <div>
                  <div className="text-xs uppercase tracking-widest text-stone-400">WhatsApp — Fastest</div>
                  <div className="font-semibold group-hover:text-emerald-400">Tap to chat instantly</div>
                </div>
              </a>
              <a href={`mailto:${siteConfig.contact.email}`} className="flex items-start gap-3 group">
                <div className="w-10 h-10 rounded-xl bg-blue-500 grid place-items-center"><Mail className="w-4 h-4 text-white" /></div>
                <div>
                  <div className="text-xs uppercase tracking-widest text-stone-400">Email</div>
                  <div className="font-semibold group-hover:text-blue-400 break-all">{siteConfig.contact.email}</div>
                </div>
              </a>
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-rose-500 grid place-items-center"><MapPin className="w-4 h-4 text-white" /></div>
                <div>
                  <div className="text-xs uppercase tracking-widest text-stone-400">Office</div>
                  <div className="font-semibold">{siteConfig.contact.address}</div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-violet-500 grid place-items-center"><Clock className="w-4 h-4 text-white" /></div>
                <div>
                  <div className="text-xs uppercase tracking-widest text-stone-400">Hours</div>
                  <div className="font-semibold">{siteConfig.business.operatingHours}</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <motion.form initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} onSubmit={submit} className="bg-white rounded-3xl shadow-md p-6 sm:p-8 space-y-5">
          <div>
            <Label>Name *</Label>
            <Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="mt-1.5" placeholder="Your name" />
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <Label>Phone</Label>
              <Input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="mt-1.5" placeholder="+91 ..." />
            </div>
            <div>
              <Label>Email</Label>
              <Input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="mt-1.5" placeholder="you@email.com" />
            </div>
          </div>
          <div>
            <Label>Message *</Label>
            <Textarea value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} rows={5} className="mt-1.5" placeholder="Tell us about your dream trip..." />
          </div>
          <Button type="submit" disabled={loading} className="w-full h-12 bg-stone-900 hover:bg-amber-600 text-white rounded-full font-semibold">
            {loading ? "Sending..." : <><Send className="w-4 h-4 mr-2" />Send Message</>}
          </Button>
        </motion.form>
      </section>
    </div>
  );
}
