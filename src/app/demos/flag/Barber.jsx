"use client";
import { useEffect, useState } from "react";
import "@fontsource/bebas-neue/400.css";
import "@fontsource-variable/archivo";
import { img } from "../../work/data/photos";
import { In, BackPill, ease } from "./kit";
import { motion, AnimatePresence } from "framer-motion";

const C = { black: "#111010", cream: "#F2ECE0", red: "#C8322B", blue: "#1F3A68", mute: "rgba(242,236,224,.6)", line: "rgba(242,236,224,.15)" };
const bebas = { fontFamily: '"Bebas Neue", Impact, sans-serif', letterSpacing: "0.01em" };

const CHAIRS = [
  { n: "Dom", since: "Cutting since 2009", wait: 0, good: "Skin fades, beards", p: "1503951914875-452162b0f3f1" },
  { n: "Kofi", since: "Cutting since 2015", wait: 25, good: "Afro & textured hair, designs", p: "1585747860715-2ba37e788b70" },
  { n: "Sam", since: "Cutting since 2019", wait: 40, good: "Scissor cuts, longer styles", p: "1781455793310-8427c96454c7" },
];
const PRICES = [["Skin fade", "£22"], ["Scissor cut", "£24"], ["Clipper all over", "£14"], ["Beard trim & line-up", "£12"], ["Hot towel shave", "£25"], ["Kids (under 12)", "£14"], ["OAP, Tue–Thu", "£12"]];

