"use client";
import { useState } from "react";
import "@fontsource/tenor-sans/400.css";
import "@fontsource/dm-mono/400.css";
import { motion, AnimatePresence } from "framer-motion";
import { Float } from "./fx";
import { Pro, Marquee, Sec, Heading, Cards, Story, Gallery, Reviews, Faq, Contact, Ph, Btn, useT, heading } from "./pro";
import { ease } from "./kit";

const T = {
  page: "linear-gradient(135deg,#F28C28,#F6B34A 60%,#F2C46B)", paper: "#ECEAE4", ink: "#1A1A18", mute: "#85827A", soft: "#E2DFD7", line: "rgba(26,26,24,.13)",
  a: "#C0581C", a2: "#F6B34A", dark: "#24150E", hf: '"Tenor Sans", system-ui, sans-serif', hw: 400, ls: "0.01em", lh: 0.98,
  bf: '"Tenor Sans", system-ui, sans-serif', r: 24, star: "/", navDark: false,
  panel: "radial-gradient(ellipse at 40% 30%, #6B4128 0%, #3A2216 60%, #24150E 100%)",
};
const mono = { fontFamily: '"DM Mono", ui-monospace, monospace' };
const PIECES = [
  { n: "Waxed field coat", p: 3200, e: 430, m: "Halley Stevensons waxed cotton · made in Kaunas", c: [["Olive", "#4D4E3A"], ["Black", "#1C1C1C"]], img: "1540221652346-e5dd6b50f3e7" },
  { n: "Fisherman crewneck", p: 1650, e: 220, m: "100% Shetland wool · knitted in Porto", c: [["Oat", "#D9CDB8"], ["Navy", "#26304A"], ["Moss", "#5E6448"]], img: "1567401893414-76b7b1e5a7a5" },
  { n: "Wide wool trouser", p: 1400, e: 188, m: "Italian wool twill, 380 g · made in Porto", c: [["Charcoal", "#3A3A3A"], ["Camel", "#B08A5E"]], img: "1441984904996-e0b6ba687e04" },
  { n: "Heavy rib beanie", p: 450, e: 60, m: "Merino & cashmere · made in Copenhagen", c: [["Rust", "#9C4A2C"], ["Oat", "#D9CDB8"]], img: "1567401893414-76b7b1e5a7a5" },
];
const SIZES = ["XS", "S", "M", "L", "XL"];
const FIT = { XS: "Chest 88 cm. Best for 160–168 cm.", S: "Chest 96 cm. Best for 166–174 cm.", M: "Chest 104 cm. Our model is 183 cm and wears M.", L: "Chest 112 cm. Best for 180–188 cm.", XL: "Chest 120 cm. Best for 186 cm and up." };

