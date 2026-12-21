"use client";
import { useEffect, useState } from "react";
import "@fontsource-variable/manrope";
import { img } from "../../work/data/photos";
import { In, BackPill, ease } from "./kit";
import { glass, Float } from "./fx";
import { motion, AnimatePresence } from "framer-motion";

const C = { grey: "#E4E5E7", card: "#F4F5F6", ink: "#17191C", mute: "#71757C", lime: "#C9F25C" };
const VISITS = [["Same-day sick visit", "Colds, UTIs, rashes, ear pain", "$35 copay with most plans"], ["Annual physical", "Bloodwork, screenings, vaccines", "Usually $0 with insurance"], ["Kids & sports physicals", "Ages 0–18, forms done same day", "$45 self-pay"], ["Telehealth", "Video visit from 7 am to 10 pm", "$49 self-pay"]];

export default function Clinic({ site }) {
  const [wait, setWait] = useState(null);
  const [v, setV] = useState(0);
  useEffect(() => { const f = () => { const d = new Date(new Date().toLocaleString("en-US", { timeZone: "America/New_York" })); const h = d.getHours(); setWait(h < 8 || h >= 20 ? null : 8 + ((h * 7 + d.getMinutes()) % 23)); }; f(); const i = setInterval(f, 60000); return () => clearInterval(i); }, []);
  return (
    <div className="min-h-screen p-3 sm:p-5" style={{ background: "#2A2C30", fontFamily: '"Manrope Variable", system-ui, sans-serif', color: C.ink }}>
      <div className="mx-auto max-w-[1240px] space-y-3">
        <section id="top" className="relative overflow-hidden rounded-[28px]" style={{ background: `linear-gradient(180deg, #D6D8DB, ${C.grey})` }}>
          <header className="relative z-10 flex items-center justify-between px-5 py-4 text-[13px] sm:px-8"><a href="#top" className="font-bold">Northgate Family Clinic</a><nav className="hidden gap-6 md:flex" style={{ color: C.mute }}><a href="#visits">Visits</a><a href="#team">Doctors</a><a href="#find">Find us</a></nav><a href="#visits" className="flex items-center gap-2 rounded-full bg-white/70 py-1.5 pl-4 pr-1.5">Book <span className="grid h-7 w-7 place-items-center rounded-full" style={{ background: C.lime }}>+</span></a></header>
          <div className="relative grid min-h-[520px] items-end lg:grid-cols-2">
            <div className="relative z-10 p-5 pb-10 sm:p-10">
              <span className="rounded-full bg-white/70 px-3 py-1 text-[12px]">Primary care for the whole family</span>
              <In><h1 className="mt-5 text-[11vw] font-semibold leading-[1] tracking-[-0.04em] sm:text-[64px]"><span style={{ color: "#9DA1A8" }}>See a doctor</span><br />today, not in three weeks.</h1></In>
              <a href="#visits" className="mt-7 inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-[14px] font-semibold" style={{ background: C.lime }}>Book a visit +</a>
              <div className="mt-10 flex gap-10"><p><span className="block text-[32px] font-semibold" style={{ color: "#7FA324" }}>22</span><span className="text-[13px]" style={{ color: C.mute }}>years in Clintonville</span></p><p><span className="block text-[32px] font-semibold" style={{ color: "#7FA324" }}>9,400</span><span className="text-[13px]" style={{ color: C.mute }}>patients</span></p></div>
            </div>
            <div className="relative h-[460px] lg:h-full">
              <img src={img("1631217868264-e5b90bb7e133", 1200)} alt="Dr. Sarah Kim, family physician" className="absolute inset-0 h-full w-full object-cover [mask-image:linear-gradient(90deg,transparent,black_25%)]" />
              <Float d={0.6} amp={6} className="absolute right-5 top-10"><div className="rounded-full px-4 py-2.5 text-[13px]" style={glass(false)}>✓ In network with 30+ plans</div></Float>
              <Float d={0.8} amp={8} className="absolute bottom-10 left-[10%]"><div className="rounded-[18px] px-4 py-3" style={glass(false)}><p className="text-[12px]" style={{ color: C.mute }}>Walk-in wait right now</p><p className="text-[26px] font-semibold">{wait === null ? "Closed" : `${wait} min`}</p></div></Float>
            </div>
          </div>
        </section>

        <section id="visits" className="rounded-[28px] bg-white p-5 sm:p-10">
          <div className="text-center"><span className="rounded-full px-3 py-1 text-[12px]" style={{ background: C.card }}>Visits</span><In><h2 className="mt-4 text-[34px] font-semibold tracking-[-0.03em] sm:text-[48px]">What do you need today?</h2></In></div>
          <div className="mt-10 grid gap-3 md:grid-cols-4">{VISITS.map(([t, d], i) => <button key={t} type="button" onClick={() => setV(i)} className="rounded-[22px] p-5 text-left transition" style={v === i ? { background: C.ink, color: "#fff" } : { background: C.card }}><p className="text-[18px] font-semibold">{t}</p><p className="mt-2 text-[14px] opacity-70">{d}</p><span className="mt-6 grid h-9 w-9 place-items-center rounded-full" style={{ background: v === i ? C.lime : "#fff", color: C.ink }}>→</span></button>)}</div>
          <AnimatePresence mode="wait">
            <motion.div key={v} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.35, ease }} className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-[22px] p-6" style={{ background: C.lime }}>
              <p className="text-[17px]"><b>{VISITS[v][0]}</b> · {VISITS[v][2]}</p>
              <div className="flex flex-wrap gap-2">{["9:20", "10:40", "1:15", "3:50"].map((t) => <button key={t} type="button" className="rounded-full bg-white px-4 py-2 text-[14px] font-medium">Today {t}</button>)}</div>
            </motion.div>
          </AnimatePresence>
        </section>

        <section id="team" className="grid gap-3 md:grid-cols-3">{[["Dr. Sarah Kim, MD", "Family medicine · Board certified", "Sees kids and adults. Runs our diabetes clinic."], ["Dr. Marcus Reed, DO", "Family & sports medicine", "Team doctor for Whetstone High School."], ["Erin Walsh, CNP", "Nurse practitioner", "Women's health and same-day visits."]].map(([n, r, d]) => <div key={n} className="rounded-[24px] bg-white p-6"><p className="text-[19px] font-semibold">{n}</p><p className="mt-1 text-[13px]" style={{ color: "#7FA324" }}>{r}</p><p className="mt-4 text-[14px]" style={{ color: C.mute }}>{d}</p></div>)}</section>

        <footer id="find" className="flex flex-wrap items-center justify-between gap-4 rounded-[28px] p-6 text-white sm:p-8" style={{ background: C.ink }}>
          <p className="text-[15px]">3480 N High St, Columbus OH 43214 · Mon–Fri 7–8 · Sat 8–2 · (614) 262-4410<br /><span className="text-[13px] opacity-60">Concept project · Muhammad Bilal</span></p>
          <a href="#visits" className="rounded-full px-6 py-3 text-[14px] font-semibold text-black" style={{ background: C.lime }}>Book a visit</a>
        </footer>
      </div>
      <BackPill slug={site.slug} dark />
    </div>
  );
}
