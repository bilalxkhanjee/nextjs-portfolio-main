"use client";
import { useEffect, useState } from "react";
import "@fontsource/barlow-condensed/600.css";
import "@fontsource/barlow-condensed/700.css";
import "@fontsource/barlow/400.css";
import "@fontsource/barlow/500.css";
import { img } from "../../work/data/photos";
import { In, BackPill, ease } from "./kit";
import { motion, AnimatePresence } from "framer-motion";

const C = { white: "#FFFFFF", fog: "#F1F3F6", navy: "#13294B", ink: "#0F1B2D", mute: "#5D6B80", orange: "#F26B21", line: "rgba(19,41,75,.14)" };
const cond = { fontFamily: '"Barlow Condensed", Impact, sans-serif', textTransform: "uppercase" };

const JOBS = [
  { t: "Leaking tap or faucet", p: [125, 210], inc: "Washer or cartridge replaced, 1-year warranty on parts", mins: 45 },
  { t: "Blocked drain or toilet", p: [149, 295], inc: "Snake or hydro-jet, camera check if it comes back", mins: 60 },
  { t: "No hot water", p: [180, 420], inc: "Diagnose & repair. New 50-gal heater installed from $1,650", mins: 90 },
  { t: "Burst or leaking pipe", p: [220, 680], inc: "Shut-off, repair, pressure test. Drywall patch quoted separately", mins: 120 },
  { t: "Running toilet", p: [95, 160], inc: "Flapper, fill valve or both. Saves ~200 gallons a day", mins: 30 },
];