function StageHero({ cur, setCur }) {
  const T = useT();
  return (
    <section id="top" className="relative overflow-hidden px-4 pb-12 pt-28 text-white sm:px-8 lg:px-12" style={{ background: T.panel }}>
      <div className="grid items-center gap-8 lg:grid-cols-[1fr_1.2fr_.8fr]">
        <div className="order-2 lg:order-1">
          <p className="text-[11px] uppercase tracking-[0.25em] opacity-70" style={mono}>No. 01 / 11 · Collection 07</p>
          <motion.h1 initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, ease }} className="mt-4 text-[13vw] sm:text-[68px] lg:text-[78px]" style={heading(T)}>Built for the west coast in November.</motion.h1>
          <p className="mt-5 max-w-sm text-[14px] leading-relaxed opacity-75">Halley Stevensons waxed cotton, seams sealed by hand in Kaunas. Re-wax it every winter and it lasts twenty.</p>
          <div className="mt-8"><Btn href="#shop" light>Shop the coat</Btn></div>
        </div>
        <div className="relative order-1 mx-auto w-full max-w-[460px] lg:order-2">
          <div className="absolute inset-x-[10%] bottom-0 top-[12%] rounded-full blur-3xl" style={{ background: "radial-gradient(closest-side, rgba(246,179,74,.55), transparent)" }} />
          <Float amp={10} dur={7}><Ph id="1540221652346-e5dd6b50f3e7" w={1100} className="relative aspect-[4/5] shadow-2xl" style={{ borderRadius: 999 }} /></Float>
        </div>
        <div className="order-3 grid gap-3 lg:justify-items-end">
          {[["3,200 kr.", "€430 · free EU shipping"], ["20 yrs", "with a yearly re-wax"], ["1 yr", "free repairs"]].map(([a, b], i) => <motion.div key={a} initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.5 + i * 0.12, duration: 0.8, ease }} className="w-full max-w-[240px] p-4" style={{ borderRadius: 18, background: i ? "rgba(255,255,255,.1)" : "#fff", color: i ? "#fff" : T.ink, border: i ? "1px solid rgba(255,255,255,.18)" : "none" }}><p className="text-[30px]" style={heading(T)}>{a}</p><p className="text-[12px] opacity-70" style={mono}>{b}</p></motion.div>)}
          <button type="button" onClick={() => setCur(cur === "DKK" ? "EUR" : "DKK")} className="mt-2 text-[12px] uppercase tracking-[0.2em] underline opacity-80" style={mono}>Prices in {cur} — switch</button>
        </div>
      </div>
    </section>
  );
}
function Shop({ cur, size, setSize }) {
  const T = useT(); const [sel, setSel] = useState(0); const [col, setCol] = useState(0); const [bag, setBag] = useState(0);
  const piece = PIECES[sel]; const price = (x) => (cur === "DKK" ? `${x.p.toLocaleString("da-DK")} kr.` : `€${x.e}`);
  return (
    <Sec id="shop">
      <div className="flex flex-wrap items-end justify-between gap-4"><Heading center={false} kicker="Collection 07 · eleven pieces" a="Every piece says" b="where it was made" /><span className="px-4 py-2 text-[12px] uppercase" style={{ ...mono, background: T.soft, borderRadius: 999 }}>Bag ({bag})</span></div>
      <div className="mt-12 grid gap-6 lg:grid-cols-[1.3fr_1fr]">
        <div className="grid grid-cols-2 gap-3">{PIECES.map((x, i) => (
          <button key={x.n} type="button" onClick={() => { setSel(i); setCol(0); }} className="group relative overflow-hidden text-left" style={{ borderRadius: T.r, ...(sel === i ? { boxShadow: `0 0 0 2px ${T.ink}` } : {}) }}>
            <Ph id={x.img} w={800} className="aspect-[4/5] transition duration-700 group-hover:scale-105" />
            <div className="absolute inset-x-3 bottom-3 flex justify-between gap-2 p-3 text-[13px]" style={{ background: "rgba(236,234,228,.9)", borderRadius: 14 }}><span>{x.n}</span><span style={mono}>{price(x)}</span></div>
          </button>))}</div>
        <div className="p-7 lg:sticky lg:top-6 lg:self-start" style={{ background: T.soft, borderRadius: T.r }}>
          <AnimatePresence mode="wait"><motion.div key={sel} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.3, ease }}>
            <p className="text-[34px]" style={heading(T)}>{piece.n}</p>
            <p className="mt-2 text-[20px]" style={mono}>{price(piece)}</p>
            <p className="mt-4 text-[13px]" style={{ ...mono, color: T.mute }}>{piece.m}</p>
          </motion.div></AnimatePresence>
          <p className="mt-8 text-[11px] uppercase tracking-[0.2em]" style={mono}>Colour · {piece.c[col][0]}</p>
          <div className="mt-3 flex gap-2">{piece.c.map(([n, h], i) => <button key={n} type="button" onClick={() => setCol(i)} className="h-10 w-10 rounded-full" style={{ background: h, boxShadow: col === i ? `0 0 0 2px ${T.soft}, 0 0 0 4px ${T.ink}` : "none" }} aria-label={n} />)}</div>
          <p className="mt-8 text-[11px] uppercase tracking-[0.2em]" style={mono}>Size</p>
          <div className="mt-3 grid grid-cols-5 gap-1.5">{SIZES.map((s) => <button key={s} type="button" onClick={() => setSize(s)} className="py-3 text-[13px]" style={{ borderRadius: 10, ...(size === s ? { background: T.ink, color: T.paper } : { background: T.paper }) }}>{s}</button>)}</div>
          <AnimatePresence mode="wait"><motion.p key={size} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="mt-3 text-[13px]" style={{ ...mono, color: T.mute }}>{FIT[size]}</motion.p></AnimatePresence>
          <button type="button" onClick={() => setBag(bag + 1)} className="mt-6 w-full py-4 text-[13px] uppercase tracking-[0.2em]" style={{ background: T.ink, color: T.paper, borderRadius: 999 }}>Add to bag</button>
          <p className="mt-4 text-[12px]" style={{ ...mono, color: T.mute }}>Ships from Copenhagen in 1–2 days. Free repairs for the first year.</p>
        </div>
      </div>
    </Sec>
  );
}
function SizeHelper({ setSize }) {
  const T = useT(); const [h, setH] = useState(178); const [fit, setFit] = useState(1);
  const rec = SIZES[Math.max(0, Math.min(4, Math.round((h - 162) / 7) + (fit - 1)))];
  return (
    <section id="size" className="px-2 py-2 sm:px-3">
      <div className="grid gap-10 px-5 py-20 text-white sm:px-12 lg:grid-cols-2" style={{ background: T.panel, borderRadius: T.r + 10 }}>
        <Heading light center={false} a="Not sure" b="about size?" sub="Tell us your height and how you like things to fit. We'll suggest a size from 2,400 past orders." />
        <div>
          <label className="block text-[12px] uppercase tracking-[0.2em] opacity-70" style={mono}>Height · {h} cm</label>
          <input type="range" min="155" max="200" value={h} onChange={(e) => setH(+e.target.value)} className="mt-4 w-full accent-[#F6B34A]" />
          <p className="mt-8 text-[12px] uppercase tracking-[0.2em] opacity-70" style={mono}>Fit</p>
          <div className="mt-3 flex flex-wrap gap-2">{["Close", "Regular", "Roomy"].map((f, i) => <button key={f} type="button" onClick={() => setFit(i)} className="px-5 py-2.5 text-[13px]" style={{ borderRadius: 999, ...(fit === i ? { background: "#fff", color: T.ink } : { background: "rgba(255,255,255,.1)" }) }}>{f}</button>)}</div>
          <AnimatePresence mode="wait"><motion.p key={rec} initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} className="mt-10 text-[120px] leading-none" style={heading(T, { color: T.a2 })}>{rec}</motion.p></AnimatePresence>
          <p className="text-[13px] opacity-70" style={mono}>{FIT[rec]}</p>
          <button type="button" onClick={() => setSize(rec)} className="mt-6 border-b pb-1 text-[12px] uppercase tracking-[0.2em]">Use this size</button>
        </div>
      </div>
    </section>
  );
}

