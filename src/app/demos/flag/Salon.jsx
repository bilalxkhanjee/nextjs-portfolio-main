"use client";
import { useState } from "react";
import "@fontsource-variable/archivo";
import { img } from "../../work/data/photos";
import { In, BackPill, ease } from "./kit";
import { glass } from "./fx";
import { motion, AnimatePresence } from "framer-motion";

const C = { red: "#E2380F", orange: "#FF7A1A", ink: "#140A05", white: "#FFFFFF", mute: "#7A6E68" };
const bold = { fontFamily: '"Archivo Variable", system-ui, sans-serif', fontWeight: 800, textTransform: "uppercase", letterSpacing: "-0.03em" };
const duo = { filter: "grayscale(1) contrast(1.15)", mixBlendMode: "multiply" };

const STYLISTS = [
  { n: "Ama Owusu", r: "Colour director", s: "Lived-in blonde, copper, grey blending", p: "Cut & colour from £185", img: "1634449571010-02389ed0f9b0", next: "Thu 10:30" },
  { n: "Leo Marsh", r: "Senior stylist", s: "Short cuts, curtain fringes, textured crops", p: "Cut from £78", img: "1580618672591-eb180b1a973f", next: "Today 4:15" },
  { n: "Yuki Sato", r: "Curl specialist", s: "Curly & coily hair, dry cutting, DevaCut", p: "Curl cut from £95", img: "1761839256791-6a93f89fb8b0", next: "Sat 9:00" },
];