export default function Plumber({ site }) {
  const [job, setJob] = useState(0);
  const [after, setAfter] = useState(false);
  const [slot, setSlot] = useState(null);
  const [slots, setSlots] = useState([]);
  useEffect(() => {
    const now = new Date(new Date().toLocaleString("en-US", { timeZone: "America/Chicago" }));
    const out = []; for (let h = Math.max(8, now.getHours() + 2); h <= 18 && out.length < 4; h += 2) out.push(`${h > 12 ? h - 12 : h}:${h % 4 ? "30" : "00"} ${h >= 12 ? "pm" : "am"}`);
    const tmr = ["8:00 am tomorrow", "10:30 am tomorrow", "1:00 pm tomorrow"];
    setSlots([...out, ...tmr].slice(0, 4));
  }, []);
  const j = JOBS[job];
  const mult = after ? 1.5 : 1;
  return (
    <div className="min-h-screen" style={{ background: C.white, color: C.ink, fontFamily: '"Barlow", system-ui, sans-serif' }}>
      <div className="text-[14px]" style={{ background: C.orange, color: C.white }}>
        <div className="mx-auto flex max-w-[1240px] flex-wrap items-center justify-between gap-2 px-5 py-2 sm:px-8"><span className="font-medium">24/7 emergencies — a real person answers, not a call centre.</span><a href="tel:+12145508820" className="font-semibold underline">(214) 550-8820</a></div>
      </div>
      <header className="border-b" style={{ borderColor: C.line }}>
        <div className="mx-auto flex h-[72px] max-w-[1240px] items-center justify-between px-5 sm:px-8">
          <a href="#top" className="flex items-center gap-3" aria-label="FlowFix Plumbing">
            <svg width="40" height="40" viewBox="0 0 40 40" aria-hidden="true"><rect width="40" height="40" rx="8" fill={C.navy} /><path d="M10 14h12a6 6 0 0 1 6 6v8" fill="none" stroke={C.white} strokeWidth="4" strokeLinecap="round" /><path d="M28 31c-2 0-3-1.5-3-3s3-5 3-5 3 3.5 3 5-1 3-3 3Z" fill={C.orange} /></svg>
            <span className="text-[28px] leading-none" style={{ ...cond, fontWeight: 700, color: C.navy }}>FlowFix<span className="block text-[12px] tracking-[0.2em]" style={{ color: C.mute, fontWeight: 600 }}>Plumbing · Dallas</span></span>
          </a>
          <nav className="hidden gap-7 text-[15px] font-medium md:flex"><a href="#prices">Prices</a><a href="#before">Before you call</a><a href="#area">Service area</a><a href="#team">Team</a></nav>
          <a href="#prices" className="rounded-[6px] px-5 py-3 text-[18px]" style={{ ...cond, fontWeight: 700, background: C.navy, color: C.white }}>Get a price</a>
        </div>
      </header>

      {/* hero */}
      <section id="top" className="relative overflow-hidden" style={{ background: C.navy, color: C.white }}>
        <img src={img("1676210134188-4c05dd172f89", 1800)} alt="FlowFix plumber at work under a sink" className="absolute inset-y-0 right-0 hidden h-full w-[48%] object-cover lg:block" />
        <div className="absolute inset-y-0 right-[48%] hidden w-32 lg:block" style={{ background: `linear-gradient(90deg, ${C.navy}, transparent)` }} />
        <div className="relative mx-auto max-w-[1240px] px-5 py-16 sm:px-8 lg:py-24">
          <div className="max-w-[620px]">
            <In><p className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-[14px]"><span className="h-2 w-2 animate-pulse rounded-full bg-green-400" />3 trucks out now · next free slot today</p></In>
            <In d={0.06}><h1 className="mt-6 text-[17vw] leading-[0.85] sm:text-[100px] lg:text-[112px]" style={{ ...cond, fontWeight: 700 }}>The price before <span style={{ color: C.orange }}>the wrench.</span></h1></In>
            <In d={0.12}><p className="mt-6 text-[19px] leading-relaxed opacity-85">Flat-rate plumbing for Dallas, Richardson and Garland. You approve the price on your phone before we start. No call-out fee 8 am – 5 pm, Monday to Saturday.</p></In>
            <In d={0.18} className="mt-8 flex flex-wrap gap-6 text-[14px] opacity-80"><span>Texas Master Plumber M-41872</span><span>Insured to $2M</span><span>4.9 on Google, 1,180 reviews</span></In>
          </div>
        </div>
      </section>

      {/* price checker — signature */}
      <section id="prices" className="py-20" style={{ background: C.fog }}>
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
          <In><h2 className="text-[56px] leading-[0.9] sm:text-[72px]" style={{ ...cond, fontWeight: 700, color: C.navy }}>What&rsquo;s the problem?</h2></In>
          <div className="mt-10 grid gap-6 lg:grid-cols-[1fr_1.1fr]">
            <div className="grid gap-2">
              {JOBS.map((x, i) => (
                <button key={x.t} type="button" onClick={() => { setJob(i); setSlot(null); }} className="flex items-center justify-between rounded-[10px] border-2 px-5 py-4 text-left text-[18px] font-medium transition" style={job === i ? { borderColor: C.navy, background: C.white } : { borderColor: "transparent", background: C.white }}>
                  {x.t}<span className="text-[14px]" style={{ color: C.mute }}>${x.p[0]}+</span>
                </button>
              ))}
              <label className="mt-3 flex cursor-pointer items-center gap-3 text-[15px]">
                <span className="relative h-7 w-12 rounded-full transition" style={{ background: after ? C.orange : "#CBD2DC" }}><motion.span className="absolute top-1 h-5 w-5 rounded-full bg-white" animate={{ left: after ? 26 : 4 }} /></span>
                <input type="checkbox" checked={after} onChange={(e) => setAfter(e.target.checked)} className="sr-only" />It&rsquo;s after 5 pm, a Sunday or a holiday
              </label>
            </div>
            <div className="rounded-[14px] p-7 sm:p-9" style={{ background: C.white, boxShadow: "0 20px 50px -30px rgba(19,41,75,.35)" }}>
              <AnimatePresence mode="wait">
                <motion.div key={job + String(after)} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.3, ease }}>
                  <p className="text-[14px]" style={{ color: C.mute }}>{j.t} · usually {j.mins} min</p>
                  <p className="mt-2 text-[72px] leading-none" style={{ ...cond, fontWeight: 700, color: C.navy }}>${Math.round(j.p[0] * mult)}–${Math.round(j.p[1] * mult)}</p>
                  <p className="mt-3 text-[16px]">{j.inc}.</p>
                  {after && <p className="mt-2 text-[14px]" style={{ color: C.orange }}>After-hours rate: time and a half. Still no call-out fee.</p>}
                </motion.div>
              </AnimatePresence>
              <p className="mt-8 text-[14px] font-medium">Next open slots</p>
              <div className="mt-3 flex flex-wrap gap-2">{slots.map((s) => <button key={s} type="button" onClick={() => setSlot(s)} className="rounded-[8px] border-2 px-4 py-2.5 text-[15px] font-medium" style={slot === s ? { background: C.navy, borderColor: C.navy, color: C.white } : { borderColor: C.line }}>{s}</button>)}</div>
              <AnimatePresence>{slot && (
                <motion.form initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} onSubmit={(e) => e.preventDefault()} className="overflow-hidden">
                  <div className="mt-6 grid gap-3 sm:grid-cols-2">{["Name", "Mobile", "Street address", "ZIP"].map((l) => <input key={l} placeholder={l} className="rounded-[8px] border-2 px-4 py-3 text-[15px] outline-none focus:border-[#13294B]" style={{ borderColor: C.line }} />)}</div>
                  <button className="mt-4 w-full rounded-[8px] py-4 text-[20px]" style={{ ...cond, fontWeight: 700, background: C.orange, color: C.white }}>Book {slot}</button>
                  <p className="mt-2 text-center text-[13px]" style={{ color: C.mute }}>You&rsquo;ll get a text with the plumber&rsquo;s name and photo.</p>
                </motion.form>
              )}</AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* before you call */}
      <section id="before" className="mx-auto max-w-[1240px] px-5 py-20 sm:px-8">
        <In><h2 className="text-[48px] leading-[0.9] sm:text-[64px]" style={{ ...cond, fontWeight: 700, color: C.navy }}>Check these before you call us</h2></In>
        <p className="mt-3 max-w-xl text-[17px]" style={{ color: C.mute }}>Free advice. About one call in ten, it&rsquo;s one of these and you don&rsquo;t need us.</p>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {[["No hot water?", "Gas heater: look through the window at the bottom. No blue flame means the pilot is out — the relight steps are on the label."], ["Toilet won't stop running?", "Lift the tank lid. If the chain is caught under the flapper, unhook it. Fixed."], ["Garbage disposal hums but won't spin?", "Turn it off. Use the hex key underneath to turn it back and forth, then press the red reset button."]].map(([t, d], i) => (
            <In key={t} d={i * 0.06}><div className="h-full rounded-[12px] border-2 p-6" style={{ borderColor: C.line }}><p className="text-[28px] leading-none" style={{ ...cond, fontWeight: 700 }}>{t}</p><p className="mt-3 text-[16px] leading-relaxed" style={{ color: C.mute }}>{d}</p></div></In>
          ))}
        </div>
      </section>

      {/* area + team */}
      <section id="area" className="py-20" style={{ background: C.navy, color: C.white }}>
        <div className="mx-auto grid max-w-[1240px] gap-12 px-5 sm:px-8 lg:grid-cols-2">
          <div>
            <h2 className="text-[48px] leading-[0.9] sm:text-[64px]" style={{ ...cond, fontWeight: 700 }}>Where we go</h2>
            <p className="mt-4 text-[17px] opacity-80">If your ZIP is here, we can usually be there within 2 hours.</p>
            <div className="mt-8 flex flex-wrap gap-2">{["75201", "75204", "75205", "75206", "75214", "75218", "75219", "75225", "75230", "75080", "75081", "75040", "75041", "75043"].map((z) => <span key={z} className="rounded-[6px] bg-white/10 px-3 py-1.5 text-[15px] font-medium">{z}</span>)}</div>
          </div>
          <div id="team" className="grid grid-cols-2 gap-4">
            {[["Ray Delgado", "Master plumber, owner", "1749532125405-70950966b0e5"], ["Tasha Brooks", "Journeyman, water heaters", "1785682118449-21da8825754d"]].map(([n, r, p]) => (
              <div key={n}><div className="aspect-[4/5] overflow-hidden rounded-[10px]"><img src={img(p, 700)} alt={n} className="h-full w-full object-cover" /></div><p className="mt-3 text-[24px] leading-none" style={{ ...cond, fontWeight: 700 }}>{n}</p><p className="text-[14px] opacity-70">{r}</p></div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-[1240px] gap-6 px-5 py-20 sm:px-8 md:grid-cols-3">
        {[["Showed up at 7:40 for an 8:00 slot, fixed the water heater in an hour, charged exactly the price on the text.", "Brenda T., Lakewood · Nextdoor"], ["Ray told me I didn't need a new heater, just a $40 part. Who does that?", "Chris O., Richardson · Google"], ["Burst pipe at 2 am on a Sunday. Tasha was here by 3.", "Amir K., East Dallas · Google"]].map(([q, n]) => (
          <In key={n}><figure className="h-full rounded-[12px] p-6" style={{ background: C.fog }}><p className="text-[18px] tracking-wider" style={{ color: C.orange }}>★★★★★</p><blockquote className="mt-3 text-[18px] leading-relaxed">&ldquo;{q}&rdquo;</blockquote><figcaption className="mt-4 text-[14px]" style={{ color: C.mute }}>{n}</figcaption></figure></In>
        ))}
      </section>

      <footer style={{ background: C.ink, color: C.white }}>
        <div className="mx-auto flex max-w-[1240px] flex-wrap justify-between gap-6 px-5 py-10 text-[14px] opacity-80 sm:px-8">
          <span>FlowFix Plumbing LLC · 2900 Commerce St, Dallas TX 75226 · TSBPE M-41872</span><span>Concept project · Muhammad Bilal</span>
        </div>
      </footer>
      <BackPill slug={site.slug} />
    </div>
  );
}
