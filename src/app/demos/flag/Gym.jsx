"use client";
import { useEffect, useState } from "react";
import "@fontsource/anton/400.css";
import "@fontsource/jetbrains-mono/400.css";
import "@fontsource/jetbrains-mono/500.css";
import { img } from "../../work/data/photos";
import { In, BackPill, ease } from "./kit";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";

const C = { con: "#D8D4CB", ink: "#0B0B0A", red: "#E1261C", line: "rgba(11,11,10,.18)" };
const display = { fontFamily: '"Anton", Impact, sans-serif', letterSpacing: "-0.01em" };
const mono = { fontFamily: '"JetBrains Mono", ui-monospace, monospace' };

const KIT = [
  ["Competition platforms", "12", "Eleiko, 8 ft"], ["Power racks", "10", "Rogue Monster Lite"], ["Calibrated plates", "3,200 kg", "kg, not lbs"], ["Barbells", "38", "20 / 15 kg, deadlift, safety squat, axle"],
  ["Monolift", "2", "for heavy singles"], ["Strongman", "—", "yoke, logs 60–150 kg, stones to 160 kg"], ["Sled track", "40 m", "turf, outdoor, shaded"], ["Chalk", "∞", "yes, you can use chalk"],
];
const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const CLASSES = {
  Strength: ["06:00", "12:15", "18:30"], Barbell101: ["19:30"], Conditioning: ["07:00", "17:30"], Strongman: ["10:00"],
};
const COACH = { Strength: "Dee Marsh", Barbell101: "Luis Ortega", Conditioning: "Kat Nguyen", Strongman: "Big Tom" };
const label = { Strength: "Strength block", Barbell101: "Barbell 101", Conditioning: "Conditioning", Strongman: "Strongman" };

