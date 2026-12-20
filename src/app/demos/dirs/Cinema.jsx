"use client";
import { useEffect, useState } from "react";
import { img } from "../../work/data/photos";
import { Icon, BookingForm } from "../parts";
import { content } from "../content";
import { Up, Words, Reveal, KenBurns, Count, Magnetic, DragRow, Story, Fold, ScrollText, Parallax, Progress, motion, AnimatePresence, ease } from "../motion";

// Cinematic: full-screen photo hero, glass details, scroll-lit statement, scroll story, gallery, quote slider.
export default function Cinema({ site, v = 0 }) {
  const c = content(site);
  const [menu, setMenu] = useState(false);
  const up = site.theme.upper ? "uppercase" : "";
  const heroImg = c.pic(0);
  const links = ["Experience", "Services", "Gallery", "Reviews"];
  const split = v === 3;

  return (
    <div id="top" className="relative">
      <Progress />
      {/* glass nav */}
      <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-5">
        <div className={`mx-auto flex h-14 max-w-[1400px] items-center justify-between rounded-full px-5 sm:h-16 sm:px-7 ${split ? "border dline backdrop-blur-xl" : "border border-white/20 text-white backdrop-blur-xl"}`} style={{ background: split ? "color-mix(in srgb, var(--bg) 75%, transparent)" : "rgba(15,15,15,.28)" }}>
          <a href="#top" className={`dh text-lg sm:text-xl ${up}`}>{site.name}</a>
          <nav className="hidden items-center gap-8 text-sm md:flex">{links.map((l) => <a key={l} href={`#${l.toLowerCase()}`} className="opacity-80 transition hover:opacity-100">{l}</a>)}</nav>
          <div className="flex items-center gap-2">
            <a href="#book" className="hidden rounded-full px-5 py-2.5 text-sm font-semibold sm:inline-block" style={{ background: split ? "var(--ac)" : "#fff", color: split ? "var(--on)" : "#111" }}>{site.cta}</a>
            <button type="button" onClick={() => setMenu(true)} aria-label="Open menu" className="grid h-10 w-10 place-items-center rounded-full md:hidden"><Icon n="menu" /></button>
          </div>
        </div>
      </header>
      <AnimatePresence>
        {menu && (
          <motion.div className="fixed inset-0 z-[60] flex flex-col bg-[var(--ink)] p-6 text-[var(--bg)]" initial={{ clipPath: "circle(0% at 92% 6%)" }} animate={{ clipPath: "circle(150% at 92% 6%)" }} exit={{ clipPath: "circle(0% at 92% 6%)" }} transition={{ duration: 0.6, ease }}>
            <button type="button" onClick={() => setMenu(false)} aria-label="Close menu" className="ml-auto grid h-11 w-11 place-items-center rounded-full border border-white/20"><Icon n="x" /></button>
            <nav className="mt-10 grid gap-3">{[...links, "Book"].map((l, i) => <motion.a key={l} href={`#${l.toLowerCase()}`} onClick={() => setMenu(false)} className={`dh text-5xl ${up}`} initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.15 + i * 0.06 }}>{l}</motion.a>)}</nav>
            <p className="mt-auto text-sm opacity-60">{site.contact.phone} · {site.city}</p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* hero */}
      {split ? (
        <section className="grid min-h-screen gap-6 px-3 pb-3 pt-24 sm:px-5 md:grid-cols-[1fr_1.35fr]">
          <div className="flex flex-col justify-end px-2 pb-6 sm:px-6">
            <Up><span className="dpill">{site.hero.eyebrow}</span></Up>
            <Words as="h1" inView={false} d={0.2} text={site.hero.title} className={`dh mt-6 block text-[13vw] leading-[0.95] md:text-[5.2vw] ${up}`} />
            <Up d={0.6}><p className="mt-6 max-w-md text-lg dmut">{site.hero.text}</p></Up>
            <Up d={0.75} className="mt-8 flex flex-wrap items-center gap-4"><Magnetic><a href="#book" className="dbtn !rounded-full !px-7 !py-4">{site.cta} <Icon n="arrow" className="h-4 w-4" /></a></Magnetic><Rating c={c} /></Up>
          </div>
          <div className="relative min-h-[60vh] overflow-hidden rounded-[28px]">
            <KenBurns id={heroImg} className="absolute inset-0" alt={site.name} />
            <Detail site={site} c={c} className="absolute right-5 top-5" />
          </div>
        </section>
      ) : (
        <section className="p-2 sm:p-3">
          <div className="relative h-[calc(100svh-16px)] min-h-[620px] overflow-hidden rounded-[22px] text-white sm:rounded-[30px]">
            <KenBurns id={heroImg} className="absolute inset-0" alt={site.name} />
            <div className="absolute inset-0" style={{ background: v === 2 ? "linear-gradient(180deg,rgba(0,0,0,.35),rgba(0,0,0,.15) 40%,rgba(0,0,0,.85))" : "linear-gradient(180deg,rgba(0,0,0,.25),transparent 35%,rgba(0,0,0,.7))" }} />
            <Detail site={site} c={c} className={`absolute ${v === 1 ? "right-6 top-28 sm:right-12" : "left-6 top-28 sm:left-12 sm:top-32"}`} />
            {v === 1 ? (
              <div className="absolute inset-x-0 bottom-10 px-6 text-center sm:bottom-14">
                <Up><span className="inline-block rounded-full border border-white/30 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] backdrop-blur">{site.hero.eyebrow}</span></Up>
                <Words as="h1" inView={false} d={0.25} text={site.hero.title} className={`dh mx-auto mt-6 block max-w-5xl text-[12vw] leading-[0.95] md:text-[6.4vw] ${up}`} />
                <Up d={0.7} className="mt-8 flex flex-wrap items-center justify-center gap-4"><Magnetic><a href="#book" className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-4 font-semibold text-black">{site.cta} <Icon n="arrow" className="h-4 w-4" /></a></Magnetic><Rating c={c} light /></Up>
              </div>
            ) : v === 2 ? (
              <div className="absolute inset-x-0 bottom-0 px-4 sm:px-8">
                <div className="flex flex-wrap items-end justify-between gap-6 pb-4">
                  <Up d={0.3}><p className="max-w-sm text-white/80">{site.hero.text}</p></Up>
                  <Up d={0.45}><Magnetic><a href="#book" className="inline-flex items-center gap-2 rounded-full bg-[var(--ac)] px-7 py-4 font-semibold text-[var(--on)]">{site.cta} <Icon n="arrow" className="h-4 w-4" /></a></Magnetic></Up>
                </div>
                <h1 className="dh -mb-[0.16em] whitespace-nowrap text-[17vw] uppercase leading-[0.85]"><Words inView={false} d={0.1} text={site.name} /></h1>
              </div>
            ) : (
              <div className={`absolute inset-x-0 bottom-0 grid items-end gap-8 p-6 sm:p-12 lg:grid-cols-[1.6fr_1fr] ${v === 4 ? "lg:top-28 lg:bottom-auto" : ""}`}>
                <div>
                  <Up><p className="text-xs font-semibold uppercase tracking-[0.25em] text-white/75">{site.hero.eyebrow}</p></Up>
                  <Words as="h1" inView={false} d={0.2} text={site.hero.title} className={`dh mt-4 block text-[11vw] leading-[0.95] md:text-[5.6vw] ${up}`} />
                </div>
                <Up d={0.6} className="lg:justify-self-end">
                  <p className="max-w-sm text-white/80">{site.hero.text}</p>
                  <div className="mt-6 flex flex-wrap items-center gap-4"><Magnetic><a href="#book" className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-4 font-semibold text-black">{site.cta} <Icon n="arrow" className="h-4 w-4" /></a></Magnetic><Rating c={c} light /></div>
                </Up>
              </div>
            )}
            {v === 4 && (
              <div className="absolute inset-x-4 bottom-4 hidden grid-cols-3 divide-x divide-white/20 rounded-2xl border border-white/20 bg-white/10 p-5 backdrop-blur-xl lg:grid">
                {c.stats.map(([n, l]) => <div key={l} className="px-6"><p className="dh text-4xl"><Count value={n} /></p><p className="text-sm text-white/70">{l}</p></div>)}
              </div>
            )}
          </div>
        </section>
      )}

      {/* statement that lights up as you scroll */}
      <section id="experience" className="dwrap py-28 sm:py-40">
        <p className="text-xs font-semibold uppercase tracking-[0.25em] dac">{site.type} · {site.city}</p>
        <ScrollText text={c.story} className={`dh mt-6 max-w-5xl text-[8vw] leading-[1.08] md:text-[3.6vw] ${up}`} />
        <div className="mt-16 grid gap-6 sm:grid-cols-3">
          {c.stats.map(([n, l], i) => (
            <Up key={l} d={i * 0.1} className="border-t dline pt-6">
              <p className="dh text-5xl sm:text-6xl"><Count value={n} /></p>
              <p className="mt-2 dmut">{l}</p>
            </Up>
          ))}
        </div>
      </section>

      {/* scroll story */}
      <section className="dwrap pb-24">
        <Story steps={c.steps.map((s, i) => ({ t: s, img: c.pic(i + 1) }))} side={v % 2 ? "left" : "right"} renderStep={(s, i, active) => (
          <div className="transition-opacity duration-500" style={{ opacity: active ? 1 : 0.35 }}>
            <p className="dh text-7xl dac sm:text-8xl">{String(i + 1).padStart(2, "0")}</p>
            <h3 className={`dh mt-4 text-4xl sm:text-5xl ${up}`}>{s.t}</h3>
            <p className="mt-4 text-sm font-semibold uppercase tracking-[0.2em] dmut">Step {i + 1} of {c.steps.length}</p>
            <div className="mt-6 aspect-[4/3] overflow-hidden rounded-[var(--r)] md:hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={img(s.img, 900)} alt="" className="h-full w-full object-cover" loading="lazy" />
            </div>
          </div>
        )} />
      </section>

      {/* services */}
      <section id="services" className="py-24" style={{ background: "var(--sf)" }}>
        <div className="dwrap">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <Words as="h2" text="What we do best" className={`dh block text-5xl sm:text-7xl ${up}`} />
            <Up><p className="max-w-sm dmut">{site.hero.text}</p></Up>
          </div>
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {c.offers.slice(0, 6).map((o, i) => (
              <Up key={o.t} d={(i % 3) * 0.08}>
                <a href="#book" className="group relative block aspect-[4/5] overflow-hidden rounded-[var(--r)] text-white">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={img(o.img, 900)} alt={o.t} loading="lazy" className="absolute inset-0 h-full w-full object-cover transition duration-[1.2s] group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
                  <span className="absolute left-5 top-5 rounded-full border border-white/30 px-3 py-1 text-xs backdrop-blur">{String(i + 1).padStart(2, "0")}</span>
                  <div className="absolute inset-x-5 bottom-5">
                    <p className={`dh text-3xl ${up}`}>{o.t}</p>
                    <p className="mt-2 max-h-0 overflow-hidden text-sm text-white/80 opacity-0 transition-all duration-500 group-hover:max-h-24 group-hover:opacity-100">{o.d}</p>
                    {o.p && <p className="mt-3 inline-flex rounded-full bg-white/15 px-3 py-1 text-sm font-semibold backdrop-blur">{o.p}</p>}
                  </div>
                </a>
              </Up>
            ))}
          </div>
        </div>
      </section>

      {/* gallery */}
      <section id="gallery" className="py-24">
        <div className="dwrap">
          <div className="flex items-end justify-between gap-6"><Words as="h2" text="Inside the space" className={`dh block text-5xl sm:text-7xl ${up}`} /></div>
          <DragRow className="mt-6" itemClass="w-[80%] sm:w-[48%] lg:w-[38%]" label="Photo gallery">
            {c.pool.slice(0, 8).map((id, i) => (
              <figure key={id}>
                <Reveal id={id} w={1100} className={`rounded-[var(--r)] ${i % 2 ? "aspect-[3/4]" : "aspect-[4/5]"}`} alt={`${site.name} photo ${i + 1}`} />
                <figcaption className="mt-3 text-sm dmut">{String(i + 1).padStart(2, "0")} — {c.offers[i % c.offers.length]?.t}</figcaption>
              </figure>
            ))}
          </DragRow>
        </div>
      </section>

      {/* reviews */}
      <Quotes site={site} c={c} up={up} />

      {/* faq */}
      {c.faqs.length > 0 && (
        <section className="dwrap grid gap-10 py-24 md:grid-cols-[1fr_1.5fr]">
          <Words as="h2" text="Good questions" className={`dh block text-5xl sm:text-6xl ${up}`} />
          <div className="divide-y dline border-y">{c.faqs.map(([q, a]) => <Fold key={q} q={q} a={a} />)}</div>
        </section>
      )}

      {/* booking */}
      <section id="book" className="p-2 sm:p-3">
        <div className="relative overflow-hidden rounded-[22px] px-5 py-24 sm:rounded-[30px] sm:px-12">
          <Parallax amount={60} className="absolute -inset-y-20 inset-x-0"><img src={img(c.pic(2), 2000)} alt="" className="h-full w-full object-cover" loading="lazy" /></Parallax>
          <div className="absolute inset-0 bg-black/55" />
          <div className="relative mx-auto grid max-w-[1200px] items-center gap-10 text-white lg:grid-cols-2">
            <div>
              <Words as="h2" text={`${site.cta}.`} className={`dh block text-6xl sm:text-8xl ${up}`} />
              <p className="mt-6 max-w-md text-white/80">{site.contact.hours} · {site.contact.phone}</p>
            </div>
            <Up className="rounded-[24px] border border-white/20 bg-white/90 p-6 text-[var(--ink)] backdrop-blur-xl sm:p-8"><BookingForm site={site} fields={["name", "phone", "date", "note"]} /></Up>
          </div>
        </div>
      </section>

      <footer className="dwrap pb-28 pt-16">
        <p className={`dh text-[15vw] leading-[0.85] md:text-[11vw] ${up}`}>{site.name}</p>
        <div className="mt-8 flex flex-wrap justify-between gap-4 border-t dline pt-6 text-sm dmut"><span>{site.type} · {site.city}</span><span>{site.contact.phone}</span><span>© 2026 · Concept site by Muhammad Bilal · Photos: Unsplash</span></div>
      </footer>
    </div>
  );
}

