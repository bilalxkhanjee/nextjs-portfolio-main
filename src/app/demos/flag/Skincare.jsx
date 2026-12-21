"use client";
import { useState } from "react";
import "@fontsource/dm-serif-display/400.css";
import "@fontsource/dm-serif-display/400-italic.css";
import "@fontsource-variable/dm-sans";
import { img } from "../../work/data/photos";
import { In, BackPill, ease } from "./kit";
import { Scene3D } from "../three";
import { glass, Float } from "./fx";
import { motion, AnimatePresence } from "framer-motion";

const C = { ink: "#1D2A33", mute: "#5F6E78", white: "#FFFFFF", aqua: "#9ED8E6", line: "rgba(29,42,51,.12)" };
const serif = { fontFamily: '"DM Serif Display", Georgia, serif' };

const PRODUCTS = {
  cleanser: ["Cloud Cleanse", "Gel-to-milk cleanser", "$24", "1608068811588-3a67006b7489"],
  serum: ["Dew Serum", "5% niacinamide + panthenol", "$38", "1583209814683-c023dd293cc6"],
  retinal: ["Night Shift", "0.1% retinal in squalane", "$46", "1785581778868-79100f7fe56c"],
  cream: ["Barrier Cream", "Ceramides, no fragrance", "$32", "1608068811588-3a67006b7489"],
  spf: ["Daylight SPF 40", "Mineral, no white cast", "$34", "1583209814683-c023dd293cc6"],
  acid: ["Clear Days", "2% salicylic acid toner", "$28", "1785581778868-79100f7fe56c"],
};
const ROUTINE = {
  Dry: { am: ["cleanser", "serum", "cream", "spf"], pm: ["cleanser", "retinal", "cream"] },
  Oily: { am: ["cleanser", "acid", "serum", "spf"], pm: ["cleanser", "serum", "cream"] },
  Sensitive: { am: ["cleanser", "cream", "spf"], pm: ["cleanser", "cream"] },
  Combination: { am: ["cleanser", "serum", "spf"], pm: ["cleanser", "retinal", "cream"] },
};

