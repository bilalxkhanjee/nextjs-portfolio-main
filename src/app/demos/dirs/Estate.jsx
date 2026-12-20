"use client";
import { useMemo, useState } from "react";
import { img } from "../../work/data/photos";
import { Icon, BookingForm } from "../parts";
import { content } from "../content";
import { Scene3D } from "../three";
import { Up, Words, Reveal, Parallax, Count, Fold, Magnetic, Progress, motion, AnimatePresence, ease } from "../motion";

// Property: 3D terrain hero with search, pulsing map, filterable listings, preview drawer, mortgage calculator.
export default function Estate({ site, v = 0 }) {
  const c = content(site);
  const list = site.listings || c.offers.map((o) => ({ t: o.t, type: o.cat || "Buy", price: o.p || "", meta: o.d, loc: site.city, img: o.img }));
  const types = ["All", ...new Set(list.map((l) => l.type))];
  const [type, setType] = useState("All");
  const [open, setOpen] = useState(null);
  const [hover, setHover] = useState(null);
  const shown = list.filter((l) => type === "All" || l.type === type);
  const pins = useMemo(() => list.map((_, i) => ({ x: 14 + ((i * 37) % 72), y: 18 + ((i * 53) % 62) })), [list]);

  return (
    <div id="top" className="relative overflow-x-clip">
      <Progress />
      <header className="absolute inset-x-0 top-0 z-40 text-white">
        <div className="dwrap flex h-20 items-center justify-between">
          <a href="#top" className="dh text-2xl">{site.name}</a>
          <nav className="hidden gap-8 text-sm md:flex"><a href="#homes">Homes</a><a href="#map">Map</a><a href="#calc">Mortgage</a><a href="#visit">Book a viewing</a></nav>
          <a href="#visit" className="rounded-full border border-white/40 px-5 py-2 text-sm backdrop-blur">{site.cta}</a>
        </div>
      </header>

      {/* hero: live terrain behind photo */}
      <section className="relative isolate flex min-h-[100svh] items-end overflow-hidden pb-16 pt-32 text-white" style={{ background: "#0B0D10" }}>
        {v === 0 ? (
          <Scene3D kind="waves" colors={["#F3E6CF", "#5B7A8C"]} className="pointer-events-none absolute inset-0 -z-10 opacity-90" />
        ) : (
          <div className="absolute inset-0 -z-10"><Parallax amount={120} className="h-full"><img src={img(c.pic(0), 2000)} alt="" className="h-[120%] w-full object-cover opacity-70" /></Parallax></div>
        )}
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/80 via-black/20 to-black/40" />
        <div className="dwrap w-full">
          <Up><p className="text-sm uppercase tracking-[0.3em] text-white/70">{site.hero.eyebrow}</p></Up>
          <Words as="h1" inView={false} d={0.2} text={site.hero.title} className="dh mt-5 block max-w-5xl text-[13vw] leading-[0.95] sm:text-7xl lg:text-8xl" />
          <Up d={0.6}><p className="mt-6 max-w-xl text-lg text-white/75">{site.hero.text}</p></Up>
          <Up d={0.8} className="mt-10">
            <div className="flex max-w-3xl flex-col gap-2 rounded-[20px] border border-white/15 bg-white/10 p-2 backdrop-blur-xl sm:flex-row">
              <div className="flex gap-1 rounded-2xl bg-black/30 p-1">
                {types.map((t) => (
                  <button key={t} type="button" onClick={() => setType(t)} className="relative rounded-xl px-4 py-2.5 text-sm font-semibold">
                    {type === t && <motion.span layoutId={`t-${site.slug}`} className="absolute inset-0 rounded-xl bg-white" transition={{ type: "spring", stiffness: 400, damping: 32 }} />}
                    <span className={`relative ${type === t ? "text-black" : ""}`}>{t}</span>
                  </button>
                ))}
              </div>
              <label className="flex flex-1 items-center gap-3 px-4 text-white/70"><Icon n="pin" className="h-5 w-5" /><input aria-label="Area" placeholder={`Search ${site.city.split(",")[0]} areas`} className="w-full bg-transparent py-3 text-white placeholder:text-white/50 focus:outline-none" /></label>
              <a href="#homes" className="rounded-2xl bg-white px-7 py-3.5 text-center font-semibold text-black">Search {shown.length} homes</a>
            </div>
          </Up>
        </div>
      </section>

      {/* listings */}
      <section id="homes" className="dwrap py-24">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <Words as="h2" text="Homes on the market" className="dh block text-5xl sm:text-6xl" />
          <div className="flex gap-2">{types.map((t) => <button key={t} type="button" onClick={() => setType(t)} className={`rounded-full border px-5 py-2 text-sm transition ${type === t ? "border-transparent" : "dline"}`} style={type === t ? { background: "var(--ink)", color: "var(--bg)" } : {}}>{t}</button>)}</div>
        </div>
        <motion.div layout className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {shown.map((l) => (
              <motion.button layout key={l.t} type="button" onClick={() => setOpen(l)} onMouseEnter={() => setHover(l.t)} onMouseLeave={() => setHover(null)} initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.94 }} transition={{ duration: 0.45, ease }} className="group text-left">
                <div className="relative aspect-[4/3] overflow-hidden rounded-[var(--r)]">
                  <img src={img(l.img, 900)} alt={l.t} className="h-full w-full object-cover transition duration-[1.2s] group-hover:scale-110" />
                  <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-black backdrop-blur">{l.type}</span>
                  <span className="absolute bottom-4 right-4 grid h-11 w-11 translate-y-3 place-items-center rounded-full bg-white text-black opacity-0 transition group-hover:translate-y-0 group-hover:opacity-100"><Icon n="arrow" className="h-4 w-4" /></span>
                </div>
                <div className="mt-4 flex items-start justify-between gap-4"><div><h3 className="dh text-2xl">{l.t}</h3><p className="mt-1 text-sm dmut">{l.loc} · {l.meta}</p></div><p className="whitespace-nowrap font-semibold">{l.price}</p></div>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>
      </section>

      {/* map */}
      <section id="map" className="py-24" style={{ background: "var(--sf)" }}>
        <div className="dwrap grid items-center gap-12 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <Words as="h2" text="Every listing, on one map" className="dh block text-5xl" />
            <p className="mt-5 max-w-md dmut">Hover a home to find it on the map. Tap a pin to see the details.</p>
            <ul className="mt-8 grid gap-2">
              {list.slice(0, 5).map((l) => <li key={l.t}><button type="button" onMouseEnter={() => setHover(l.t)} onMouseLeave={() => setHover(null)} onClick={() => setOpen(l)} className={`flex w-full items-center justify-between rounded-xl px-4 py-3 text-left transition ${hover === l.t ? "shadow-lg" : ""}`} style={hover === l.t ? { background: "var(--bg)" } : {}}><span>{l.t} <span className="text-sm dmut">· {l.loc}</span></span><span className="text-sm font-semibold">{l.price}</span></button></li>)}
            </ul>
          </div>
          <Up className="relative aspect-[4/3] overflow-hidden rounded-[calc(var(--r)*2)]" >
            <svg viewBox="0 0 400 300" className="absolute inset-0 h-full w-full" aria-hidden="true" style={{ background: "color-mix(in srgb, var(--ink) 6%, var(--bg))" }}>
              {Array.from({ length: 14 }).map((_, i) => <motion.path key={i} d={`M${-20 + i * 32} 0 C ${40 + i * 30} 90, ${-10 + i * 28} 200, ${30 + i * 30} 300`} fill="none" stroke="currentColor" strokeOpacity=".08" strokeWidth="6" initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 1.6, delay: i * 0.05 }} />)}
              {Array.from({ length: 9 }).map((_, i) => <motion.path key={`h${i}`} d={`M0 ${20 + i * 34} C 120 ${i * 34}, 260 ${50 + i * 30}, 400 ${10 + i * 34}`} fill="none" stroke="currentColor" strokeOpacity=".06" strokeWidth="3" initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 1.8, delay: 0.3 + i * 0.05 }} />)}
              <path d="M260 0 C 300 80, 250 160, 330 300" fill="none" stroke="var(--alt, #7DD3FC)" strokeOpacity=".35" strokeWidth="14" />
            </svg>
            {list.map((l, i) => (
              <button key={l.t} type="button" onClick={() => setOpen(l)} onMouseEnter={() => setHover(l.t)} onMouseLeave={() => setHover(null)} className="absolute -translate-x-1/2 -translate-y-full" style={{ left: `${pins[i].x}%`, top: `${pins[i].y}%` }} aria-label={l.t}>
                <motion.span initial={{ y: -30, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} viewport={{ once: true }} transition={{ type: "spring", delay: 0.6 + i * 0.12 }} className="relative block">
                  <span className={`block whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-bold shadow-lg transition ${hover === l.t ? "scale-110" : ""}`} style={hover === l.t ? { background: "var(--ac)", color: "var(--on)" } : { background: "var(--bg)", color: "var(--ink)" }}>{l.price.replace(",000,000", "M").replace(/,\d{3}(?=\/mo|$)/, "k")}</span>
                  <span className="absolute left-1/2 top-full h-3 w-3 -translate-x-1/2 animate-ping rounded-full" style={{ background: "var(--ac)" }} />
                </motion.span>
              </button>
            ))}
          </Up>
        </div>
      </section>

      {/* story + stats */}
      <section className="dwrap grid items-center gap-12 py-24 lg:grid-cols-2">
        <Reveal id={c.pic(2)} className="aspect-[4/5] rounded-[var(--r)]" from="left" />
        <div>
          <Words as="h2" text={`Why sellers choose ${site.name}`} className="dh block text-5xl" />
          <p className="mt-6 text-lg dmut">{c.story}</p>
          <div className="mt-10 grid grid-cols-3 gap-6 border-t dline pt-8">{c.stats.map(([n, l]) => <div key={l}><p className="dh text-4xl"><Count value={n} /></p><p className="mt-1 text-sm dmut">{l}</p></div>)}</div>
        </div>
      </section>

      <Calculator />

      {c.faqs.length > 0 && <section className="dwrap max-w-3xl py-20"><h2 className="dh text-5xl">Questions</h2><div className="mt-8 divide-y border-y dline">{c.faqs.map(([q, a]) => <Fold key={q} q={q} a={a} />)}</div></section>}

      <section id="visit" className="dwrap grid gap-12 py-24 lg:grid-cols-2">
        <div><Words as="h2" text="See it in person" className="dh block text-6xl" /><p className="mt-5 max-w-md dmut">Pick a home and a time. An agent confirms within the hour.</p></div>
        <BookingForm site={site} title={site.cta} />
      </section>
      <footer className="border-t dline py-10 pb-24 text-sm dmut"><div className="dwrap flex flex-wrap justify-between gap-4"><span className="dh text-xl" style={{ color: "var(--ink)" }}>{site.name}</span><span>{site.city} · Concept site by Muhammad Bilal</span></div></footer>

      {/* drawer */}
      <AnimatePresence>
        {open && (
          <motion.div className="fixed inset-0 z-[60] flex justify-end bg-black/50 backdrop-blur-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(null)}>
            <motion.aside role="dialog" aria-label={open.t} className="h-full w-full max-w-lg overflow-y-auto p-6" style={{ background: "var(--bg)" }} initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }} transition={{ duration: 0.5, ease }} onClick={(e) => e.stopPropagation()}>
              <button type="button" onClick={() => setOpen(null)} className="ml-auto grid h-10 w-10 place-items-center rounded-full border dline" aria-label="Close">✕</button>
              <img src={img(open.img, 1200)} alt={open.t} className="mt-4 aspect-[4/3] w-full rounded-[var(--r)] object-cover" />
              <p className="mt-6 text-sm dmut">{open.type} · {open.loc}</p>
              <h3 className="dh mt-2 text-4xl">{open.t}</h3>
              <p className="mt-2 text-2xl font-semibold">{open.price}</p>
              <div className="mt-6 grid grid-cols-3 gap-3 text-center">{open.meta.split("·").map((m) => <div key={m} className="rounded-xl border dline p-3 text-sm">{m.trim()}</div>)}</div>
              <p className="mt-6 dmut">Light-filled rooms, a private garden and a quiet street close to the best of {open.loc}. Full floor plan and photo tour on request.</p>
              <a href="#visit" onClick={() => setOpen(null)} className="dbtn mt-8 w-full justify-center">{site.cta}</a>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function Calculator() {
  const [price, setPrice] = useState(850000);
  const [down, setDown] = useState(20);
  const [years, setYears] = useState(30);
  const rate = 6.4 / 100 / 12, n = years * 12, loan = price * (1 - down / 100);
  const pay = Math.round((loan * rate) / (1 - Math.pow(1 + rate, -n)));
  const R = ({ label, value, set, min, max, step, fmt }) => (
    <label className="block"><span className="flex justify-between text-sm"><span className="dmut">{label}</span><span className="font-semibold">{fmt(value)}</span></span>
      <input type="range" min={min} max={max} step={step} value={value} onChange={(e) => set(+e.target.value)} className="mt-3 w-full accent-white" /></label>
  );
  return (
    <section id="calc" className="py-24" style={{ background: "var(--ink)", color: "var(--bg)" }}>
      <div className="dwrap grid items-center gap-12 lg:grid-cols-2">
        <div>
          <Words as="h2" text="What would it cost per month?" className="dh block text-5xl sm:text-6xl" />
          <div className="mt-10 grid gap-8">
            <R label="Home price" value={price} set={setPrice} min={200000} max={5000000} step={10000} fmt={(x) => `$${x.toLocaleString()}`} />
            <R label="Deposit" value={down} set={setDown} min={5} max={60} step={1} fmt={(x) => `${x}%`} />
            <R label="Term" value={years} set={setYears} min={10} max={35} step={5} fmt={(x) => `${x} years`} />
          </div>
        </div>
        <div className="rounded-[calc(var(--r)*2)] border border-white/10 p-10 text-center">
          <p className="opacity-60">Estimated monthly payment</p>
          <AnimatePresence mode="popLayout"><motion.p key={pay} initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="dh mt-4 text-7xl">${pay.toLocaleString()}</motion.p></AnimatePresence>
          <div className="mx-auto mt-8 h-3 max-w-sm overflow-hidden rounded-full bg-white/10"><motion.div className="h-full rounded-full" style={{ background: "var(--bg)" }} animate={{ width: `${Math.min(100, (pay / 30000) * 100)}%` }} transition={{ type: "spring", stiffness: 120, damping: 20 }} /></div>
          <p className="mt-4 text-sm opacity-50">At 6.4% fixed. Example only, not a mortgage offer.</p>
          <Magnetic className="mt-8 inline-block"><a href="#visit" className="inline-flex rounded-full px-7 py-4 font-semibold" style={{ background: "var(--bg)", color: "var(--ink)" }}>Talk to an agent</a></Magnetic>
        </div>
      </div>
    </section>
  );
}
