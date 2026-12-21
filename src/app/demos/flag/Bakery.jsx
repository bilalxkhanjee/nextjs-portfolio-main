"use client";
import { useEffect, useState } from "react";
import "@fontsource-variable/outfit";
import { img } from "../../work/data/photos";
import { In, BackPill, ease } from "./kit";
import { glass, Float } from "./fx";
import { motion } from "framer-motion";

const C = { olive: "#6F6A3E", olive2: "#8A8453", cream: "#F3EEE2", ink: "#26241A", mustard: "#D9A93B" };
const BAKES = [["Croissant", 7, "$4.50"], ["Pain au chocolat", 7.5, "$5"], ["Sourdough country loaf", 9, "$11"], ["Cardamom buns", 10.5, "$5.50"], ["Focaccia", 12, "$7"], ["Rye & seeds", 14, "$10"], ["Cookies, second batch", 15.5, "$3.75"]];

export default function Bakery({ site }) {
  const [h, setH] = useState(null);
  useEffect(() => { const f = () => { const d = new Date(new Date().toLocaleString("en-US", { timeZone: "America/New_York" })); setH(d.getHours() + d.getMinutes() / 60); }; f(); const i = setInterval(f, 60000); return () => clearInterval(i); }, []);
  const fmt = (x) => `${Math.floor(x) > 12 ? Math.floor(x) - 12 : Math.floor(x)}:${x % 1 ? "30" : "00"} ${x >= 12 ? "pm" : "am"}`;
  return (
    <div className="min-h-screen p-3 sm:p-6" style={{ background: C.mustard, fontFamily: '"Outfit Variable", system-ui, sans-serif', color: C.ink }}>
      <div className="mx-auto max-w-[1300px] overflow-hidden rounded-[28px]" style={{ background: C.cream }}>
        <header className="flex items-center justify-between px-5 py-4 text-[14px] sm:px-8"><nav className="flex gap-2"><a href="#top" className="rounded-full px-4 py-1.5 text-white" style={{ background: C.ink }}>Home</a><a href="#oven" className="hidden px-3 py-1.5 sm:inline">Today</a></nav><a href="#top" className="text-[22px] font-semibold tracking-tight">crumb & co.</a><a href="#visit" className="rounded-full px-4 py-1.5 shadow-sm" style={{ background: "#fff" }}>Pre-order</a></header>
        <section id="top" className="relative mx-3 mb-3 overflow-hidden rounded-[24px] px-5 pb-8 pt-10 text-white sm:mx-5 sm:px-10" style={{ background: `radial-gradient(ellipse at 50% 40%, ${C.olive2}, ${C.olive} 70%)` }}>
          <div className="relative grid min-h-[520px] items-center lg:grid-cols-[1fr_1.2fr_1fr]">
            <div className="relative z-10 order-2 lg:order-1">
              <motion.p initial={{ x: -60, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ duration: 1, ease }} className="text-[34vw] font-extrabold leading-[0.8] tracking-[-0.06em] lg:text-[200px]">cr</motion.p>
              <p className="mt-6 max-w-xs text-[15px] opacity-90">Viennoiserie and slow sourdough from a 1920s storefront in Carroll Gardens. Butter from Vermont, flour milled upstate.</p>
              <a href="#oven" className="mt-6 inline-flex items-center gap-3 rounded-full bg-white px-5 py-3 text-[14px]" style={{ color: C.ink }}>What&rsquo;s out of the oven →</a>
            </div>
            <div className="relative order-1 mx-auto w-[80%] lg:order-2 lg:w-full">
              <p className="absolute -top-2 left-1/2 z-10 -translate-x-1/2 text-[22px]">bakery.</p>
              <Float amp={10} dur={7}><img src={img("1683771419613-0a608d8f5cf6", 1000)} alt="Croissants on the cooling rack" className="mx-auto aspect-square w-full rounded-full object-cover shadow-[0_50px_60px_-30px_rgba(0,0,0,.6)]" /></Float>
              <span className="absolute left-[18%] top-[38%] grid h-7 w-7 place-items-center rounded-full text-[16px]" style={glass(true)}>+</span>
              <span className="absolute right-[20%] top-[58%] rounded-[12px] px-3 py-2 text-[12px]" style={glass(true)}>81 layers of butter</span>
              <p className="mt-3 text-center text-[13px] opacity-80">Since 2014</p>
            </div>
            <div className="relative z-10 order-3 text-right">
              <motion.p initial={{ x: 60, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ duration: 1, ease }} className="text-[34vw] font-extrabold leading-[0.8] tracking-[-0.06em] lg:text-[200px]">umb</motion.p>
              <div className="ml-auto mt-8 max-w-[260px] rounded-[20px] p-5 text-left" style={{ background: "#fff", color: C.ink }}><p className="font-semibold">Ordering for an office?</p><p className="mt-1 text-[13px] opacity-70">Boxes of 12 from $48, delivered by 8 am in Brooklyn and Lower Manhattan.</p><a href="#visit" className="mt-4 flex items-center justify-between rounded-full px-4 py-2.5 text-[14px] shadow" style={{ background: C.cream }}>Plan an order <span>→</span></a></div>
            </div>
          </div>
        </section>

        {/* oven board — signature */}
        <section id="oven" className="px-5 py-20 sm:px-10">
          <In><h2 className="text-[44px] font-semibold tracking-[-0.03em] sm:text-[60px]">Out of the oven today</h2></In>
          <p className="mt-2 text-[15px] opacity-70">Times are Brooklyn time. The board updates itself.</p>
          <ol className="mt-10">{BAKES.map(([n, t, p]) => { const out = h !== null && h >= t; const soon = h !== null && !out && t - h <= 1; return (
            <li key={n} className="grid grid-cols-[90px_1fr_auto] items-center gap-4 border-t py-5 sm:grid-cols-[120px_1fr_140px_auto]" style={{ borderColor: "rgba(38,36,26,.12)" }}>
              <span className="text-[15px] tabular-nums opacity-70">{fmt(t)}</span><span className="text-[22px] font-medium sm:text-[28px]">{n}</span>
              <span className="hidden text-[14px] sm:block">{p}</span>
              <span className="rounded-full px-3 py-1 text-[12px] font-medium" style={out ? { background: C.olive, color: "#fff" } : soon ? { background: C.mustard } : { background: "rgba(38,36,26,.08)" }}>{out ? "Warm now" : soon ? "Soon" : "Later"}</span>
            </li>); })}</ol>
        </section>

        <footer id="visit" className="grid gap-6 px-5 pb-10 sm:px-10 md:grid-cols-3">
          {[["Find us", "412 Court St, Brooklyn NY 11231"], ["Hours", "Tue–Sun 7 am – 4 pm · sold out most days by 2"], ["Pre-order", "hello@crumbandco.nyc · (718) 852-4410"]].map(([t, d]) => <div key={t} className="rounded-[20px] p-6" style={{ background: "#fff" }}><p className="text-[13px] opacity-60">{t}</p><p className="mt-2 text-[17px]">{d}</p></div>)}
          <p className="text-[12px] opacity-60 md:col-span-3">Concept project · Muhammad Bilal</p>
        </footer>
      </div>
      <BackPill slug={site.slug} />
    </div>
  );
}
