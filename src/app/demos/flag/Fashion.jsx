"use client";
import { useState } from "react";
import "@fontsource/tenor-sans/400.css";
import "@fontsource/dm-mono/400.css";
import { img } from "../../work/data/photos";
import { Float } from "./fx";
import { In, Unmask, BackPill, ease } from "./kit";
import { motion, AnimatePresence } from "framer-motion";

const C = { bone: "#ECEAE4", white: "#F7F6F2", ink: "#1A1A18", mute: "#85827A", line: "rgba(26,26,24,.14)" };
const tenor = { fontFamily: '"Tenor Sans", system-ui, sans-serif' };
const mono = { fontFamily: '"DM Mono", ui-monospace, monospace' };

const PIECES = [
  { n: "Fisherman crewneck", p: 1650, e: 220, m: "100% Shetland wool · spun in Scotland, knitted in Porto", c: [["Oat", "#D9CDB8"], ["Navy", "#26304A"], ["Moss", "#5E6448"]], img: "1567401893414-76b7b1e5a7a5" },
  { n: "Wide wool trouser", p: 1400, e: 188, m: "Italian wool twill, 380 g · made in Porto", c: [["Charcoal", "#3A3A3A"], ["Camel", "#B08A5E"]], img: "1441984904996-e0b6ba687e04" },
  { n: "Waxed field coat", p: 3200, e: 430, m: "Halley Stevensons waxed cotton · made in Lithuania", c: [["Olive", "#4D4E3A"], ["Black", "#1C1C1C"]], img: "1540221652346-e5dd6b50f3e7" },
  { n: "Heavy rib beanie", p: 450, e: 60, m: "Merino & cashmere · made in Denmark", c: [["Rust", "#9C4A2C"], ["Oat", "#D9CDB8"]], img: "1567401893414-76b7b1e5a7a5" },
];
const SIZES = ["XS", "S", "M", "L", "XL"];
const FIT = { XS: "Chest 88 cm. Best for 160–168 cm.", S: "Chest 96 cm. Best for 166–174 cm.", M: "Chest 104 cm. Our model is 183 cm and wears M.", L: "Chest 112 cm. Best for 180–188 cm.", XL: "Chest 120 cm. Best for 186 cm and up." };

