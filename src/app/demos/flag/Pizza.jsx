"use client";
import { useMemo, useState } from "react";
import "@fontsource/dm-serif-display/400.css";
import "@fontsource/dm-serif-display/400-italic.css";
import "@fontsource/work-sans/400.css";
import "@fontsource/work-sans/500.css";
import { img } from "../../work/data/photos";
import { In, Unmask, BackPill, ease } from "./kit";
import { motion, AnimatePresence } from "framer-motion";

const C = { flour: "#F6EFE3", tomato: "#C7372A", basil: "#2F5D3A", ink: "#231B17", mute: "#7E6E63", crust: "#E2B272", line: "rgba(35,27,23,.15)" };
const serif = { fontFamily: '"DM Serif Display", Georgia, serif' };

const TOPS = [
  { k: "basil", t: "Basil", p: 0, col: "#3E7A47", shape: "leaf" },
  { k: "mozz", t: "Fior di latte", p: 0, col: "#FBF7EE", shape: "blob" },
  { k: "pep", t: "Calabrian salami", p: 4, col: "#9E2A22", shape: "disc" },
  { k: "mush", t: "Wild mushrooms", p: 3, col: "#9A7A5A", shape: "blob" },
  { k: "olive", t: "Castelvetrano olives", p: 2, col: "#6E7D3A", shape: "dot" },
  { k: "honey", t: "Hot honey", p: 2, col: "#E3A23A", shape: "drizzle" },
];

// deterministic scatter so SSR and client agree
const spots = (seed, n, half) => Array.from({ length: n }).map((_, i) => {
  const a = ((seed * 37 + i * 97) % 360) * (Math.PI / 180);
  const r = 18 + ((seed * 13 + i * 53) % 62);
  let x = 100 + Math.cos(a) * r, y = 100 + Math.sin(a) * r;
  if (half === "L" && x > 100) x = 200 - x; if (half === "R" && x < 100) x = 200 - x;
  return [x, y, (i * 47) % 360];
});