export default function Salon({ site }) {
  const [s, setS] = useState(0);
  const S = STYLISTS[s];
  return (
    <div className="min-h-screen p-3 sm:p-6" style={{ background: "#D9BFA6", fontFamily: '"Archivo Variable", system-ui, sans-serif', color: C.ink }}>
      <div className="mx-auto max-w-[1240px] overflow-hidden rounded-[22px] bg-white">
        <section id="top" className="relative overflow-hidden text-white" style={{ background: `linear-gradient(135deg, ${C.orange}, ${C.red})` }}>
          <img src={img("1634449571010-02389ed0f9b0", 1800)} alt="Colour work at The Velvet Room" className="absolute inset-0 h-full w-full object-cover" style={duo} />
          <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, transparent 50%, rgba(20,10,5,.6))" }} />
          <header className="relative z-10 flex items-center justify-between px-5 py-4 text-[11px] sm:px-8"><a href="#top" className="text-[16px] font-bold">▙ Velvet Room</a><nav className="hidden gap-2 md:flex">{["Stylists", "Prices", "Visit"].map((x, i) => <a key={x} href={["#stylists", "#prices", "#visit"][i]} className={`rounded-full px-3 py-1 font-semibold uppercase ${i ? "bg-white/20" : "bg-white text-black"}`}>{x}</a>)}</nav><a href="#stylists" className="rounded-full bg-white px-4 py-1.5 font-semibold uppercase text-black">Book</a></header>
          <div className="relative z-10 px-5 pb-8 pt-10 sm:px-8">
            <In><h1 className="text-[13vw] leading-[0.88] sm:text-[88px] lg:text-[108px]" style={bold}>Colour that<br />grows out well</h1></In>
            <div className="mt-10 flex flex-wrap items-end justify-between gap-4">
              <div className="flex gap-3"><div className="w-[150px] rounded-[16px] bg-white p-4 text-black"><p className="text-[34px] font-bold leading-none" style={{ color: C.red }}>93%</p><p className="mt-2 text-[11px] opacity-70">of clients rebook before they leave</p></div><div className="w-[150px] rounded-[16px] p-4" style={glass(true)}><p className="text-[34px] font-bold leading-none">14</p><p className="mt-2 text-[11px] opacity-85">stylists, Shoreditch & Soho</p></div></div>
              <p className="text-[12vw] leading-[0.85] sm:text-[80px]" style={bold}>of London</p>
            </div>
          </div>
        </section>

        <section className="px-5 py-16 text-center sm:px-8">
          <In><h2 className="text-[34px] leading-[1] sm:text-[52px]" style={bold}>Real hair <span className="inline-block h-[0.7em] w-[1.6em] translate-y-[0.06em] overflow-hidden rounded-full"><img src={img("1580618672591-eb180b1a973f", 300)} alt="" className="h-full w-full object-cover" /></span> with<br /><span style={{ color: C.red }}>honest consultations</span></h2></In>
          <p className="mx-auto mt-4 max-w-md text-[14px]" style={{ color: C.mute }}>15 minutes before every first appointment. If what you want won&rsquo;t suit your hair, we say so.</p>
        </section>

        {/* stylists — signature */}
        <section id="stylists" className="mx-3 rounded-[22px] p-5 text-white sm:mx-6 sm:p-8" style={{ background: `radial-gradient(ellipse at 80% 20%, #6B1C08, ${C.ink} 70%)` }}>
          <h2 className="text-[30px] leading-none sm:text-[46px]" style={bold}>Choose your <span style={{ color: C.orange }}>stylist</span></h2>
          <div className="mt-8 grid gap-4 md:grid-cols-[1fr_1.1fr]">
            <div className="grid grid-cols-3 gap-3">{STYLISTS.map((x, i) => <button key={x.n} type="button" onClick={() => setS(i)} className="relative overflow-hidden rounded-[16px] text-left" style={{ background: `linear-gradient(135deg, ${C.orange}, ${C.red})`, outline: s === i ? "3px solid #fff" : "none" }}><img src={img(x.img, 500)} alt={x.n} className="aspect-[3/4] w-full object-cover" style={duo} /><span className="absolute inset-x-2 bottom-2 text-[11px] font-bold uppercase">{x.n.split(" ")[0]}</span></button>)}</div>
            <AnimatePresence mode="wait">
              <motion.div key={s} initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.35, ease }} className="flex flex-col justify-between rounded-[16px] bg-white p-6 text-black">
                <div><p className="text-[28px] leading-none" style={bold}>{S.n}</p><p className="mt-1 text-[12px] font-semibold uppercase" style={{ color: C.red }}>{S.r}</p><p className="mt-4 text-[15px]">{S.s}</p><p className="mt-2 text-[14px]" style={{ color: C.mute }}>{S.p}</p></div>
                <div className="mt-6 flex items-center justify-between gap-3"><span className="text-[13px]">Next free: <b>{S.next}</b></span><button type="button" className="rounded-full px-5 py-2.5 text-[12px] font-bold uppercase text-white" style={{ background: C.red }}>Book {S.n.split(" ")[0]}</button></div>
              </motion.div>
            </AnimatePresence>
          </div>
        </section>

        <section id="prices" className="grid gap-3 px-5 py-16 sm:px-8 md:grid-cols-4">{[["01", "Cut & finish", "£68–£95"], ["02", "Balayage", "from £220"], ["03", "Gloss & tone", "£55"], ["04", "Curl cut", "from £95"]].map(([n, t, p], i) => <div key={n} className="rounded-[16px] p-5" style={i === 1 ? { background: `linear-gradient(135deg, ${C.orange}, ${C.red})`, color: "#fff" } : { background: "#F5F1EE" }}><p className="text-[28px] font-light">{n}</p><p className="mt-8 text-[14px] font-bold uppercase">{t}</p><p className="text-[13px] opacity-75">{p}</p></div>)}</section>

        <footer id="visit" className="px-5 pb-8 text-white sm:px-8" style={{ background: `linear-gradient(180deg, #fff 0 0)` }}>
          <div className="rounded-[20px] p-6 sm:p-10" style={{ background: `radial-gradient(ellipse at 20% 80%, ${C.red}, ${C.ink} 70%)` }}>
            <p className="text-[34px] leading-[0.95] sm:text-[56px]" style={bold}>Book the <span style={{ color: C.orange }}>chair</span> together</p>
            <p className="mt-6 text-[13px] opacity-80">41 Redchurch St, London E2 7DJ · 12 Greek St, London W1D 4DL · 020 7739 4410<br />Concept project · Muhammad Bilal</p>
          </div>
        </footer>
      </div>
      <BackPill slug={site.slug} />
    </div>
  );
}