function Rating({ c, light = false }) {
  const n = c.stats.find(([v]) => /\d/.test(v))?.[0] || "4.9★";
  return (
    <div className={`flex items-center gap-3 ${light ? "text-white" : ""}`}>
      <div className="flex -space-x-2">
        {["#F4B183", "#9CC5A1", "#A3B8E8"].map((col, i) => <span key={i} className="grid h-9 w-9 place-items-center rounded-full border-2 text-xs font-bold text-black" style={{ background: col, borderColor: light ? "rgba(255,255,255,.8)" : "var(--bg)" }}>{["M", "D", "S"][i]}</span>)}
      </div>
      <div className="leading-tight"><p className="text-sm font-semibold">★★★★★</p><p className={`text-xs ${light ? "text-white/70" : "dmut"}`}>Loved by our customers</p></div>
    </div>
  );
}

// Glass detail card with a leader line pointing into the photo
function Detail({ site, c, className = "" }) {
  const o = c.offers[0];
  return (
    <motion.div className={`hidden md:block ${className}`} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1, duration: 0.8, ease }}>
      <div className="relative w-64 rounded-2xl border border-white/30 bg-white/15 p-4 text-white backdrop-blur-xl">
        <div className="flex items-center gap-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={img(o.img, 200)} alt="" className="h-14 w-14 rounded-xl object-cover" />
          <div><p className="text-sm font-semibold leading-tight">{o.t}</p>{o.p && <p className="mt-1 text-xs text-white/75">{o.p}</p>}</div>
        </div>
        <svg className="absolute -bottom-24 left-1/2 h-24 w-24 overflow-visible" viewBox="0 0 100 100" aria-hidden="true">
          <motion.path d="M0 0 L60 90" stroke="white" strokeWidth="1.5" fill="none" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 1.6, duration: 0.8 }} />
          <motion.circle cx="60" cy="90" r="6" fill="white" initial={{ scale: 0 }} animate={{ scale: [0, 1.4, 1] }} transition={{ delay: 2.3, duration: 0.6 }} />
          <circle cx="60" cy="90" r="14" fill="none" stroke="white" strokeOpacity=".5"><animate attributeName="r" from="6" to="22" dur="1.8s" repeatCount="indefinite" /><animate attributeName="stroke-opacity" from=".7" to="0" dur="1.8s" repeatCount="indefinite" /></circle>
        </svg>
      </div>
      <span className="sr-only">{site.name}</span>
    </motion.div>
  );
}

