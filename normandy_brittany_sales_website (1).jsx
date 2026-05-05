import React, { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Bike, Hotel, Landmark, Ship, Utensils, CalendarDays, CloudSun, Users, Star, ArrowRight, ShieldCheck, Train, BadgeDollarSign } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const itinerary = [
  { day: "Day 1", title: "Fontaine-Henry to Juno Beach", ride: "39 km / 24 mi", hook: "Renaissance château arrival, private picnic energy, and the first emotional D-Day beach moment." },
  { day: "Day 2", title: "Omaha Beach + Overlord Museum", ride: "46 km / 29 mi", hook: "A signature history day with Omaha Beach, the American Cemetery, and a private catered lunch with WWII expert Guillaume Marie." },
  { day: "Day 3", title: "Longues-sur-Mer + Arromanches", ride: "43 km / 27 mi", hook: "Coastal riding, landing-beach context, and local storytelling that deepens the WWII arc." },
  { day: "Day 4", title: "Mont Saint-Michel", ride: "18 km / 11 mi", hook: "A behind-the-scenes expert visit to one of medieval Europe’s most extraordinary sites, designed to avoid the crowds." },
  { day: "Day 5", title: "Saint-Malo + Brittany Coast", ride: "40 km / 25 mi", hook: "Sea air, pirate-city atmosphere, Dinard elegance, and a final Breton music moment." },
];

const sellingPoints = [
  { icon: Landmark, title: "D-Day storytelling", body: "Omaha, Juno, Gold, the American Cemetery, Overlord Museum, and expert-led interpretation make this emotionally memorable." },
  { icon: Star, title: "Access clients can’t self-book", body: "Private château moments, a Norman Baron’s Calvados story, Mont Saint-Michel access, and hosted cultural encounters." },
  { icon: Hotel, title: "Boutique 5-star hotels", body: "Three nights unpacked in Bayeux at Villa Lara, then a sea-view finish at Castelbrac in Dinard." },
  { icon: Bike, title: "Approachable riding", body: "Moderate, paved, road-bike-friendly routes with e-bikes available and long options for stronger riders." },
];

const fit = ["Culturally curious cyclists", "WWII and history lovers", "France repeat travellers", "Couples or friends wanting hotels, food, and access", "Mixed-ability riders who may appreciate e-bikes"];
const notFit = ["Clients seeking hot-weather pool lounging", "Flat-only riders", "Travellers focused only on lowest price", "Wine-country-first clients"];

const objections = [
  { q: "Why is B&R more expensive?", a: "Position the trip around access, not commodity biking: private historians, Juno Beach, hosted meals, Mont Saint-Michel expertise, and stronger boutique hotel choices." },
  { q: "Is the riding too hard?", a: "Moderate is accurate: no long climbs, but short hills and coastal wind matter. E-bikes are the right recommendation for mixed-ability couples." },
  { q: "What about weather?", a: "Normandy and Brittany are Channel-influenced: beautiful, changeable, sometimes windy. Sell it as authentic coastal France and advise layers even in July." },
  { q: "How should clients arrive?", a: "Arrival by car is easiest. Drop-off through Rennes is efficient, with direct TGV service to Paris Montparnasse in under two hours." },
];

const competitors = [
  { company: "B&R", days: 6, price: "$7,295–$7,495", dates: 9, takeaway: "Premium, strongest access and hotel story." },
  { company: "Duvine", days: 6, price: "$6,595", dates: 14, takeaway: "Lower price; less Normandy/Brittany breadth." },
  { company: "Backroads", days: 6, price: "$5,799–$6,149", dates: 27, takeaway: "More dates and lower price; less exclusive access." },
];

function Pill({ children }) {
  return <span className="rounded-full border border-stone-300 bg-white/70 px-4 py-2 text-sm text-stone-700 shadow-sm backdrop-blur">{children}</span>;
}

function SectionHeader({ eyebrow, title, body }) {
  return (
    <div className="mx-auto max-w-3xl text-center">
      <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-amber-700">{eyebrow}</p>
      <h2 className="text-3xl font-semibold tracking-tight text-stone-950 md:text-5xl">{title}</h2>
      {body && <p className="mt-5 text-lg leading-8 text-stone-600">{body}</p>}
    </div>
  );
}