export default function Skincare({ site }) {
  const [skin, setSkin] = useState("Combination");
  const [time, setTime] = useState("am");
  const steps = ROUTINE[skin][time];
  const total = [...new Set([...ROUTINE[skin].am, ...ROUTINE[skin].pm])].reduce((s, k) => s + +PRODUCTS[k][2].slice(1), 0);
  return (
    <div className="min-h-screen" style={{ background: "#F3F8FA", color: C.ink, fontFamily: '"DM Sans Variable", system-ui, sans-serif' }}>
      <section id="top" className="p-3 sm:p-5">
        <div className="relative overflow-hidden rounded-[32px]" style={{ background: "radial-gradient(ellipse at 70% 30%, #E9F7FB 0%, #BFE6F0 40%, #8FC9DA 100%)" }}>
          <header className="relative z-20 flex items-center justify-between px-5 py-5 sm:px-10">
            <a href="#top" className="text-[26px] italic" style={serif}>dewdrop</a>
            <nav className="hidden rounded-full px-2 py-1.5 text-[14px] md:flex" style={glass(false)}>{["Shop", "Routine", "Ingredients", "Journal"].map((x, i) => <a key={x} href={["#shop", "#routine", "#ingredients", "#shop"][i]} className="rounded-full px-4 py-1.5 hover:bg-white/70">{x}</a>)}</nav>
            <a href="#shop" className="rounded-full px-5 py-2.5 text-[14px]" style={glass(false)}>Bag (0)</a>
          </header>
          <Scene3D kind="blob" colors={["#7FD3E8", "#FFFFFF"]} intensity={0.55} className="pointer-events-none absolute right-[-12%] top-[8%] h-[80%] w-[80%] sm:right-[2%] sm:w-[50%]" />
          <div className="relative z-10 grid min-h-[78svh] items-end gap-8 px-5 pb-10 sm:px-10 lg:grid-cols-[1.2fr_1fr]">
            <div className="pb-4">
              <In><p className="text-[14px] font-medium" style={{ color: C.mute }}>Clinically tested · fragrance-free · made in Los Angeles</p></In>
              <In d={0.06}><h1 className="mt-4 text-[17vw] leading-[0.88] tracking-[-0.02em] sm:text-[110px] lg:text-[136px]" style={serif}>Skin that <em>drinks</em> it in.</h1></In>
              <In d={0.14} className="mt-8 flex flex-wrap items-center gap-4"><a href="#routine" className="rounded-full px-7 py-4 text-[15px] font-medium text-white" style={{ background: C.ink }}>Build my routine</a><span className="flex items-center gap-2 rounded-full px-4 py-2 text-[13px]" style={glass(false)}>★ 4.8 · 12,400 reviews</span></In>
            </div>
            <div className="hidden gap-3 self-end lg:grid lg:grid-cols-2">
              <Float d={0.5} amp={8}><div className="rounded-[24px] p-5" style={glass(false)}><p className="text-[44px] leading-none" style={serif}>+62%</p><p className="mt-2 text-[13px]" style={{ color: C.mute }}>skin hydration after 4 weeks, 38-person study</p></div></Float>
              <Float d={0.7} amp={12}><div className="flex items-center gap-3 rounded-[24px] p-3" style={glass(false)}><img src={img("1583209814683-c023dd293cc6", 300)} alt="Dew Serum" className="h-20 w-16 rounded-[14px] object-cover" /><div><p className="text-[15px] font-medium">Dew Serum</p><p className="text-[13px]" style={{ color: C.mute }}>$38 · 30 ml</p></div></div></Float>
            </div>
          </div>
        </div>
      </section>

      {/* routine — signature */}
      <section id="routine" className="mx-auto max-w-[1240px] px-5 py-24 sm:px-8">
        <In><h2 className="text-[48px] leading-none sm:text-[68px]" style={serif}>Your routine, in the right order</h2></In>
        <div className="mt-10 flex flex-wrap items-center gap-6">
          <div className="flex flex-wrap gap-2">{Object.keys(ROUTINE).map((k) => <button key={k} type="button" onClick={() => setSkin(k)} className="rounded-full border px-5 py-2.5 text-[14px]" style={skin === k ? { background: C.ink, color: C.white, borderColor: C.ink } : { borderColor: C.line }}>{k}</button>)}</div>
          <div className="flex rounded-full p-1" style={{ background: "#E3EEF2" }}>{[["am", "☀ Morning"], ["pm", "☾ Evening"]].map(([k, l]) => <button key={k} type="button" onClick={() => setTime(k)} className="relative rounded-full px-5 py-2 text-[14px]">{time === k && <motion.span layoutId="tm" className="absolute inset-0 rounded-full bg-white shadow" />}<span className="relative">{l}</span></button>)}</div>
        </div>
        <motion.ol layout className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <AnimatePresence mode="popLayout">
            {steps.map((k, i) => { const [n, d, p, ph] = PRODUCTS[k]; return (
              <motion.li layout key={skin + time + k} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.9 }} transition={{ duration: 0.45, ease, delay: i * 0.06 }} className="overflow-hidden rounded-[24px]" style={{ background: C.white }}>
                <div className="relative aspect-[4/3] overflow-hidden"><img src={img(ph, 700)} alt={n} className="h-full w-full object-cover" /><span className="absolute left-3 top-3 grid h-9 w-9 place-items-center rounded-full text-[14px] font-semibold" style={glass(false)}>{i + 1}</span></div>
                <div className="p-5"><p className="text-[22px] leading-tight" style={serif}>{n}</p><p className="mt-1 text-[14px]" style={{ color: C.mute }}>{d}</p><p className="mt-3 text-[15px] font-medium">{p}</p></div>
              </motion.li>); })}
          </AnimatePresence>
        </motion.ol>
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-[24px] p-6" style={{ background: C.ink, color: C.white }}>
          <p className="text-[17px]">The full {skin.toLowerCase()} routine, morning and night: <span className="text-[28px]" style={serif}>${total}</span> <span className="opacity-60">· lasts about 3 months</span></p>
          <button type="button" className="rounded-full px-6 py-3 text-[14px] font-medium" style={{ background: C.aqua, color: C.ink }}>Add the routine — save 15%</button>
        </div>
      </section>

      <section id="ingredients" className="py-24" style={{ background: C.white }}>
        <div className="mx-auto grid max-w-[1240px] gap-10 px-5 sm:px-8 lg:grid-cols-[1fr_1.4fr]">
          <In><h2 className="text-[48px] leading-none sm:text-[64px]" style={serif}>What&rsquo;s in it. <em>And what isn&rsquo;t.</em></h2></In>
          <div className="grid gap-px overflow-hidden rounded-[20px] sm:grid-cols-2" style={{ background: C.line }}>
            {[["Niacinamide 5%", "Evens tone, calms redness. Not 10% — more isn't better."], ["Ceramide NP", "The same lipids your skin barrier is made of."], ["Retinal 0.1%", "Ten times faster than retinol, gentler than tretinoin."], ["Never", "Fragrance, essential oils, drying alcohols, parabens."]].map(([t, d]) => <div key={t} className="p-6" style={{ background: C.white }}><p className="text-[22px]" style={serif}>{t}</p><p className="mt-2 text-[15px]" style={{ color: C.mute }}>{d}</p></div>)}
          </div>
        </div>
      </section>

      <footer id="shop" className="mx-auto flex max-w-[1240px] flex-wrap items-end justify-between gap-4 px-5 py-12 sm:px-8">
        <p className="text-[18vw] italic leading-none sm:text-[140px]" style={serif}>dewdrop</p>
        <p className="text-[13px]" style={{ color: C.mute }}>Free US shipping over $50 · 60-day empty-bottle returns<br />Concept project · Muhammad Bilal</p>
      </footer>
      <BackPill slug={site.slug} />
    </div>
  );
}