export default function Gym({ site }) {
  const [filter, setFilter] = useState("All");
  const [now, setNow] = useState(null);
  useEffect(() => {
    const f = () => { const d = new Date(new Date().toLocaleString("en-US", { timeZone: "America/Phoenix" })); setNow({ day: (d.getDay() + 6) % 7, h: d.getHours() + d.getMinutes() / 60, t: d.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", hour12: false }) }); };
    f(); const i = setInterval(f, 60000); return () => clearInterval(i);
  }, []);
  const { scrollYProgress } = useScroll();
  const bar = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  const slots = Object.entries(CLASSES).flatMap(([k, ts]) => ts.map((t) => ({ k, t, h: +t.slice(0, 2) + +t.slice(3) / 60 }))).filter((s) => filter === "All" || s.k === filter).sort((a, b) => a.h - b.h);
  const days = (s, d) => (s.k === "Strongman" ? d === 5 : s.k === "Barbell101" ? d % 2 === 0 && d < 5 : d < 5 || (s.k === "Strength" && s.h < 11));

  return (
    <div className="min-h-screen" style={{ background: C.con, color: C.ink, ...mono }}>
      <motion.div className="fixed left-0 top-0 z-50 h-1" style={{ width: bar, background: C.red }} />
      <header className="sticky top-0 z-40 border-b" style={{ borderColor: C.ink, background: C.con }}>
        <div className="flex h-14 items-stretch justify-between text-[12px] uppercase">
          <a href="#top" className="flex items-center border-r px-5 text-[22px] sm:px-8" style={{ ...display, borderColor: C.ink }}>IRONCLAD</a>
          <nav className="hidden flex-1 items-stretch md:flex">{["Kit", "Timetable", "Membership", "Find us"].map((x) => <a key={x} href={`#${x.toLowerCase().replace(" ", "-")}`} className="flex items-center border-r px-6 hover:bg-black hover:text-[#D8D4CB]" style={{ borderColor: C.ink }}>{x}</a>)}</nav>
          <span className="hidden items-center px-6 lg:flex">PHX {now ? now.t : "--:--"} · open 24/7 for members</span>
          <a href="#membership" className="flex items-center px-5 text-white sm:px-8" style={{ background: C.red }}>Free week</a>
        </div>
      </header>

      {/* hero */}
      <section id="top" className="border-b" style={{ borderColor: C.ink }}>
        <div className="grid lg:grid-cols-[1.3fr_1fr]">
          <div className="flex flex-col justify-between border-b p-5 sm:p-8 lg:border-b-0 lg:border-r" style={{ borderColor: C.ink }}>
            <p className="text-[12px] uppercase">EST. 2019 · 2211 E. Indian School Rd · Phoenix AZ</p>
            <h1 className="my-10 text-[23vw] uppercase leading-[0.82] lg:text-[13.5vw]" style={display}>
              {["Lift", "heavy.", "Go", "home."].map((w, i) => (
                <motion.span key={w} className="block" initial={{ y: "100%", opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.1 + i * 0.08, duration: 0.7, ease }} style={i === 1 ? { color: C.red } : {}}>{w}</motion.span>
              ))}
            </h1>
            <p className="max-w-md text-[14px] leading-relaxed">A barbell gym with no mirrors on the platforms, no music you didn&rsquo;t choose, and coaches who have actually competed. 340 members. Most of them deadlift more than you&rsquo;d expect.</p>
          </div>
          <div className="relative min-h-[420px] overflow-hidden">
            <motion.img initial={{ scale: 1.2, filter: "grayscale(1) contrast(1.2)" }} animate={{ scale: 1 }} transition={{ duration: 1.6, ease }} src={img("1517836357463-d25dfeac3438", 1400)} alt="Member deadlifting on platform 4" className="absolute inset-0 h-full w-full object-cover" style={{ filter: "grayscale(1) contrast(1.15)" }} />
            <span className="absolute left-4 top-4 bg-black px-2 py-1 text-[11px] uppercase text-white">Platform 04 · 6:12 am</span>
            <span className="absolute bottom-4 right-4 px-2 py-1 text-[11px] uppercase text-white" style={{ background: C.red }}>227.5 kg × 3</span>
          </div>
        </div>
        <div className="flex overflow-hidden border-t py-3 text-[13px] uppercase" style={{ borderColor: C.ink, background: C.ink, color: C.con }}>
          <motion.div className="flex shrink-0 gap-10 pr-10" animate={{ x: ["0%", "-50%"] }} transition={{ repeat: Infinity, duration: 30, ease: "linear" }}>
            {Array.from({ length: 2 }).flatMap((_, k) => ["No contracts", "Cancel by text", "Chalk allowed", "Drop-in $25", "Kids under 14 Sat 9am", "Meet Feb 14", "Open 24/7"].map((t) => <span key={k + t} className="whitespace-nowrap">● {t}</span>))}
          </motion.div>
        </div>
      </section>

      {/* kit */}
      <section id="kit" className="border-b px-5 py-20 sm:px-8" style={{ borderColor: C.ink }}>
        <div className="grid gap-10 lg:grid-cols-[1fr_2fr]">
          <In><h2 className="text-[64px] uppercase leading-[0.85] sm:text-[96px]" style={display}>The<br />kit</h2><p className="mt-6 max-w-xs text-[13px]">Everything on the floor, counted on 1 December. If something is broken, tell the front desk and it&rsquo;s fixed in 48 hours.</p></In>
          <table className="w-full text-[14px]">
            <tbody>{KIT.map(([a, b, c2], i) => (
              <motion.tr key={a} initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }} className="group border-t hover:bg-black hover:text-[#D8D4CB]" style={{ borderColor: C.ink }}>
                <td className="py-4 pl-2 pr-4 uppercase">{a}</td><td className="py-4 pr-4 text-right text-[28px]" style={display}>{b}</td><td className="hidden py-4 pr-2 text-right sm:table-cell" style={{ opacity: 0.7 }}>{c2}</td>
              </motion.tr>
            ))}</tbody>
          </table>
        </div>
      </section>

      {/* timetable — signature */}
      <section id="timetable" className="border-b px-5 py-20 sm:px-8" style={{ borderColor: C.ink }}>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <In><h2 className="text-[64px] uppercase leading-[0.85] sm:text-[96px]" style={display}>This week</h2></In>
          <div className="flex flex-wrap border" style={{ borderColor: C.ink }}>{["All", ...Object.keys(CLASSES)].map((k) => <button key={k} type="button" onClick={() => setFilter(k)} className="border-r px-4 py-2.5 text-[12px] uppercase last:border-r-0" style={{ borderColor: C.ink, ...(filter === k ? { background: C.ink, color: C.con } : {}) }}>{label[k] || k}</button>)}</div>
        </div>
        <div className="mt-10 overflow-x-auto">
          <div className="grid min-w-[780px] grid-cols-[70px_repeat(6,1fr)] border-l border-t" style={{ borderColor: C.ink }}>
            <div className="border-b border-r p-2 text-[11px]" style={{ borderColor: C.ink }}>TIME</div>
            {DAYS.map((d, i) => <div key={d} className="border-b border-r p-2 text-[11px] uppercase" style={{ borderColor: C.ink, ...(now && now.day === i ? { background: C.ink, color: C.con } : {}) }}>{d}{now && now.day === i ? " · today" : ""}</div>)}
            <AnimatePresence initial={false}>
              {slots.map((s) => (
                <motion.div key={s.k + s.t} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="contents">
                  <div className="border-b border-r p-2 text-[12px]" style={{ borderColor: C.ink }}>{s.t}</div>
                  {DAYS.map((d, i) => {
                    const on = days(s, i);
                    const live = on && now && now.day === i && now.h >= s.h && now.h < s.h + 1;
                    return (
                      <div key={d} className="relative min-h-[64px] border-b border-r p-2" style={{ borderColor: C.ink }}>
                        {on && <div className="h-full p-2 text-[11px] leading-tight" style={live ? { background: C.red, color: "#fff" } : { background: "rgba(11,11,10,.06)" }}><p className="uppercase">{label[s.k]}</p><p className="mt-1 opacity-70">{COACH[s.k]}{live ? " · on now" : ""}</p></div>}
                      </div>
                    );
                  })}
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
        <p className="mt-4 text-[12px]">Classes are capped at 10. Open gym the rest of the time — your key fob works 24/7.</p>
      </section>

      {/* coaches */}
      <section className="grid border-b md:grid-cols-4" style={{ borderColor: C.ink }}>
        {[["Dee Marsh", "Head coach", "USAPL national 2022, 75 kg class", "1605296867304-46d5465a13f1"], ["Luis Ortega", "Barbell 101", "Teaches the bar to people who are scared of it", "1761839258420-5c3e2f2e2a74"], ["Kat Nguyen", "Conditioning", "Ran Western States twice. Hates burpees", "1517836357463-d25dfeac3438"], ["Big Tom", "Strongman", "Atlas stone, 190 kg. Wednesdays & Saturdays", "1605296867304-46d5465a13f1"]].map(([n, r, b, p], i) => (
          <div key={n} className={`group relative aspect-[3/4] overflow-hidden ${i < 3 ? "md:border-r" : ""} border-b md:border-b-0`} style={{ borderColor: C.ink }}>
            <img src={img(p, 800)} alt={n} className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105" style={{ filter: "grayscale(1) contrast(1.1)" }} />
            <div className="absolute inset-x-0 bottom-0 p-4 text-white" style={{ background: "linear-gradient(transparent, rgba(0,0,0,.85))" }}>
              <p className="text-[34px] uppercase leading-none" style={display}>{n}</p>
              <p className="mt-2 text-[11px] uppercase" style={{ color: C.red }}>{r}</p>
              <p className="mt-1 max-h-0 overflow-hidden text-[12px] opacity-0 transition-all duration-500 group-hover:max-h-12 group-hover:opacity-100">{b}</p>
            </div>
          </div>
        ))}
      </section>

      {/* membership */}
      <section id="membership" className="grid border-b lg:grid-cols-3" style={{ borderColor: C.ink }}>
        {[["Open gym", "$79", "per month", ["24/7 key fob access", "All equipment", "Freeze for $10/mo"]], ["Coached", "$149", "per month", ["Everything in Open gym", "Unlimited classes", "Program written by Dee, updated every 4 weeks"], true], ["Drop in", "$25", "per day", ["Visiting Phoenix?", "Bring ID and your own belt", "Week pass $60"]]].map(([n, p, per, f, hot]) => (
          <div key={n} className="flex flex-col border-b p-6 sm:p-8 lg:border-b-0 lg:border-r lg:last:border-r-0" style={{ borderColor: C.ink, ...(hot ? { background: C.ink, color: C.con } : {}) }}>
            <p className="text-[12px] uppercase">{n}{hot ? " · most members" : ""}</p>
            <p className="mt-8 text-[110px] leading-[0.8]" style={{ ...display, ...(hot ? { color: C.red } : {}) }}>{p}</p>
            <p className="text-[12px] uppercase opacity-70">{per}</p>
            <ul className="mt-8 flex-1 space-y-2 text-[13px]">{f.map((x) => <li key={x}>— {x}</li>)}</ul>
            <a href="#find-us" className="mt-10 border px-5 py-3 text-center text-[12px] uppercase transition hover:bg-[#E1261C] hover:text-white" style={{ borderColor: hot ? C.con : C.ink }}>Start a free week</a>
          </div>
        ))}
      </section>
      <p className="border-b px-5 py-4 text-[12px] uppercase sm:px-8" style={{ borderColor: C.ink }}>No joining fee. No contract. Cancel by texting (602) 774-1180 before your next billing date.</p>

      <section id="find-us" className="grid lg:grid-cols-2">
        <div className="border-b p-5 sm:p-8 lg:border-b-0 lg:border-r" style={{ borderColor: C.ink }}>
          <h2 className="text-[64px] uppercase leading-[0.85] sm:text-[96px]" style={display}>Find us</h2>
          <p className="mt-8 text-[15px] leading-relaxed">2211 E. Indian School Rd<br />Phoenix, AZ 85016<br />Behind the tyre shop. Big red door.</p>
          <p className="mt-6 text-[13px]">Staffed: Mon–Fri 6 am – 8 pm, Sat 8 am – 1 pm<br />Members: 24/7</p>
        </div>
        <form onSubmit={(e) => e.preventDefault()} className="grid content-start gap-0 p-5 sm:p-8">
          <p className="mb-6 text-[12px] uppercase">Free week — we&rsquo;ll text you a door code</p>
          {["Name", "Mobile", "Best lift (optional)"].map((l) => <label key={l} className="border-t py-3 text-[11px] uppercase" style={{ borderColor: C.ink }}>{l}<input className="mt-1 block w-full bg-transparent text-[18px] normal-case outline-none" /></label>)}
          <button className="mt-6 py-4 text-[13px] uppercase text-white" style={{ background: C.red }}>Send me a code</button>
        </form>
      </section>
      <footer className="border-t px-5 py-6 text-[11px] uppercase sm:px-8" style={{ borderColor: C.ink, background: C.ink, color: C.con }}>
        <div className="flex flex-wrap justify-between gap-3"><span>Ironclad Strength LLC © 2026</span><span>Concept project · Designed & built by Muhammad Bilal</span></div>
      </footer>
      <BackPill slug={site.slug} />
    </div>
  );
}