function Quotes({ site, c, up }) {
  const [i, setI] = useState(0);
  useEffect(() => { const t = setInterval(() => setI((x) => (x + 1) % c.quotes.length), 5500); return () => clearInterval(t); }, [c.quotes.length]);
  const q = c.quotes[i];
  return (
    <section id="reviews" className="py-24" style={{ background: "var(--ink)", color: "var(--bg)" }}>
      <div className="dwrap text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.25em] opacity-60">Kind words</p>
        <div className="relative mx-auto mt-8 min-h-[220px] max-w-4xl">
          <AnimatePresence mode="wait">
            <motion.blockquote key={i} initial={{ opacity: 0, y: 24, filter: "blur(6px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} exit={{ opacity: 0, y: -24 }} transition={{ duration: 0.7, ease }} className={`dh text-3xl leading-tight sm:text-5xl ${up}`}>
              &ldquo;{q.q}&rdquo;
              <footer className="mt-8 text-base font-normal opacity-70" style={{ fontFamily: "var(--bf)" }}>{q.n} · {q.r}</footer>
            </motion.blockquote>
          </AnimatePresence>
        </div>
        <div className="mt-6 flex justify-center gap-2">{c.quotes.map((_, k) => <button key={k} type="button" aria-label={`Review ${k + 1}`} onClick={() => setI(k)} className="h-2 rounded-full transition-all" style={{ width: k === i ? 32 : 8, background: "currentColor", opacity: k === i ? 1 : 0.35 }} />)}</div>
        <p className="mt-8 text-xs opacity-50">Sample reviews for this concept design.</p>
      </div>
    </section>
  );
}
