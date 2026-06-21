"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { packages } from "@/lib/packages";
import { destinations } from "@/lib/destinations";
import { siteConfig, whatsappLink } from "@/lib/siteConfig";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { toast } from "sonner";
import { CheckCircle2, Phone, Calendar, Users, MapPin, Camera, MessageCircle } from "lucide-react";

function BookingInner() {
  const sp = useSearchParams();
  const initialPkg = sp.get("package") || "";
  const initialDest = sp.get("destination") || "";
  const initialPhotoshoot = sp.get("photoshoot") === "yes";

  const [form, setForm] = useState({
    name: "", phone: "", email: "",
    travelers: 2,
    travelDate: "",
    packageId: initialPkg,
    destination: initialDest,
    photoshoot: initialPhotoshoot,
    notes: "",
  });
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);

  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const submit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.phone) {
      toast.error("Please fill name and phone");
      return;
    }
    setLoading(true);
    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed");
      setDone(true);
      toast.success("Booking received! We'll call you within 30 mins.");
    } catch (err) {
      toast.error(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  if (done) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-32 text-center">
        <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="w-20 h-20 mx-auto rounded-full bg-emerald-100 grid place-items-center">
          <CheckCircle2 className="w-10 h-10 text-emerald-600" />
        </motion.div>
        <h2 className="font-serif text-4xl font-bold mt-6 text-stone-900">Booking received!</h2>
        <p className="text-stone-600 mt-3 text-lg">Hi {form.name}, our travel expert will call you on <strong>{form.phone}</strong> within 30 minutes with a custom itinerary.</p>
        <a href={whatsappLink(`Hi, I just submitted a booking. Name: ${form.name}, Phone: ${form.phone}`)} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 mt-7 px-6 py-3 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold">
          <MessageCircle className="w-4 h-4" /> Chat on WhatsApp now
        </a>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50 to-stone-50">
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="inline-block px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-semibold uppercase tracking-widest mb-3">Easy Booking</span>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold text-stone-900">Plan your <span className="text-shimmer">MP yatra</span> in 60 seconds</h1>
          <p className="text-stone-600 mt-3">Fill the form below. Our travel expert calls you within 30 minutes — no spam.</p>
        </div>

        <div className="grid lg:grid-cols-[1.4fr_1fr] gap-8">
          <motion.form
            onSubmit={submit}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-3xl shadow-md p-6 sm:p-8 space-y-5"
          >
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <Label>Full Name *</Label>
                <Input value={form.name} onChange={(e) => set("name", e.target.value)} placeholder="Your name" className="mt-1.5" />
              </div>
              <div>
                <Label>Phone (WhatsApp) *</Label>
                <Input value={form.phone} onChange={(e) => set("phone", e.target.value)} placeholder="+91 98xxx xxxxx" className="mt-1.5" />
              </div>
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <Label>Email (optional)</Label>
                <Input type="email" value={form.email} onChange={(e) => set("email", e.target.value)} placeholder="you@email.com" className="mt-1.5" />
              </div>
              <div>
                <Label>Travel Date</Label>
                <Input type="date" value={form.travelDate} onChange={(e) => set("travelDate", e.target.value)} className="mt-1.5" />
              </div>
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <Label>Choose Package</Label>
                <select value={form.packageId} onChange={(e) => set("packageId", e.target.value)} className="mt-1.5 w-full h-10 px-3 rounded-md border border-input bg-background text-sm">
                  <option value="">-- Custom / Not Sure --</option>
                  {packages.map((p) => <option key={p.id} value={p.id}>{p.name} — ₹{p.price.toLocaleString("en-IN")}</option>)}
                </select>
              </div>
              <div>
                <Label>Or Pick a Destination</Label>
                <select value={form.destination} onChange={(e) => set("destination", e.target.value)} className="mt-1.5 w-full h-10 px-3 rounded-md border border-input bg-background text-sm">
                  <option value="">-- Any --</option>
                  {destinations.map((d) => <option key={d.id} value={d.name}>{d.name}</option>)}
                </select>
              </div>
            </div>
            <div>
              <Label>Number of Travelers</Label>
              <Input type="number" min="1" max="40" value={form.travelers} onChange={(e) => set("travelers", Number(e.target.value))} className="mt-1.5" />
            </div>

            <div className="flex items-start gap-3 p-4 rounded-xl bg-amber-50 border border-amber-200">
              <Checkbox checked={form.photoshoot} onCheckedChange={(v) => set("photoshoot", !!v)} className="mt-1" />
              <div className="flex-1">
                <div className="flex items-center gap-2 font-semibold text-stone-900">
                  <Camera className="w-4 h-4 text-amber-600" /> Add Pro Photographer (₹{siteConfig.photoshoot.priceFrom.toLocaleString("en-IN")}/day)
                </div>
                <p className="text-sm text-stone-600 mt-0.5">A photographer travels with your group — 200+ edited photos delivered in 7 days.</p>
              </div>
            </div>

            <div>
              <Label>Any special requirements?</Label>
              <Textarea value={form.notes} onChange={(e) => set("notes", e.target.value)} placeholder="E.g., senior citizens, vegetarian only, drone shots, etc." className="mt-1.5" rows={3} />
            </div>

            <Button type="submit" disabled={loading} className="w-full h-12 bg-stone-900 hover:bg-amber-600 text-white text-base rounded-full font-semibold">
              {loading ? "Sending..." : "Get My Custom Itinerary →"}
            </Button>
            <p className="text-xs text-center text-stone-500">No charge to enquire. We call within 30 mins.</p>
          </motion.form>

          <aside className="space-y-4">
            <div className="rounded-3xl overflow-hidden relative aspect-[4/5] bg-stone-900">
              <img src="https://images.unsplash.com/photo-1561361513-2d000a50f0dc?w=1200" alt="" className="w-full h-full object-cover opacity-90" />
              <div className="absolute inset-0 bg-gradient-to-t from-stone-900 via-stone-900/40 to-transparent" />
              <div className="absolute bottom-0 p-6 text-white">
                <h3 className="font-serif text-3xl font-bold leading-tight">Why book with us?</h3>
                <ul className="mt-4 space-y-2 text-sm">
                  <li className="flex gap-2"><CheckCircle2 className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" /> Local team based in Bhopal</li>
                  <li className="flex gap-2"><CheckCircle2 className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" /> Free cancellation up to 7 days</li>
                  <li className="flex gap-2"><CheckCircle2 className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" /> No hidden charges. Ever.</li>
                  <li className="flex gap-2"><CheckCircle2 className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" /> 24x7 on-trip WhatsApp manager</li>
                </ul>
              </div>
            </div>

            <div className="rounded-2xl border border-stone-200 p-5 bg-white">
              <div className="font-semibold text-stone-900 mb-2 flex items-center gap-2"><Phone className="w-4 h-4 text-amber-600" /> Prefer to talk?</div>
              <p className="text-sm text-stone-600">Call us: <a href={`tel:${siteConfig.contact.phone}`} className="font-semibold text-stone-900">{siteConfig.contact.phone}</a></p>
              <a href={whatsappLink()} target="_blank" rel="noreferrer" className="mt-3 inline-flex items-center gap-2 text-emerald-700 font-semibold text-sm">
                <MessageCircle className="w-4 h-4" /> WhatsApp us instantly →
              </a>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}

export default function BookingPage() {
  return (
    <Suspense fallback={<div className="p-20 text-center text-stone-500">Loading...</div>}>
      <BookingInner />
    </Suspense>
  );
}