export default function Fashion({ site }) {
  const [sel, setSel] = useState(0);
  const [col, setCol] = useState(0);
  const [size, setSize] = useState("M");
  const [bag, setBag] = useState(0);
  const [cur, setCur] = useState("DKK");
  const [h, setH] = useState(178);
  const [fit, setFit] = useState(1);
  const piece = PIECES[sel];
  const price = (x) => (cur === "DKK" ? `${x.p.toLocaleString("da-DK")} kr.` : `€${x.e}`);
  const rec = SIZES[Math.max(0, Math.min(4, Math.round((h - 162) / 7) + (fit - 1)))];
  return (
    <div className="min-h-screen" style={{ background: C.bone, color: C.ink, ...tenor }}>
      <div className="py-2 text-center text-[11px] uppercase tracking-[0.25em]" style={{ ...mono, background: C.ink, color: C.bone }}>Free shipping in the EU over 1,000 kr. · Returns within 30 days</div>
      <header className="sticky top-0 z-40 border-b backdrop-blur" style={{ borderColor: C.line, background: "rgba(236,234,228,.88)" }}>
        <div className="grid h-14 grid-cols-3 items-center px-5 text-[12px] uppercase tracking-[0.2em] sm:px-8">
          <nav className="hidden gap-6 md:flex"><a href="#shop">Collection 07</a><a href="#story">Workshops</a><a href="#size">Fit</a></nav>
          <a href="#top" className="col-start-2 justify-self-center text-[18px] tracking-[0.4em]">ATELIER NORD</a>
          <div className="flex items-center justify-end gap-4">
            <button type="button" onClick={() => setCur(cur === "DKK" ? "EUR" : "DKK")} className="hidden sm:inline" style={mono}>{cur}</button>
            <span style={mono}>Bag ({bag})</span>
          </div>
        </div>
      </header>

      <section id="top" className="p-3 sm:p-6" style={{ background: "linear-gradient(135deg,#F28C28,#F6B34A 60%,#F2C46B)" }}>
        <div className="relative overflow-hidden rounded-[28px] px-5 pb-10 pt-8 text-white sm:px-10" style={{ background: "radial-gradient(ellipse at 40% 30%, #6B4128 0%, #3A2216 60%, #24150E 100%)", boxShadow: "0 40px 90px -30px rgba(60,25,0,.7)" }}>
          <div className="grid items-center gap-8 lg:grid-cols-[1fr_1.2fr_.8fr]">
            <div className="order-2 lg:order-1">
              <p className="text-[11px] uppercase tracking-[0.25em] opacity-70" style={mono}>No. 03 / 11 · Waxed field coat</p>
              <In><h1 className="mt-4 text-[52px] uppercase leading-[0.95] sm:text-[64px]">Built for the west coast in November.</h1></In>
              <p className="mt-5 max-w-sm text-[14px] leading-relaxed opacity-75">Halley Stevensons waxed cotton, seams sealed by hand in Kaunas. Re-wax it every winter and it lasts twenty.</p>
              <a href="#product" className="mt-7 inline-flex items-center gap-3 rounded-full bg-white px-6 py-3 text-[12px] uppercase tracking-[0.2em]" style={{ color: C.ink }}>Get the coat →</a>
            </div>
            <div className="relative order-1 h-[420px] sm:h-[520px] lg:order-2">
              <Float amp={14} dur={7} className="absolute left-[8%] top-[4%] w-[62%]"><img src={img("1540221652346-e5dd6b50f3e7", 1000)} alt="Waxed field coat in olive" className="aspect-[3/4] w-full rounded-[22px] object-cover shadow-[0_50px_80px_-30px_rgba(0,0,0,.8)]" /></Float>
              <Float d={0.4} amp={10} dur={6} className="absolute bottom-[2%] right-[4%] w-[40%]"><img src={img("1567401893414-76b7b1e5a7a5", 700)} alt="Fisherman crewneck" className="aspect-square w-full rounded-[18px] object-cover shadow-[0_40px_60px_-24px_rgba(0,0,0,.8)]" /></Float>
            </div>
            <div className="order-3 text-left lg:text-right">
              <p className="text-[56px] leading-none" style={mono}>{cur === "DKK" ? "3.200 kr." : "€430"}</p>
              <p className="mt-1 text-[22px] line-through opacity-40" style={mono}>{cur === "DKK" ? "3.900 kr." : "€525"}</p>
              <p className="mt-8 text-[11px] uppercase tracking-[0.2em] opacity-70" style={mono}>Choose your size</p>
              <div className="mt-3 flex gap-2 lg:justify-end">{["S", "M", "L"].map((s2) => <button key={s2} type="button" onClick={() => setSize(s2)} className="grid h-12 w-12 place-items-center rounded-full text-[13px] transition" style={size === s2 ? { background: "#fff", color: C.ink } : { background: "rgba(255,255,255,.12)" }}>{s2}</button>)}</div>
              <p className="mt-8 text-[13px] opacity-70">Confidence, wrapped in wax.</p>
            </div>
          </div>
        </div>
      </section>

      {/* collection grid */}
      <section id="shop" className="border-t px-5 py-20 sm:px-8" style={{ borderColor: C.line }}>
        <div className="grid gap-x-5 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {PIECES.map((x, i) => (
            <In key={x.n} d={i * 0.06}>
              <button type="button" onClick={() => { setSel(i); setCol(0); document.getElementById("product")?.scrollIntoView({ behavior: "smooth" }); }} className="group block w-full text-left">
                <div className="aspect-[3/4] overflow-hidden" style={{ background: C.white }}><img src={img(x.img, 900)} alt={x.n} className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.03]" /></div>
                <div className="mt-3 flex justify-between gap-3 text-[13px] uppercase tracking-[0.12em]"><span>{x.n}</span><span style={{ ...mono, color: C.mute }}>{price(x)}</span></div>
                <div className="mt-2 flex gap-1.5">{x.c.map(([n, hex]) => <span key={n} className="h-2.5 w-2.5 rounded-full" style={{ background: hex }} title={n} />)}</div>
              </button>
            </In>
          ))}
        </div>
      </section>

      {/* product */}
      <section id="product" className="grid border-t lg:grid-cols-[1.2fr_1fr]" style={{ borderColor: C.line }}>
        <div className="relative aspect-[4/5] overflow-hidden" style={{ background: C.white }}>
          <AnimatePresence mode="popLayout"><motion.img key={sel + "-" + col} src={img(piece.img, 1400)} alt={`${piece.n} in ${piece.c[col][0]}`} className="absolute inset-0 h-full w-full object-cover" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.6 }} style={{ filter: col ? "saturate(.8) brightness(.92)" : "none" }} /></AnimatePresence>
        </div>
        <div className="p-6 sm:p-10 lg:sticky lg:top-14 lg:self-start">
          <p className="text-[11px] uppercase tracking-[0.25em]" style={{ ...mono, color: C.mute }}>No. {String(sel + 1).padStart(2, "0")} / 11</p>
          <h2 className="mt-4 text-[38px] uppercase leading-none">{piece.n}</h2>
          <p className="mt-3 text-[16px]" style={mono}>{price(piece)}</p>
          <p className="mt-6 text-[14px] leading-relaxed" style={{ color: C.mute }}>{piece.m}</p>
          <p className="mt-8 text-[11px] uppercase tracking-[0.2em]" style={mono}>Colour — {piece.c[col][0]}</p>
          <div className="mt-3 flex gap-2">{piece.c.map(([n, hex], i) => <button key={n} type="button" onClick={() => setCol(i)} aria-label={n} className="h-9 w-9 rounded-full border-2 p-0.5" style={{ borderColor: col === i ? C.ink : "transparent" }}><span className="block h-full w-full rounded-full" style={{ background: hex }} /></button>)}</div>
          <p className="mt-8 text-[11px] uppercase tracking-[0.2em]" style={mono}>Size</p>
          <div className="mt-3 grid grid-cols-5 border-l border-t" style={{ borderColor: C.line }}>{SIZES.map((s2) => <button key={s2} type="button" onClick={() => setSize(s2)} className="border-b border-r py-3 text-[13px]" style={{ borderColor: C.line, ...(size === s2 ? { background: C.ink, color: C.bone } : {}) }}>{s2}</button>)}</div>
          <AnimatePresence mode="wait"><motion.p key={size} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="mt-3 text-[13px]" style={{ ...mono, color: C.mute }}>{FIT[size]}</motion.p></AnimatePresence>
          <button type="button" onClick={() => setBag(bag + 1)} className="mt-8 w-full py-4 text-[13px] uppercase tracking-[0.25em]" style={{ background: C.ink, color: C.bone }}>Add to bag</button>
          <p className="mt-4 text-[12px]" style={{ ...mono, color: C.mute }}>Ships from Copenhagen in 1–2 days. Free repairs for the first year.</p>
        </div>
      </section>

      {/* size helper — signature */}
      <section id="size" className="border-t px-5 py-24 sm:px-8" style={{ borderColor: C.line, background: C.white }}>
        <div className="mx-auto grid max-w-[1100px] items-center gap-12 lg:grid-cols-2">
          <div>
            <In><h2 className="text-[44px] uppercase leading-none sm:text-[56px]">Not sure about size?</h2></In>
            <label className="mt-10 block text-[11px] uppercase tracking-[0.2em]" style={mono}>Height — {h} cm<input type="range" min={155} max={200} value={h} onChange={(e) => setH(+e.target.value)} className="mt-3 w-full accent-black" /></label>
            <p className="mt-8 text-[11px] uppercase tracking-[0.2em]" style={mono}>You like things</p>
            <div className="mt-3 grid grid-cols-3 border-l border-t" style={{ borderColor: C.line }}>{["Close", "As designed", "Roomy"].map((f, i) => <button key={f} type="button" onClick={() => setFit(i)} className="border-b border-r py-3 text-[13px]" style={{ borderColor: C.line, ...(fit === i ? { background: C.ink, color: C.bone } : {}) }}>{f}</button>)}</div>
          </div>
          <div className="text-center">
            <p className="text-[11px] uppercase tracking-[0.25em]" style={{ ...mono, color: C.mute }}>We&rsquo;d suggest</p>
            <AnimatePresence mode="wait"><motion.p key={rec} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.4, ease }} className="text-[180px] leading-none">{rec}</motion.p></AnimatePresence>
            <p className="text-[13px]" style={{ ...mono, color: C.mute }}>{FIT[rec]}</p>
            <button type="button" onClick={() => setSize(rec)} className="mt-6 border-b pb-1 text-[12px] uppercase tracking-[0.2em]" style={{ borderColor: C.ink }}>Use this size</button>
          </div>
        </div>
      </section>

      {/* workshops */}
      <section id="story" className="grid border-t md:grid-cols-3" style={{ borderColor: C.line }}>
        {[["Porto", "Knitwear and tailoring. A family workshop of 22 people, working with us since 2019.", "1441984904996-e0b6ba687e04"], ["Kaunas", "Outerwear. They wax and seal every seam by hand.", "1540221652346-e5dd6b50f3e7"], ["Copenhagen", "Our studio on Jægersborggade. Hats, samples and the repair desk.", "1567401893414-76b7b1e5a7a5"]].map(([c2, d, p], i) => (
          <div key={c2} className={`${i < 2 ? "md:border-r" : ""}`} style={{ borderColor: C.line }}>
            <Unmask src={img(p, 900)} alt={`Workshop in ${c2}`} className="aspect-[4/3]" d={i * 0.1} />
            <div className="p-6"><p className="text-[22px] uppercase tracking-[0.1em]">{c2}</p><p className="mt-2 text-[14px] leading-relaxed" style={{ color: C.mute }}>{d}</p></div>
          </div>
        ))}
      </section>

      <footer className="border-t px-5 py-10 sm:px-8" style={{ borderColor: C.line }}>
        <div className="grid gap-8 text-[12px] uppercase tracking-[0.15em] sm:grid-cols-4" style={mono}>
          <div><p style={{ color: C.mute }}>Studio</p><p className="mt-2">Jægersborggade 41<br />2200 København N</p></div>
          <div><p style={{ color: C.mute }}>Help</p><p className="mt-2">Shipping<br />Returns<br />Repairs</p></div>
          <div><p style={{ color: C.mute }}>Newsletter</p><p className="mt-2">Four emails a year</p></div>
          <div className="sm:text-right"><p style={{ color: C.mute }}>Concept project</p><p className="mt-2">Muhammad Bilal</p></div>
        </div>
      </footer>
      <BackPill slug={site.slug} />
    </div>
  );
}