export default function Barber({ site }) {
  const [chair, setChair] = useState(null);
  const [queued, setQueued] = useState(false);
  const [open, setOpen] = useState(null);
  useEffect(() => {
    const d = new Date(new Date().toLocaleString("en-GB", { timeZone: "Europe/London" }));
    const h = d.getHours() + d.getMinutes() / 60, w = d.getDay();
    setOpen(w !== 0 && h >= 9 && h < (w === 4 || w === 5 ? 20 : 18));
  }, []);
  return (
    <div className="min-h-screen" style={{ background: C.black, color: C.cream, fontFamily: '"Archivo Variable", system-ui, sans-serif' }}>
      <div className="h-3 w-full" style={{ background: `repeating-linear-gradient(-45deg, ${C.red} 0 14px, ${C.cream} 14px 28px, ${C.blue} 28px 42px, ${C.cream} 42px 56px)` }} />
      <header className="mx-auto flex max-w-[1240px] items-center justify-between px-5 py-5 sm:px-8">
        <a href="#top" className="text-[34px] leading-none" style={bebas}>Kings Cut<span className="ml-2 text-[14px]" style={{ color: C.red }}>EST. 2011</span></a>
        <nav className="hidden gap-7 text-[14px] md:flex"><a href="#queue">Queue</a><a href="#prices">Prices</a><a href="#shop">Shop</a></nav>
        <span className="flex items-center gap-2 text-[13px]"><span className={`h-2 w-2 rounded-full ${open ? "bg-green-400" : "bg-neutral-500"}`} />{open === null ? "" : open ? "Open now" : "Closed — back at 9"}</span>
      </header>

      <section id="top" className="mx-auto max-w-[1240px] px-5 pb-16 sm:px-8">
        <div className="relative overflow-hidden rounded-[4px]">
          <motion.img initial={{ scale: 1.15 }} animate={{ scale: 1 }} transition={{ duration: 1.6, ease }} src={img("1585747860715-2ba37e788b70", 1800)} alt="Inside Kings Cut on Oldham Street" className="h-[70vh] min-h-[460px] w-full object-cover" style={{ filter: "contrast(1.1) saturate(.85)" }} />
          <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, transparent 30%, rgba(17,16,16,.92))" }} />
          <div className="absolute inset-x-0 bottom-0 p-5 sm:p-10">
            <h1 className="text-[22vw] leading-[0.82] sm:text-[150px] lg:text-[190px]" style={bebas}>Walk in.<br /><span style={{ color: C.red }}>Sit down.</span></h1>
            <p className="mt-4 max-w-md text-[16px]" style={{ color: C.mute }}>Three chairs on Oldham Street, Northern Quarter. No appointments, no fuss — join the queue from your phone and turn up when it&rsquo;s your go.</p>
          </div>
        </div>
      </section>

      {/* queue — signature */}
      <section id="queue" className="mx-auto max-w-[1240px] px-5 py-16 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4"><In><h2 className="text-[72px] leading-none sm:text-[110px]" style={bebas}>Who&rsquo;s free</h2></In><p className="text-[14px]" style={{ color: C.mute }}>Wait times update every few minutes</p></div>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {CHAIRS.map((c, i) => (
            <button key={c.n} type="button" onClick={() => { setChair(i); setQueued(false); }} className="group overflow-hidden rounded-[4px] border-2 text-left transition" style={{ borderColor: chair === i ? C.red : C.line }}>
              <div className="relative aspect-[4/3] overflow-hidden"><img src={img(c.p, 900)} alt={c.n} className="h-full w-full object-cover grayscale transition duration-700 group-hover:grayscale-0" /><span className="absolute right-3 top-3 px-3 py-1 text-[22px]" style={{ ...bebas, background: c.wait ? C.cream : C.red, color: c.wait ? C.black : C.cream }}>{c.wait ? `~${c.wait} min` : "Free now"}</span></div>
              <div className="p-5"><p className="text-[44px] leading-none" style={bebas}>{c.n}</p><p className="mt-1 text-[13px]" style={{ color: C.mute }}>{c.since} · {c.good}</p></div>
            </button>
          ))}
        </div>
        <AnimatePresence>{chair !== null && (
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-[4px] p-6" style={{ background: C.cream, color: C.black }}>
            {!queued ? (<>
              <p className="text-[18px]">Join {CHAIRS[chair].n}&rsquo;s queue. {CHAIRS[chair].wait ? `You'd be about ${CHAIRS[chair].wait} minutes.` : "He can do you now."} We&rsquo;ll text you when you&rsquo;re next.</p>
              <form onSubmit={(e) => { e.preventDefault(); setQueued(true); }} className="flex gap-2"><input required placeholder="Mobile number" className="rounded-[2px] border-2 border-black bg-transparent px-4 py-3 outline-none" /><button className="px-6 py-3 text-[22px] text-white" style={{ ...bebas, background: C.red }}>Join</button></form>
            </>) : (
              <p className="text-[28px]" style={bebas}>You&rsquo;re in. Number {CHAIRS[chair].wait ? 3 : 1} in {CHAIRS[chair].n}&rsquo;s queue — text coming your way.</p>
            )}
          </motion.div>
        )}</AnimatePresence>
      </section>

      {/* prices board */}
      <section id="prices" className="py-20" style={{ background: C.cream, color: C.black }}>
        <div className="mx-auto grid max-w-[1240px] gap-12 px-5 sm:px-8 lg:grid-cols-2">
          <div>
            <h2 className="text-[72px] leading-none sm:text-[110px]" style={bebas}>The board</h2>
            <p className="mt-4 max-w-sm text-[15px] opacity-70">Cash or card. Same prices since 2023, and they&rsquo;re staying that way until at least spring.</p>
          </div>
          <ul>{PRICES.map(([t, p], i) => (
            <motion.li key={t} initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }} className="flex items-baseline gap-3 border-b py-3" style={{ borderColor: "rgba(17,16,16,.15)" }}>
              <span className="text-[36px] leading-none" style={bebas}>{t}</span><span className="flex-1 border-b-2 border-dotted" style={{ borderColor: "rgba(17,16,16,.3)" }} /><span className="text-[36px] leading-none" style={{ ...bebas, color: C.red }}>{p}</span>
            </motion.li>
          ))}</ul>
        </div>
      </section>

      <section id="shop" className="mx-auto grid max-w-[1240px] gap-10 px-5 py-20 sm:px-8 md:grid-cols-3">
        {[["Hours", "Mon–Wed 9–6\nThu–Fri 9–8\nSat 8–5 · Sun closed"], ["Find us", "54 Oldham Street\nManchester M4 1LE\nTwo minutes from Piccadilly"], ["The small print", "Kids welcome with an adult.\nDogs welcome, full stop.\nWe'll tell you if you need a cut or just a tidy."]].map(([t, d]) => <div key={t}><p className="text-[40px] leading-none" style={{ ...bebas, color: C.red }}>{t}</p><p className="mt-3 whitespace-pre-line text-[16px] leading-relaxed">{d}</p></div>)}
      </section>
      <section className="mx-auto max-w-[1240px] px-5 pb-16 sm:px-8">
        {[["Been going to Dom for eight years. He's moved shops twice and I've followed him both times.", "Liam, Ancoats"], ["First barber in Manchester who knew what to do with my hair. Kofi's a legend.", "Jerome, Moss Side"]].map(([q, n]) => <In key={n}><blockquote className="border-t py-8 text-[30px] leading-tight sm:text-[40px]" style={{ ...bebas, borderColor: C.line }}>&ldquo;{q}&rdquo;<span className="mt-2 block text-[14px] tracking-normal" style={{ fontFamily: "Archivo Variable", color: C.mute }}>{n} · Google review</span></blockquote></In>)}
      </section>
      <footer className="border-t px-5 py-6 text-[12px] sm:px-8" style={{ borderColor: C.line, color: C.mute }}>
        <div className="mx-auto flex max-w-[1240px] flex-wrap justify-between gap-3"><span>Kings Cut Barbers Ltd · 0161 834 2290 · @kingscutmcr</span><span>Concept project · Muhammad Bilal</span></div>
      </footer>
      <BackPill slug={site.slug} dark />
    </div>
  );
}
