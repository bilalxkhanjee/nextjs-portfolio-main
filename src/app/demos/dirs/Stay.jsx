"use client";
import { useEffect, useState } from "react";
import { img } from "../../work/data/photos";
import { Icon, BookingForm } from "../parts";
import { content } from "../content";
import { Scene3D } from "../three";
import { Up, Words, Reveal, HScroll, Count, Fold, Magnetic, Progress, ScrollText, motion, AnimatePresence, ease } from "../motion";

// Stay: slideshow hero with progress bars, floating booking bar, expanding rooms, pinned experiences, 3D calm scene, lightbox.
export default function Stay({ site, v = 0 }) {
  const c = content(site);
  const slides = [0, 1, 2, 3].map((i) => c.pic(i));
  const [s, setS] = useState(0);
  const [paused, setPaused] = useState(false);
  const [room, setRoom] = useState(0);
  const [box, setBox] = useState(null);
  const [guests, setGuests] = useState(2);
  useEffect(() => {
    if (paused) return;
    const t = setTimeout(() => setS((x) => (x + 1) % slides.length), 6000);
    return () => clearTimeout(t);
  }, [s, paused, slides.length]);
  const rooms = c.offers.slice(0, 4);
  const calm = v === 2 ? "blob" : "waves";

  return (
    <div id="top" className="relative overflow-x-clip">
      <Progress />
      <header className="absolute inset-x-0 top-0 z-40 text-white">
        <div className="dwrap flex h-24 items-center justify-between">
          <nav className="hidden gap-8 text-sm md:flex"><a href="#rooms">{v === 1 ? "Trips" : v === 2 ? "Classes" : "Rooms"}</a><a href="#do">Experiences</a><a href="#gallery">Gallery</a></nav>
          <a href="#top" className="dh text-3xl tracking-wide md:absolute md:left-1/2 md:-translate-x-1/2">{site.name}</a>
          <a href="#book" className="rounded-full border border-white/50 px-6 py-2.5 text-sm backdrop-blur transition hover:bg-white hover:text-black">{site.cta}</a>
        </div>
      </header>

      {/* slideshow */}
      <section className="relative h-[100svh] min-h-[640px] overflow-hidden bg-black text-white" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
        <AnimatePresence>
          <motion.div key={s} className="absolute inset-0" initial={{ clipPath: "inset(0 0 0 100%)" }} animate={{ clipPath: "inset(0 0 0 0%)" }} exit={{ opacity: 0.4 }} transition={{ duration: 1.2, ease }}>
            <motion.img src={img(slides[s], 2200)} alt={site.name} className="h-full w-full object-cover" initial={{ scale: 1.15 }} animate={{ scale: 1 }} transition={{ duration: 7, ease: "linear" }} />
          </motion.div>
        </AnimatePresence>
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/70" />
        <div className="dwrap absolute inset-x-0 bottom-36 sm:bottom-40">
          <Up><p className="text-sm uppercase tracking-[0.35em] text-white/75">{site.hero.eyebrow}</p></Up>
          <Words as="h1" inView={false} d={0.2} text={site.hero.title} className="dh mt-5 block max-w-4xl text-[12vw] leading-[0.98] sm:text-7xl lg:text-8xl" />
        </div>
        <div className="dwrap absolute inset-x-0 bottom-28 flex gap-3 sm:bottom-32">
          {slides.map((_, i) => (
            <button key={i} type="button" onClick={() => setS(i)} className="h-6 flex-1" aria-label={`Slide ${i + 1}`}>
              <span className="block h-0.5 overflow-hidden bg-white/30"><motion.span key={`${s}-${i}`} className="block h-full bg-white" initial={{ width: i < s ? "100%" : "0%" }} animate={{ width: i < s ? "100%" : i === s ? "100%" : "0%" }} transition={{ duration: i === s && !paused ? 6 : 0, ease: "linear" }} /></span>
            </button>
          ))}
        </div>
        {/* booking bar */}
        <motion.form initial={{ y: 60, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.8, duration: 0.8, ease }} onSubmit={(e) => { e.preventDefault(); document.getElementById("book")?.scrollIntoView({ behavior: "smooth" }); }} className="dwrap absolute inset-x-0 bottom-6">
          <div className="grid grid-cols-2 gap-px overflow-hidden rounded-[20px] border border-white/20 bg-white/15 backdrop-blur-xl sm:grid-cols-[1fr_1fr_1fr_auto]">
            <label className="bg-black/20 px-5 py-3"><span className="block text-[11px] uppercase tracking-[0.2em] text-white/60">Arrive</span><input type="date" className="w-full bg-transparent text-white [color-scheme:dark] focus:outline-none" /></label>
            <label className="bg-black/20 px-5 py-3"><span className="block text-[11px] uppercase tracking-[0.2em] text-white/60">Leave</span><input type="date" className="w-full bg-transparent text-white [color-scheme:dark] focus:outline-none" /></label>
            <div className="hidden items-center justify-between bg-black/20 px-5 py-3 sm:flex"><div><span className="block text-[11px] uppercase tracking-[0.2em] text-white/60">Guests</span><span>{guests} {guests === 1 ? "guest" : "guests"}</span></div><div className="flex gap-1"><button type="button" onClick={() => setGuests(Math.max(1, guests - 1))} className="h-8 w-8 rounded-full border border-white/30">−</button><button type="button" onClick={() => setGuests(guests + 1)} className="h-8 w-8 rounded-full border border-white/30">+</button></div></div>
            <button className="col-span-2 bg-white px-8 py-4 font-semibold text-black sm:col-span-1">Check availability</button>
          </div>
        </motion.form>
      </section>

      {/* intro */}
      <section className="dwrap py-28 text-center">
        <ScrollText text={c.story} className="dh mx-auto max-w-4xl text-3xl leading-snug sm:text-5xl" />
        <div className="mx-auto mt-14 grid max-w-3xl grid-cols-3 gap-6">{c.stats.map(([n, l]) => <div key={l}><p className="dh text-4xl sm:text-5xl"><Count value={n} /></p><p className="mt-1 text-sm dmut">{l}</p></div>)}</div>
      </section>

      {/* expanding rooms */}
      <section id="rooms" className="dwrap pb-24">
        <Words as="h2" text={v === 1 ? "Journeys we love" : v === 2 ? "Classes & retreats" : "Rooms & suites"} className="dh block text-5xl sm:text-6xl" />
        <div className="mt-12 flex h-[560px] flex-col gap-3 md:flex-row">
          {rooms.map((r, i) => (
            <motion.button key={r.t} type="button" onMouseEnter={() => setRoom(i)} onFocus={() => setRoom(i)} onClick={() => setRoom(i)} animate={{ flexGrow: room === i ? 4 : 1 }} transition={{ duration: 0.7, ease }} className="relative min-h-[80px] flex-1 overflow-hidden rounded-[var(--r)] text-left text-white" style={{ flexBasis: 0 }}>
              <img src={img(r.img, 1200)} alt={r.t} className="absolute inset-0 h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6">
                <p className="dh whitespace-nowrap text-2xl">{r.t}</p>
                <AnimatePresence>{room === i && <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ delay: 0.25 }}><p className="mt-2 max-w-sm text-white/80">{r.d}</p><p className="mt-4 inline-flex items-center gap-2 font-semibold">{r.p || "View details"} <Icon n="arrow" className="h-4 w-4" /></p></motion.div>}</AnimatePresence>
              </div>
            </motion.button>
          ))}
        </div>
      </section>

      {/* 3D calm */}
      <section className="relative isolate h-[80vh] min-h-[520px] overflow-hidden" style={{ background: "var(--ink)", color: "var(--bg)" }}>
        <Scene3D kind={calm} colors={calm === "blob" ? ["#F3D9C4", "#9BB7A6"] : ["#F6E7D0", "#2E6F7E"]} intensity={0.7} className={`pointer-events-none absolute -z-10 ${calm === "blob" ? "left-1/2 top-1/2 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2" : "inset-0"}`} />
        <div className="dwrap relative flex h-full flex-col items-center justify-center text-center">
          <motion.p className="text-sm uppercase tracking-[0.4em] opacity-70" animate={{ opacity: [0.4, 1, 0.4] }} transition={{ repeat: Infinity, duration: 8 }}>{v === 2 ? "Breathe in · breathe out" : "Slow down"}</motion.p>
          <Words as="h2" text={c.line} className="dh mt-6 block max-w-4xl text-5xl leading-tight sm:text-7xl" />
        </div>
      </section>

      {/* experiences */}
      <div id="do" className="pt-24"><div className="dwrap"><Words as="h2" text="Things to do" className="dh block text-5xl sm:text-6xl" /></div></div>
      <HScroll panels={4}>
        {[...c.offers.slice(1), ...c.offers].slice(0, 4).map((o, i) => (
          <article key={o.t + i} className="group w-[34vw] max-md:w-full">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[var(--r)]"><img src={img(c.pic(i + 4), 1000)} alt={o.t} className="h-full w-full object-cover transition duration-1000 group-hover:scale-105" /><span className="dh absolute left-5 top-4 text-7xl text-white/90">0{i + 1}</span></div>
            <h3 className="dh mt-5 text-3xl">{o.t}</h3><p className="mt-2 max-w-sm dmut">{o.d}</p>
          </article>
        ))}
      </HScroll>

      {/* gallery */}
      <section id="gallery" className="dwrap py-24">
        <Words as="h2" text="Moments" className="dh block text-5xl sm:text-6xl" />
        <div className="mt-10 columns-2 gap-4 md:columns-3">
          {[0, 1, 2, 3, 4, 5].map((i) => <button key={i} type="button" onClick={() => setBox(c.pic(i))} className="mb-4 block w-full overflow-hidden rounded-[var(--r)]" aria-label="Open photo"><Reveal id={c.pic(i)} w={900} className={i % 3 === 1 ? "aspect-[3/4]" : "aspect-square"} from={i % 2 ? "top" : "bottom"} d={(i % 3) * 0.1} /></button>)}
        </div>
      </section>

      <section className="py-20" style={{ background: "var(--sf)" }}>
        <div className="dwrap grid gap-10 md:grid-cols-2">{c.quotes.slice(0, 2).map((q) => <Up key={q.n}><p className="text-amber-500">★★★★★</p><p className="dh mt-4 text-3xl leading-snug">&ldquo;{q.q}&rdquo;</p><p className="mt-5 text-sm dmut">{q.n} · {q.r}</p></Up>)}</div>
      </section>
      {c.faqs.length > 0 && <section className="dwrap max-w-3xl py-20"><div className="divide-y border-y dline">{c.faqs.map(([q, a]) => <Fold key={q} q={q} a={a} />)}</div></section>}

      <section id="book" className="relative isolate overflow-hidden py-28 text-white">
        <div className="absolute inset-0 -z-10"><img src={img(c.pic(1), 2000)} alt="" className="h-full w-full object-cover" /><div className="absolute inset-0 bg-black/55" /></div>
        <div className="dwrap grid items-center gap-12 lg:grid-cols-2"><Words as="h2" text="Your stay starts here" className="dh block text-6xl sm:text-7xl" /><div className="rounded-[calc(var(--r)*1.5)] p-2" style={{ background: "var(--bg)", color: "var(--ink)" }}><BookingForm site={site} title={site.cta} fields={["name", "email", "date", "guests"]} /></div></div>
      </section>
      <footer className="py-12 pb-24 text-center"><p className="dh text-[16vw] leading-none sm:text-9xl">{site.name}</p><p className="mt-6 text-sm dmut">{site.city} · Concept site by Muhammad Bilal</p></footer>

      <AnimatePresence>
        {box && (
          <motion.div className="fixed inset-0 z-[70] grid place-items-center bg-black/90 p-6" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setBox(null)}>
            <motion.img src={img(box, 1800)} alt="" className="max-h-[85vh] max-w-full rounded-[var(--r)] object-contain" initial={{ scale: 0.85 }} animate={{ scale: 1 }} exit={{ scale: 0.9 }} transition={{ duration: 0.4, ease }} />
            <button type="button" className="absolute right-6 top-6 grid h-12 w-12 place-items-center rounded-full bg-white text-black" aria-label="Close">✕</button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