export default function NormandyBrittanySalesWebsite() {
  const [activeObjection, setActiveObjection] = useState(0);

  return (
    <div className="min-h-screen bg-[#f8f4eb] text-stone-950">
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_10%,rgba(217,119,6,0.18),transparent_28%),radial-gradient(circle_at_80%_20%,rgba(14,116,144,0.17),transparent_28%),linear-gradient(135deg,#fbf7ef,#eef3ef)]" />
        <div className="relative mx-auto grid max-w-7xl gap-10 px-6 py-16 md:grid-cols-[1.05fr_0.95fr] md:py-24 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <div className="mb-8 flex flex-wrap gap-3">
              <Pill>6 days</Pill>
              <Pill>5 riding days</Pill>
              <Pill>From $7,295 USD</Pill>
              <Pill>Moderate biking</Pill>
            </div>
            <p className="mb-4 text-sm font-bold uppercase tracking-[0.3em] text-amber-700">B&R Sales Companion</p>
            <h1 className="max-w-4xl text-5xl font-semibold tracking-tight md:text-7xl">Normandy & Brittany Biking</h1>
            <p className="mt-6 max-w-2xl text-xl leading-9 text-stone-700">A history-rich, boutique-hotel cycling journey through D-Day beaches, Mont Saint-Michel, Saint-Malo, and the Brittany coast — built around access clients cannot easily replicate on their own.</p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Button className="rounded-full px-7 py-6 text-base">Use this pitch <ArrowRight className="ml-2 h-4 w-4" /></Button>
              <Button variant="outline" className="rounded-full border-stone-400 bg-white/60 px-7 py-6 text-base">Compare vs competitors</Button>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7, delay: 0.1 }} className="relative">
            <Card className="overflow-hidden rounded-[2rem] border-0 bg-stone-950 text-white shadow-2xl">
              <CardContent className="p-0">
                <div className="h-72 bg-[linear-gradient(rgba(0,0,0,.22),rgba(0,0,0,.5)),url('https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1600&q=80')] bg-cover bg-center" />
                <div className="space-y-5 p-8">
                  <div className="flex items-start gap-4">
                    <MapPin className="mt-1 h-6 w-6 text-amber-300" />
                    <div>
                      <h3 className="text-2xl font-semibold">The sales angle</h3>
                      <p className="mt-2 text-stone-300">For clients who want France with emotional depth: exceptional history, excellent food, coastal landscapes, and two of the best boutique hotels in the region.</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-3 text-center">
                    <div className="rounded-2xl bg-white/10 p-4"><div className="text-2xl font-semibold">37 km</div><div className="text-xs text-stone-300">avg daily ride</div></div>
                    <div className="rounded-2xl bg-white/10 p-4"><div className="text-2xl font-semibold">2</div><div className="text-xs text-stone-300">5-star stays</div></div>
                    <div className="rounded-2xl bg-white/10 p-4"><div className="text-2xl font-semibold">3</div><div className="text-xs text-stone-300">D-Day beaches</div></div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      <section className="px-6 py-20 lg:px-8">
        <SectionHeader eyebrow="Why clients buy" title="Lead with access, emotion, and hotels." body="This is not simply a bike trip in northern France. The strongest pitch is a layered cultural journey: D-Day stories, medieval wonder, private local hosts, and a polished B&R hotel arc." />
        <div className="mx-auto mt-12 grid max-w-7xl gap-5 md:grid-cols-2 lg:grid-cols-4">
          {sellingPoints.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div key={item.title} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.06 }}>
                <Card className="h-full rounded-3xl border-stone-200 bg-white/80 shadow-sm backdrop-blur">
                  <CardContent className="p-7">
                    <Icon className="mb-5 h-9 w-9 text-amber-700" />
                    <h3 className="text-xl font-semibold">{item.title}</h3>
                    <p className="mt-3 leading-7 text-stone-600">{item.body}</p>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </section>

      <section className="bg-stone-950 px-6 py-20 text-white lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-amber-300">Day-by-day sales map</p>
            <h2 className="text-4xl font-semibold tracking-tight md:text-5xl">Each day has a clean hook.</h2>
            <p className="mt-5 text-lg leading-8 text-stone-300">Use the daily route not as logistics, but as proof: the trip moves from Normandy history into Mont Saint-Michel and finishes with a coastal Brittany flourish.</p>
          </div>
          <div className="space-y-4">
            {itinerary.map((day) => (
              <div key={day.day} className="grid gap-4 rounded-3xl border border-white/10 bg-white/5 p-5 md:grid-cols-[110px_1fr_110px]">
                <div className="font-semibold text-amber-300">{day.day}</div>
                <div>
                  <h3 className="text-xl font-semibold">{day.title}</h3>
                  <p className="mt-2 text-stone-300">{day.hook}</p>
                </div>
                <div className="text-sm text-stone-300 md:text-right">{day.ride}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-20 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-2">
          <Card className="rounded-[2rem] border-0 bg-white shadow-sm">
            <CardContent className="p-8 md:p-10">
              <Users className="mb-5 h-10 w-10 text-emerald-700" />
              <h2 className="text-3xl font-semibold">Best-fit clients</h2>
              <div className="mt-6 grid gap-3">
                {fit.map((item) => <div key={item} className="rounded-2xl bg-emerald-50 px-5 py-4 text-stone-800">{item}</div>)}
              </div>
            </CardContent>
          </Card>
          <Card className="rounded-[2rem] border-0 bg-white shadow-sm">
            <CardContent className="p-8 md:p-10">
              <ShieldCheck className="mb-5 h-10 w-10 text-rose-700" />
              <h2 className="text-3xl font-semibold">Qualify carefully</h2>
              <div className="mt-6 grid gap-3">
                {notFit.map((item) => <div key={item} className="rounded-2xl bg-rose-50 px-5 py-4 text-stone-800">{item}</div>)}
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      <section className="bg-white px-6 py-20 lg:px-8">
        <SectionHeader eyebrow="Objection handling" title="Fast answers for live sales calls." body="Click an objection and use the response as client-facing language or as a prompt for follow-up questions." />
        <div className="mx-auto mt-12 grid max-w-6xl gap-6 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="space-y-3">
            {objections.map((item, index) => (
              <button key={item.q} onClick={() => setActiveObjection(index)} className={`w-full rounded-2xl px-5 py-4 text-left font-medium transition ${activeObjection === index ? "bg-stone-950 text-white" : "bg-stone-100 text-stone-700 hover:bg-stone-200"}`}>{item.q}</button>
            ))}
          </div>
          <Card className="rounded-[2rem] border-0 bg-[#f8f4eb] shadow-sm">
            <CardContent className="p-8 md:p-10">
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-amber-700">Recommended response</p>
              <h3 className="mt-4 text-3xl font-semibold">{objections[activeObjection].q}</h3>
              <p className="mt-5 text-xl leading-9 text-stone-700">{objections[activeObjection].a}</p>
            </CardContent>
          </Card>
        </div>
      </section>

      <section className="px-6 py-20 lg:px-8">
        <SectionHeader eyebrow="Competitive positioning" title="Premium, but defendable." body="The answer is not to hide the price premium. It is to attach the premium to specific B&R value: access, hotels, historical depth, and a more complete Normandy-to-Brittany arc." />
        <div className="mx-auto mt-12 max-w-6xl overflow-hidden rounded-[2rem] bg-white shadow-sm">
          <div className="grid grid-cols-5 bg-stone-950 px-6 py-4 text-sm font-semibold uppercase tracking-wider text-white">
            <div>Company</div><div>Days</div><div>Price</div><div>Dates</div><div>Sales takeaway</div>
          </div>
          {competitors.map((row) => (
            <div key={row.company} className="grid grid-cols-5 gap-3 border-b border-stone-100 px-6 py-5 text-stone-700 last:border-0">
              <div className="font-semibold text-stone-950">{row.company}</div><div>{row.days}</div><div>{row.price}</div><div>{row.dates}</div><div>{row.takeaway}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-[#173f3a] px-6 py-20 text-white lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-3">
          <Card className="rounded-3xl border-white/10 bg-white/10 text-white shadow-none">
            <CardContent className="p-7"><CalendarDays className="mb-4 h-8 w-8 text-amber-300" /><h3 className="text-2xl font-semibold">When to sell it</h3><p className="mt-3 text-white/75">May through September works, but set expectations: Channel weather is variable and clients should pack layers.</p></CardContent>
          </Card>
          <Card className="rounded-3xl border-white/10 bg-white/10 text-white shadow-none">
            <CardContent className="p-7"><Train className="mb-4 h-8 w-8 text-amber-300" /><h3 className="text-2xl font-semibold">Logistics cue</h3><p className="mt-3 text-white/75">Recommend arrival by car. Depart through Rennes for efficient TGV connections back to Paris.</p></CardContent>
          </Card>
          <Card className="rounded-3xl border-white/10 bg-white/10 text-white shadow-none">
            <CardContent className="p-7"><BadgeDollarSign className="mb-4 h-8 w-8 text-amber-300" /><h3 className="text-2xl font-semibold">Upsell cue</h3><p className="mt-3 text-white/75">Suggest e-bikes for mixed abilities and pre/post nights in Cabourg, Deauville, Honfleur, Dinard, or Saint-Malo.</p></CardContent>
          </Card>
        </div>
      </section>

      <footer className="px-6 py-12 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 border-t border-stone-300 pt-8 md:flex-row md:items-center md:justify-between">
          <div>
            <h3 className="text-xl font-semibold">Normandy & Brittany Biking 2027</h3>
            <p className="mt-1 text-stone-600">Internal sales website generated from the sales workbook.</p>
          </div>
          <div className="flex flex-wrap gap-2 text-sm text-stone-600">
            <span className="rounded-full bg-white px-4 py-2">History</span>
            <span className="rounded-full bg-white px-4 py-2">Hotels</span>
            <span className="rounded-full bg-white px-4 py-2">Access</span>
            <span className="rounded-full bg-white px-4 py-2">Moderate biking</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