export default function Pizza({ site }) {
  const [left, setLeft] = useState(["mozz", "basil"]);
  const [right, setRight] = useState(["mozz", "pep", "honey"]);
  const [side, setSide] = useState("R");
  const cur = side === "L" ? left : right;
  const set = side === "L" ? setLeft : setRight;
  const price = 16 + [...new Set([...left, ...right])].reduce((s, k) => s + TOPS.find((t) => t.k === k).p, 0) / 1;
  const layers = useMemo(() => ({ L: left, R: right }), [left, right]);
  return (
    <div className="min-h-screen" style={{ background: C.flour, color: C.ink, fontFamily: '"Work Sans", system-ui, sans-serif' }}>
      <header className="mx-auto flex max-w-[1240px] items-center justify-between px-5 py-5 sm:px-8">
        <a href="#top" className="text-[30px] leading-none" style={{ ...serif, color: C.tomato }}>Forno Rosso</a>
        <nav className="hidden gap-7 text-[14px] font-medium md:flex"><a href="#build">Build a pie</a><a href="#menu">Menu</a><a href="#dough">The dough</a><a href="#visit">Visit</a></nav>
        <a href="#build" className="rounded-full px-5 py-2.5 text-[14px] font-medium text-white" style={{ background: C.tomato }}>Order pickup</a>
      </header>

      <section id="top" className="mx-auto grid max-w-[1240px] items-center gap-10 px-5 pb-16 pt-6 sm:px-8 lg:grid-cols-2">
        <div>
          <In><p className="text-[14px] font-medium" style={{ color: C.basil }}>North Park, San Diego · wood-fired since 2017</p></In>
          <In d={0.06}><h1 className="mt-4 text-[15vw] leading-[0.92] sm:text-[96px] lg:text-[112px]" style={serif}>48 hours of dough, <em style={{ color: C.tomato }}>90 seconds</em> of fire.</h1></In>
          <In d={0.12}><p className="mt-6 max-w-md text-[17px] leading-relaxed" style={{ color: C.mute }}>Neapolitan-ish pizza from an oven we drove down from Naples in pieces. Flour from Caputo, tomatoes from a farm in Fallbrook, mozzarella pulled here every morning.</p></In>
        </div>
        <Unmask src={img("1513104890138-7c749659a591", 1400)} alt="Margherita out of the oven" className="aspect-square rounded-full" from="bottom" />
      </section>

      {/* builder — signature */}
      <section id="build" className="py-20" style={{ background: C.ink, color: C.flour }}>
        <div className="mx-auto grid max-w-[1240px] items-center gap-12 px-5 sm:px-8 lg:grid-cols-2">
          <div className="relative mx-auto w-full max-w-[460px]">
            <svg viewBox="0 0 200 200" className="w-full" role="img" aria-label="Your pizza">
              <circle cx="100" cy="100" r="96" fill={C.crust} />
              <circle cx="100" cy="100" r="96" fill="none" stroke="#B9813F" strokeWidth="3" strokeDasharray="2 7" />
              <circle cx="100" cy="100" r="84" fill="#C9432F" />
              <line x1="100" y1="10" x2="100" y2="190" stroke={C.ink} strokeOpacity=".25" strokeDasharray="3 4" />
              {["L", "R"].map((h) => layers[h].map((k, li) => {
                const tp = TOPS.find((t) => t.k === k);
                return spots(li + (h === "L" ? 3 : 7) + k.length, tp.shape === "drizzle" ? 4 : tp.shape === "blob" ? 7 : 9, h).map(([x, y, rot], i) => (
                  <motion.g key={`${h}${k}${i}`} initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: "spring", stiffness: 260, damping: 16, delay: i * 0.02 }} style={{ originX: `${x}px`, originY: `${y}px` }}>
                    {tp.shape === "disc" && <circle cx={x} cy={y} r="8" fill={tp.col} />}
                    {tp.shape === "blob" && <ellipse cx={x} cy={y} rx="9" ry="7" fill={tp.col} transform={`rotate(${rot} ${x} ${y})`} />}
                    {tp.shape === "dot" && <circle cx={x} cy={y} r="3.5" fill={tp.col} />}
                    {tp.shape === "leaf" && <path d={`M${x - 6} ${y} Q ${x} ${y - 7} ${x + 6} ${y} Q ${x} ${y + 7} ${x - 6} ${y}Z`} fill={tp.col} transform={`rotate(${rot} ${x} ${y})`} />}
                    {tp.shape === "drizzle" && <path d={`M${x - 16} ${y} q 8 -8 16 0 t 16 0`} fill="none" stroke={tp.col} strokeWidth="2.5" strokeLinecap="round" />}
                  </motion.g>
                ));
              }))}
            </svg>
          </div>
          <div>
            <h2 className="text-[52px] leading-none sm:text-[68px]" style={serif}>Half and half? Of course.</h2>
            <div className="mt-8 inline-flex rounded-full border p-1" style={{ borderColor: "rgba(246,239,227,.25)" }}>{[["L", "Left half"], ["R", "Right half"]].map(([k, l]) => <button key={k} type="button" onClick={() => setSide(k)} className="rounded-full px-5 py-2 text-[14px]" style={side === k ? { background: C.flour, color: C.ink } : {}}>{l}</button>)}</div>
            <div className="mt-6 grid grid-cols-2 gap-2">
              {TOPS.map((t) => { const on = cur.includes(t.k); return (
                <button key={t.k} type="button" onClick={() => set(on ? cur.filter((x) => x !== t.k) : [...cur, t.k])} className="flex items-center justify-between rounded-[12px] border px-4 py-3 text-left text-[15px] transition" style={on ? { background: C.flour, color: C.ink, borderColor: C.flour } : { borderColor: "rgba(246,239,227,.2)" }}>
                  <span className="flex items-center gap-2"><span className="h-3 w-3 rounded-full" style={{ background: t.col }} />{t.t}</span><span className="text-[13px] opacity-70">{t.p ? `+$${t.p}` : "free"}</span>
                </button>); })}
            </div>
            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t pt-6" style={{ borderColor: "rgba(246,239,227,.2)" }}>
              <p><span className="text-[44px] leading-none" style={serif}>${price}</span><span className="ml-2 text-[14px] opacity-70">12-inch, ready in 15 min</span></p>
              <button type="button" className="rounded-full px-7 py-3.5 text-[15px] font-medium text-white" style={{ background: C.tomato }}>Add to pickup order</button>
            </div>
          </div>
        </div>
      </section>

      <section id="menu" className="mx-auto max-w-[1240px] px-5 py-24 sm:px-8">
        <In><h2 className="text-[52px] leading-none sm:text-[68px]" style={serif}>The usual suspects</h2></In>
        <div className="mt-10 grid gap-x-12 md:grid-cols-2">
          {[["Margherita", "San Marzano-style tomato, fior di latte, basil, olive oil", 16], ["Diavola", "Calabrian salami, chilli, smoked mozzarella", 19], ["Funghi Bianca", "No tomato. Wild mushrooms, garlic cream, thyme", 20], ["The Hot Honey", "Salami, mozzarella, Mike's hot honey, pecorino", 21], ["Marinara", "Tomato, garlic, oregano. Vegan, and our favourite", 13], ["Seasonal", "December: delicata squash, sage, brown butter", 22]].map(([n, d, p], i) => (
            <In key={n} d={(i % 2) * 0.05}><div className="flex items-baseline gap-4 border-t py-5" style={{ borderColor: C.line }}><div className="flex-1"><p className="text-[28px] leading-none" style={serif}>{n}</p><p className="mt-2 text-[14px]" style={{ color: C.mute }}>{d}</p></div><p className="text-[22px]" style={{ ...serif, color: C.tomato }}>${p}</p></div></In>
          ))}
        </div>
        <p className="mt-6 text-[14px]" style={{ color: C.mute }}>Gluten-free base +$3, made in a separate area. Not suitable for coeliacs — it&rsquo;s the same oven.</p>
      </section>

      <section id="dough" className="py-20" style={{ background: C.basil, color: C.flour }}>
        <div className="mx-auto grid max-w-[1240px] gap-8 px-5 sm:px-8 md:grid-cols-4">
          {[["Day 1, 4 pm", "Flour, water, salt, a pinch of yeast. Mixed by hand."], ["Day 1–2", "Cold rest in the walk-in at 39 °F for 44 hours."], ["Day 3, 11 am", "Balled and left to rise at room temperature."], ["90 seconds", "At 900 °F. Leopard spots on the crust or it goes in the bin."]].map(([t, d], i) => <In key={t} d={i * 0.06}><p className="text-[34px] leading-none" style={serif}>{t}</p><p className="mt-3 text-[15px] opacity-80">{d}</p></In>)}
        </div>
      </section>

      <section id="visit" className="mx-auto grid max-w-[1240px] gap-10 px-5 py-20 sm:px-8 md:grid-cols-3">
        <Unmask src={img("1604382354936-07c5d9983bd3", 900)} alt="The wood oven" className="aspect-[4/5] rounded-[18px] md:col-span-1" />
        <div className="md:col-span-2 md:pl-6">
          <h2 className="text-[52px] leading-none sm:text-[68px]" style={serif}>Come hungry</h2>
          <p className="mt-6 text-[18px] leading-relaxed">3010 University Ave, San Diego CA 92104<br />Tue–Sun 4 pm – 10 pm · lunch Sat & Sun from noon</p>
          <p className="mt-4 text-[15px]" style={{ color: C.mute }}>No reservations for under six. The wait is rarely more than 20 minutes and the bar next door will text you.</p>
          <p className="mt-10 text-[13px]" style={{ color: C.mute }}>(619) 284-7710 · ciao@fornorosso.com · Concept project by Muhammad Bilal</p>
        </div>
      </section>
      <BackPill slug={site.slug} />
    </div>
  );
}
