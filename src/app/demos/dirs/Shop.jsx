"use client";
import { useEffect, useRef, useState } from "react";
import { img } from "../../work/data/photos";
import { Icon } from "../parts";
import { content } from "../content";
import { Scene3D } from "../three";
import { Up, Words, Reveal, VMarquee, DragRow, Fold, Magnetic, Progress, motion, AnimatePresence, useScroll, useTransform, ease } from "../motion";

const SWATCHES = [
  [["Sand", "#C9A27E", "#F3EDE4"], ["Clay", "#B4532A", "#F6E9E1"], ["Forest", "#2F5D45", "#E7EFE9"]],
  [["Dew", "#6CA8A0", "#EAF4F2"], ["Rose", "#D77A8C", "#F9ECEF"], ["Citrus", "#E2A33B", "#FBF2E2"]],
  [["Roast", "#7A4A2B", "#F1E8E1"], ["Ember", "#C2410C", "#F8E8DF"], ["Night", "#1F2937", "#E8EAEE"]],
];

// Storefront: re-theming variant switch + 3D orb, hotspots, shelf, sticky add-to-cart, cart drawer.
export default function Shop({ site, v = 0 }) {
  const c = content(site);
  const sw = SWATCHES[v % 3];
  const [k, setK] = useState(0);
  const [cart, setCart] = useState([]);
  const [open, setOpen] = useState(false);
  const [cat, setCat] = useState("All");
  const [bump, setBump] = useState(0);
  const products = (site.products || c.offers.map((o, i) => ({ n: o.t, p: parseInt(String(o.p || "").replace(/\D/g, "")) || 24 + i * 8, cat: o.cat || "Shop", img: o.img }))).map((p, i) => ({ ...p, img: p.img || c.pic(i) }));
  const hero = products[0];
  const cats = ["All", ...new Set(products.map((p) => p.cat))];
  const [name, col, tint] = sw[k];
  const add = (p) => { setCart((x) => [...x, { ...p, col: name }]); setBump((b) => b + 1); };
  const total = cart.reduce((s, p) => s + p.p, 0);
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["end 80%", "end 20%"] });
  const barY = useTransform(scrollYProgress, [0, 1], [120, 0]);
  const orbRef = useRef(null);
  useEffect(() => { document.body.style.overflow = open ? "hidden" : ""; return () => { document.body.style.overflow = ""; }; }, [open]);

  return (
    <motion.div id="top" className="relative overflow-x-clip" animate={{ backgroundColor: tint }} transition={{ duration: 0.7 }} style={{ "--ac": col, "--bg": tint }}>
      <Progress />
      <div className="overflow-hidden py-2 text-sm" style={{ background: "var(--ink)", color: tint }}><VMarquee base={-1}>{[0, 1].map((x) => <span key={x} className="flex gap-12 pr-12">{["Free shipping over $75", "30-day returns", site.hero.eyebrow, "Carbon-neutral delivery"].concat(["Free shipping over $75", "30-day returns"]).map((t, i) => <span key={i}>✦ {t}</span>)}</span>)}</VMarquee></div>
      <header className="sticky top-0 z-40 backdrop-blur-xl" style={{ background: `color-mix(in srgb, ${tint} 80%, transparent)` }}>
        <div className="dwrap flex h-16 items-center justify-between">
          <nav className="hidden gap-6 text-sm md:flex">{cats.slice(1, 4).map((x) => <a key={x} href="#shelf" onClick={() => setCat(x)}>{x}</a>)}</nav>
          <a href="#top" className="dh text-2xl md:absolute md:left-1/2 md:-translate-x-1/2">{site.name}</a>
          <div className="flex items-center gap-4"><Icon n="search" className="hidden h-5 w-5 sm:block" />
            <button type="button" onClick={() => setOpen(true)} className="relative flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold" style={{ background: "var(--ink)", color: tint }} aria-label={`Cart, ${cart.length} items`}>
              <Icon n="cart" className="h-4 w-4" />Cart
              <motion.span key={bump} initial={{ scale: 1.8 }} animate={{ scale: 1 }} className="grid h-5 min-w-5 place-items-center rounded-full px-1 text-xs" style={{ background: col, color: "#fff" }}>{cart.length}</motion.span>
            </button>
          </div>
        </div>
      </header>

      {/* hero */}
      <section ref={heroRef} className="dwrap grid items-center gap-10 pb-16 pt-8 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="relative">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[calc(var(--r)+8px)]">
            <AnimatePresence mode="popLayout">
              <motion.img key={k} src={img(c.pic(k), 1400)} alt={`${hero.n} in ${name}`} className="absolute inset-0 h-full w-full object-cover" initial={{ opacity: 0, scale: 1.08 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.8, ease }} />
            </AnimatePresence>
            <div className="absolute inset-0" style={{ background: `linear-gradient(180deg, transparent 60%, color-mix(in srgb, ${col} 35%, transparent))` }} />
            {[["28%", "30%", "Recycled fibres"], ["62%", "55%", "Hand-finished seams"], ["40%", "78%", "Made to last years"]].map(([x, y, t], i) => <Hotspot key={t} x={x} y={y} t={t} d={0.8 + i * 0.2} />)}
          </div>
          <div ref={orbRef} className="pointer-events-none absolute -right-10 -top-10 h-44 w-44 sm:-right-16 sm:h-64 sm:w-64">
            <Scene3D kind="blob" colors={[col, "#ffffff"]} intensity={0.45} className="h-full w-full" />
          </div>
        </div>
        <div>
          <Up><p className="text-sm uppercase tracking-[0.25em] dmut">{site.hero.eyebrow}</p></Up>
          <Words as="h1" inView={false} d={0.15} text={site.hero.title} className="dh mt-4 block text-5xl leading-[1] sm:text-6xl lg:text-7xl" />
          <Up d={0.5}><p className="mt-5 max-w-md text-lg dmut">{site.hero.text}</p></Up>
          <Up d={0.6} className="mt-8 rounded-[var(--r)] border dline p-6" >
            <div className="flex items-baseline justify-between"><p className="dh text-2xl">{hero.n}</p><p className="text-2xl font-semibold">${hero.p}</p></div>
            <p className="mt-5 text-sm dmut">Colour — <span className="font-semibold" style={{ color: "var(--ink)" }}>{name}</span></p>
            <div className="mt-3 flex gap-3">{sw.map(([n, cc], i) => <button key={n} type="button" onClick={() => setK(i)} aria-label={n} aria-pressed={k === i} className="relative h-11 w-11 rounded-full" style={{ background: cc }}>{k === i && <motion.span layoutId={`sw-${site.slug}`} className="absolute -inset-1.5 rounded-full border-2" style={{ borderColor: "var(--ink)" }} />}</button>)}</div>
            <button type="button" onClick={() => add(hero)} className="mt-6 flex w-full items-center justify-center gap-2 rounded-full py-4 font-semibold text-white transition" style={{ background: col }}><Icon n="plus" className="h-4 w-4" />Add to cart — ${hero.p}</button>
            <p className="mt-4 flex items-center gap-2 text-xs dmut"><Icon n="check" className="h-4 w-4" />In stock · ships in 24 hours</p>
          </Up>
        </div>
      </section>

      {/* shelf */}
      <section id="shelf" className="py-20">
        <div className="dwrap flex flex-wrap items-end justify-between gap-6">
          <Words as="h2" text="The collection" className="dh block text-5xl sm:text-6xl" />
          <div className="flex flex-wrap gap-2">{cats.map((x) => <button key={x} type="button" onClick={() => setCat(x)} className="relative rounded-full px-5 py-2 text-sm">{cat === x && <motion.span layoutId={`cat-${site.slug}`} className="absolute inset-0 rounded-full" style={{ background: "var(--ink)" }} />}<span className="relative" style={cat === x ? { color: tint } : {}}>{x}</span></button>)}</div>
        </div>
        <DragRow className="mt-10" itemClass="w-[72%] sm:w-[40%] lg:w-[24%]">
          {products.filter((p) => cat === "All" || p.cat === cat).map((p, i) => (
            <div key={p.n + i} className="group">
              <div className="relative aspect-[3/4] overflow-hidden rounded-[var(--r)]">
                <img src={img(p.img, 800)} alt={p.n} className="h-full w-full object-cover transition duration-700 group-hover:scale-105" draggable={false} />
                <button type="button" onClick={() => add(p)} className="absolute inset-x-3 bottom-3 translate-y-[120%] rounded-full bg-white/90 py-3 text-sm font-semibold text-black backdrop-blur transition group-hover:translate-y-0 max-md:translate-y-0">Quick add</button>
                {i === 1 && <span className="absolute left-3 top-3 rounded-full px-3 py-1 text-xs font-bold text-white" style={{ background: col }}>Bestseller</span>}
              </div>
              <div className="mt-3 flex justify-between gap-3"><div><p className="font-semibold">{p.n}</p><p className="text-sm dmut">{p.cat}</p></div><p>${p.p}</p></div>
            </div>
          ))}
        </DragRow>
      </section>

      {/* story */}
      <section className="py-24" style={{ background: "var(--ink)", color: tint }}>
        <div className="dwrap grid items-center gap-12 lg:grid-cols-2">
          <Words as="h2" text={site.quote || "Made slowly. Worn for years."} className="dh block text-5xl leading-tight sm:text-6xl" />
          <div><p className="text-lg opacity-75">{c.story}</p><div className="mt-10 grid grid-cols-3 gap-6">{c.stats.map(([n, l]) => <div key={l}><p className="dh text-3xl">{n}</p><p className="text-sm opacity-60">{l}</p></div>)}</div></div>
        </div>
      </section>
      <section className="dwrap grid gap-5 py-24 md:grid-cols-3">
        {[1, 2, 3].map((i) => <Reveal key={i} id={c.pic(i + 2)} className="aspect-[4/5] rounded-[var(--r)]" from={["left", "bottom", "right"][i - 1]} d={i * 0.1} />)}
      </section>
      <section className="dwrap grid gap-6 pb-24 md:grid-cols-2">{c.quotes.slice(0, 2).map((q) => <Up key={q.n}><p className="dh text-3xl leading-snug">&ldquo;{q.q}&rdquo;</p><p className="mt-4 text-sm dmut">{q.n} · verified buyer</p></Up>)}</section>
      {c.faqs.length > 0 && <section className="dwrap max-w-3xl pb-24"><div className="divide-y border-y dline">{c.faqs.map(([q, a]) => <Fold key={q} q={q} a={a} />)}</div></section>}
      <footer className="border-t dline py-12 pb-28"><div className="dwrap flex flex-wrap items-end justify-between gap-6"><p className="dh text-[14vw] leading-none sm:text-8xl">{site.name}</p><p className="text-sm dmut">Concept store by Muhammad Bilal</p></div></footer>

      {/* sticky add-to-cart */}
      <motion.div style={{ y: barY }} className="fixed inset-x-3 bottom-3 z-40 mx-auto flex max-w-3xl items-center gap-4 rounded-full border dline p-2 pl-3 shadow-2xl backdrop-blur-xl sm:inset-x-6" >
        <div className="absolute inset-0 -z-10 rounded-full" style={{ background: `color-mix(in srgb, ${tint} 85%, transparent)` }} />
        <img src={img(c.pic(k), 120)} alt="" className="h-11 w-11 rounded-full object-cover" />
        <p className="flex-1 truncate text-sm"><span className="font-semibold">{hero.n}</span> · {name}</p>
        <button type="button" onClick={() => add(hero)} className="rounded-full px-6 py-3 text-sm font-semibold text-white" style={{ background: col }}>Add · ${hero.p}</button>
      </motion.div>

      {/* cart drawer */}
      <AnimatePresence>
        {open && (
          <motion.div className="fixed inset-0 z-[60] flex justify-end bg-black/40 backdrop-blur-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(false)}>
            <motion.aside role="dialog" aria-label="Cart" className="flex h-full w-full max-w-md flex-col p-6" style={{ background: tint }} initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }} transition={{ duration: 0.5, ease }} onClick={(e) => e.stopPropagation()}>
              <div className="flex items-center justify-between"><p className="dh text-3xl">Your cart</p><button type="button" onClick={() => setOpen(false)} className="grid h-10 w-10 place-items-center rounded-full border dline" aria-label="Close">✕</button></div>
              <div className="mt-4 h-2 overflow-hidden rounded-full bg-black/10"><motion.div className="h-full" style={{ background: col }} animate={{ width: `${Math.min(100, (total / 75) * 100)}%` }} /></div>
              <p className="mt-2 text-xs dmut">{total >= 75 ? "You've unlocked free shipping ✦" : `$${75 - total} away from free shipping`}</p>
              <div className="mt-6 flex-1 space-y-4 overflow-y-auto">
                {cart.length === 0 && <p className="dmut">Nothing here yet.</p>}
                <AnimatePresence>{cart.map((p, i) => <motion.div layout key={i} initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 40 }} className="flex items-center gap-4"><img src={img(p.img, 160)} alt="" className="h-20 w-16 rounded-lg object-cover" /><div className="flex-1"><p className="font-semibold">{p.n}</p><p className="text-sm dmut">{p.col}</p></div><p>${p.p}</p><button type="button" onClick={() => setCart((x) => x.filter((_, j) => j !== i))} className="text-sm dmut" aria-label="Remove">✕</button></motion.div>)}</AnimatePresence>
              </div>
              <button type="button" className="mt-6 rounded-full py-4 font-semibold text-white" style={{ background: col }}>Checkout · ${total}</button>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

function Hotspot({ x, y, t, d }) {
  const [on, setOn] = useState(false);
  return (
    <motion.button type="button" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: d, type: "spring" }} className="absolute" style={{ left: x, top: y }} onMouseEnter={() => setOn(true)} onMouseLeave={() => setOn(false)} onClick={() => setOn(!on)} aria-label={t}>
      <span className="relative grid h-8 w-8 place-items-center rounded-full bg-white text-black shadow-lg"><span className="absolute inset-0 animate-ping rounded-full bg-white/70" /><Icon n="plus" className="relative h-4 w-4" /></span>
      <AnimatePresence>{on && <motion.span initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="absolute left-10 top-0 whitespace-nowrap rounded-full bg-white px-4 py-1.5 text-sm text-black shadow-xl">{t}</motion.span>}</AnimatePresence>
    </motion.button>
  );
}