export default function Fashion({ site }) {
  const [cur, setCur] = useState("DKK"); const [size, setSize] = useState("M");
  return (
    <Pro theme={T} site={site} brand="ATELIER NORD" nav={[["Shop", "#shop"], ["Fit", "#size"], ["Workshops", "#work"], ["Journal", "#gallery"]]} cta="Bag">
      <StageHero cur={cur} setCur={setCur} />
      <Marquee items={["Shetland wool", "Waxed cotton", "Made in Porto", "Sealed in Kaunas", "Repaired in Copenhagen", "30-day returns"]} />
      <Shop cur={cur} size={size} setSize={setSize} />
      <SizeHelper setSize={setSize} />
      <Cards h={{ a: "Three workshops,", b: "named", sub: "We visit each one twice a year. You can too — email the studio." }} items={[
        { t: "Porto", s: "Knitwear and tailoring · a family workshop of 22, with us since 2019", id: "1441984904996-e0b6ba687e04", tag: "Knitwear" },
        { t: "Kaunas", s: "Outerwear · every seam waxed and sealed by hand", id: "1540221652346-e5dd6b50f3e7", tag: "Outerwear" },
        { t: "Copenhagen", s: "Our studio on Jægersborggade · hats, samples and the repair desk", id: "1567401893414-76b7b1e5a7a5", tag: "Studio" },
      ]} />
      <Story h={{ a: "Bring it", b: "back to us", sub: "Holes, broken zips, worn cuffs. The first year of repairs is free, and after that they cost what they cost us." }} img="1567401893414-76b7b1e5a7a5" img2="1540221652346-e5dd6b50f3e7" points={[["Free repairs, year one", "Post it or drop it at the studio. Back in two weeks."], ["Re-waxing every winter", "150 kr. at the studio, or a tin and instructions for 90 kr."], ["Take-back", "Send back anything you're done with for 15% off the next piece."]]} stats={[["640", "repairs this year"], ["2 wks", "turnaround"], ["15%", "take-back credit"]]} />
      <Gallery h={{ a: "Worn on the", b: "west coast" }} handle="@ateliernord" ids={["1441984904996-e0b6ba687e04", "1540221652346-e5dd6b50f3e7", "1567401893414-76b7b1e5a7a5", "1581841064838-a470c740e8ee", "1603775020644-eb8decd79994", "1606143412458-acc5f86de897", "1535579710123-3c0f261c474e", "1609436132311-e4b0c9370469"]} />
      <Reviews h={{ a: "Six winters", b: "later" }} items={[
        ["Bought the field coat in 2020. Re-waxed it five times. Looks better every year.", "Mads L.", "Aarhus"],
        ["The size helper said L, I'd have bought M. It was right.", "Elin S.", "Gothenburg"],
        ["They fixed a moth hole in my crewneck for free, 11 months in.", "Jonas K.", "Berlin"],
        ["Knowing exactly who made it in Porto changes how you feel about wearing it.", "Clara V.", "Amsterdam"],
      ]} />
      <Faq h={{ a: "Shipping,", b: "returns, care" }} items={[
        ["How long does shipping take?", "1–2 days from Copenhagen to Denmark, 2–4 days across the EU. Free over 1,000 kr."],
        ["Can I return it?", "Within 30 days, unworn, free in the EU. Refund within 3 days of it arriving back."],
        ["How do I wash wool?", "Mostly, you don't. Air it overnight. Hand-wash twice a year with wool soap, dry flat."],
        ["Do you ship outside the EU?", "UK, Norway, Switzerland and the US. Duties are shown at checkout."],
      ]} />
      <Contact title={["Visit the", "studio"]} places={[["Copenhagen", "Jægersborggade 41\n2200 København N"], ["Open", "Wed–Sat 11–18\nRepairs desk Thu & Sat"]]} fields={[["Email for new pieces", "email"]]} button="Subscribe — 4 emails a year" done="See you in March, when Collection 08 lands." legal="Atelier Nord ApS · CVR 41 22 87 19" socials={["IG", "PI", "TT"]} />
    </Pro>
  );
}
