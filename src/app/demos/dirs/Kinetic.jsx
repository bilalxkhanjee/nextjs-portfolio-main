"use client";
import { useRef, useState } from "react";
import { img } from "../../work/data/photos";
import { Icon, BookingForm } from "../parts";
import { content } from "../content";
import { Up, Words, Chars, Reveal, VMarquee, HScroll, Count, Tilt, Magnetic, Progress, motion, AnimatePresence, useScroll, useTransform, ease } from "../motion";
import { Scene3D } from "../three";

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const TIMES = ["06:30", "07:45", "12:15", "17:30", "18:45", "20:00"];

// Kinetic: loud type, scroll-scaling hero, velocity marquees, pinned horizontal programmes, timetable, tilt plans.
export default function Kinetic({ site, v = 0 }) {
  const c = content(site);
  const hero = useRef(null);
  const { scrollYProgress } = useScroll({ target: hero, offset: ["start start", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.72]);
  const yText = useTransform(scrollYProgress, [0, 1], ["0%", "35%"]);
  const yImg = useTransform(scrollYProgress, [0, 1], ["0%", "-18%"]);
  const strip0 = useTransform(scrollYProgress, [0, 1], ["0%", "-25%"]);
  const strip1 = useTransform(scrollYProgress, [0, 1], ["0%", "-5%"]);
  const strip2 = useTransform(scrollYProgress, [0, 1], ["0%", "-35%"]);
  const strips = [strip0, strip1, strip2];
  const [day, setDay] = useState(0);
  const [menu, setMenu] = useState(false);
  const stroke = { WebkitTextStroke: "1.5px currentColor", color: "transparent" };
  const words = site.hero.title.split(" ");

  return (
    <div id="top" className="overflow-x-clip">
      <Progress />
      <header className="fixed inset-x-0 top-0 z-50 mix-blend-difference text-white">
        <div className="flex h-16 items-center justify-between px-5 sm:px-8">
          <a href="#top" className="dh text-xl uppercase">{site.name}</a>
          <nav className="hidden gap-8 text-sm font-semibold uppercase tracking-wider md:flex">{["Training", "Timetable", "Plans", "Join"].map((l) => <a key={l} href={`#${l.toLowerCase()}`} className="hover:opacity-60">{l}</a>)}</nav>
          <button type="button" onClick={() => setMenu(true)} className="text-sm font-bold uppercase tracking-wider md:hidden">Menu</button>
        </div>
      </header>
      <AnimatePresence>
        {menu && (
          <motion.div className="fixed inset-0 z-[60] flex flex-col justify-center gap-2 p-8" style={{ background: "var(--ac)", color: "var(--on)" }} initial={{ y: "-100%" }} animate={{ y: 0 }} exit={{ y: "-100%" }} transition={{ duration: 0.55, ease }}>
            <button type="button" onClick={() => setMenu(false)} className="absolute right-6 top-5 text-sm font-bold uppercase">Close</button>
            {["Training", "Timetable", "Plans", "Join"].map((l) => <a key={l} href={`#${l.toLowerCase()}`} onClick={() => setMenu(false)} className="dh text-6xl uppercase">{l}</a>)}
          </motion.div>
        )}
      </AnimatePresence>

      {/* hero */}
      <section ref={hero} className="relative isolate h-[100svh] min-h-[640px] overflow-hidden" style={{ background: "var(--ink)", color: "var(--bg)" }}>
        {v === 1 ? (
          <div className="absolute inset-0 grid grid-cols-3 gap-1">
            {[0, 1, 2].map((k) => (
              <motion.div key={k} className="relative h-[130%] overflow-hidden" style={{ y: strips[k] }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={img(c.pic(k), 900)} alt="" className="h-full w-full object-cover grayscale" />
              </motion.div>
            ))}
          </div>
        ) : (
          <motion.div className="absolute inset-0" style={{ y: yImg }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={img(c.pic(0), 2000)} alt={site.name} className={`h-[118%] w-full object-cover ${v === 3 ? "" : "grayscale-[40%]"}`} />
          </motion.div>
        )}
        <div className="absolute inset-0" style={{ background: v === 3 ? "linear-gradient(90deg, color-mix(in srgb, var(--ink) 85%, transparent), transparent)" : "linear-gradient(180deg, rgba(0,0,0,.45), rgba(0,0,0,.25) 50%, rgba(0,0,0,.85))" }} />
        {v !== 1 && <Scene3D kind="rings" className="pointer-events-none absolute -right-[20%] top-0 md:top-[-6%] h-full w-[90%] opacity-90 md:-right-[5%] md:w-[60%]" />}
        <motion.div className="absolute inset-x-0 bottom-0 px-4 pb-8 sm:px-8" style={{ scale, y: yText, transformOrigin: "bottom left" }}>
          <Up><span className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em]" style={{ background: "var(--ac)", color: "var(--on)" }}><span className="h-2 w-2 animate-pulse rounded-full bg-current" />{site.hero.eyebrow}</span></Up>
          <h1 className="dh mt-5 text-[15vw] uppercase leading-[0.82] text-white sm:text-[11vw]">
            {words.map((w, i) => (
              <span key={i} className="mr-[0.25em] inline-block" style={i % 2 && v !== 3 ? { ...stroke, WebkitTextStroke: "2px white" } : {}}><Chars text={w} d={0.1 + i * 0.12} /></span>
            ))}
          </h1>
          <div className="mt-6 flex flex-wrap items-center justify-between gap-6 text-white">
            <Up d={0.8}><p className="max-w-md text-white/80">{site.hero.text}</p></Up>
            <Up d={0.9}><Magnetic><a href="#join" className="inline-flex items-center gap-3 rounded-full px-8 py-5 text-lg font-bold uppercase" style={{ background: "var(--ac)", color: "var(--on)" }}>{site.cta} <Icon n="arrow" /></a></Magnetic></Up>
          </div>
        </motion.div>
        {v === 2 && <SpinBadge text={`${site.name} • ${site.hero.eyebrow} • `} />}
      </section>

      {/* marquees */}
      <section className="py-10" style={{ background: "var(--ac)", color: "var(--on)" }}>
        <VMarquee base={-3}>{[0, 1].map((k) => <span key={k} className="dh flex items-center gap-8 pr-8 text-6xl uppercase sm:text-8xl">{c.offers.map((o) => <span key={o.t} className="flex items-center gap-8">{o.t}<span>✱</span></span>)}</span>)}</VMarquee>
      </section>
      <section className="py-8" style={{ background: "var(--ink)", color: "var(--bg)" }}>
        <VMarquee base={2.5}>{[0, 1].map((k) => <span key={k} className="dh flex items-center gap-8 pr-8 text-6xl uppercase sm:text-8xl" style={stroke}>{c.stats.map(([n, l]) => <span key={l} className="flex items-center gap-8">{n} {l}<span>✱</span></span>)}</span>)}</VMarquee>
      </section>

      {/* pinned horizontal programmes */}
      <div id="training" style={{ background: "var(--bg)" }}>
        <div className="dwrap pt-24"><Words as="h2" text="Pick your programme" className="dh block text-6xl uppercase leading-[0.9] sm:text-8xl" /></div>
        <HScroll panels={Math.min(6, c.offers.length)}>
          {c.offers.slice(0, 6).map((o, i) => (
            <article key={o.t} className="relative h-[62vh] min-h-[420px] w-full overflow-hidden rounded-[var(--r)] md:w-[38vw]" style={{ background: "var(--sf)" }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={img(o.img, 1100)} alt={o.t} className="absolute inset-0 h-full w-full object-cover opacity-80" loading="lazy" />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />
              <p className="dh absolute right-5 top-2 text-[7rem] leading-none text-white/25">{String(i + 1).padStart(2, "0")}</p>
              <div className="absolute inset-x-6 bottom-6 text-white">
                <h3 className="dh text-4xl uppercase sm:text-5xl">{o.t}</h3>
                <p className="mt-3 max-w-sm text-white/75">{o.d}</p>
                {o.p && <p className="mt-4 inline-block rounded-full px-4 py-1.5 text-sm font-bold" style={{ background: "var(--ac)", color: "var(--on)" }}>{o.p}</p>}
              </div>
            </article>
          ))}
        </HScroll>
      </div>

      {/* stats */}
      <section className="dwrap grid gap-px py-20 sm:grid-cols-3" >
        {c.stats.map(([n, l], i) => (
          <Up key={l} d={i * 0.1}><div className="border-t-4 pt-6" style={{ borderColor: "var(--ac)" }}><p className="dh text-7xl uppercase sm:text-8xl"><Count value={n} /></p><p className="mt-2 text-lg font-semibold uppercase dmut">{l}</p></div></Up>
        ))}
      </section>

      {/* timetable */}
      <section id="timetable" className="py-24" style={{ background: "var(--ink)", color: "var(--bg)" }}>
        <div className="dwrap">
          <Words as="h2" text="This week" className="dh block text-6xl uppercase sm:text-8xl" />
          <div className="mt-10 flex gap-1 overflow-x-auto rounded-full p-1 [scrollbar-width:none]" style={{ background: "color-mix(in srgb, var(--bg) 10%, transparent)" }} role="tablist">
            {DAYS.map((d, i) => (
              <button key={d} type="button" role="tab" aria-selected={day === i} onClick={() => setDay(i)} className="relative flex-1 rounded-full px-4 py-3 text-sm font-bold uppercase">
                {day === i && <motion.span layoutId={`day-${site.slug}`} className="absolute inset-0 rounded-full" style={{ background: "var(--ac)" }} transition={{ type: "spring", stiffness: 400, damping: 32 }} />}
                <span className="relative" style={{ color: day === i ? "var(--on)" : undefined }}>{d}</span>
              </button>
            ))}
          </div>
          <AnimatePresence mode="wait">
            <motion.ul key={day} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.35 }} className="mt-6 divide-y" style={{ borderColor: "color-mix(in srgb, var(--bg) 15%, transparent)" }}>
              {TIMES.slice(0, day > 4 ? 3 : 6).map((t, i) => {
                const o = c.offers[(i + day) % c.offers.length];
                return (
                  <li key={t} className="group flex items-center gap-4 py-5 sm:gap-10" style={{ borderColor: "color-mix(in srgb, var(--bg) 15%, transparent)" }}>
                    <span className="dh w-20 text-2xl">{t}</span>
                    <span className="dh flex-1 text-2xl uppercase transition group-hover:translate-x-2 sm:text-4xl">{o.t}</span>
                    <span className="hidden text-sm opacity-60 sm:block">{["Coach Dani", "Coach Mo", "Coach Lee", "Coach Ana"][(i + day) % 4]} · 45 min</span>
                    <a href="#join" className="rounded-full border px-4 py-2 text-xs font-bold uppercase transition hover:bg-[var(--ac)] hover:text-[var(--on)]" style={{ borderColor: "color-mix(in srgb, var(--bg) 30%, transparent)" }}>Book</a>
                  </li>
                );
              })}
            </motion.ul>
          </AnimatePresence>
        </div>
      </section>

      {/* plans */}
      <section id="plans" className="dwrap py-24">
        <Words as="h2" text={c.plans.length ? "Membership" : "Prices"} className="dh block text-6xl uppercase sm:text-8xl" />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {(c.plans.length ? c.plans : c.offers.slice(0, 3).map((o) => ({ n: o.t, p: o.p || "Ask us", f: [o.d] }))).map((p, i) => (
            <Up key={p.n} d={i * 0.1}>
              <Tilt className="h-full">
                <div className={`flex h-full flex-col rounded-[var(--r)] p-8 ${p.hot ? "" : "border-2"}`} style={p.hot ? { background: "var(--ac)", color: "var(--on)" } : { borderColor: "color-mix(in srgb, var(--ink) 15%, transparent)" }}>
                  {p.hot && <span className="mb-4 self-start rounded-full bg-black/20 px-3 py-1 text-xs font-bold uppercase">Most popular</span>}
                  <p className="dh text-3xl uppercase">{p.n}</p>
                  <p className="dh mt-4 text-6xl">{p.p}</p>
                  <ul className="mt-6 grid flex-1 gap-2">{p.f.map((f) => <li key={f} className="flex gap-2"><Icon n="check" className="mt-0.5 h-5 w-5 shrink-0" />{f}</li>)}</ul>
                  <a href="#join" className="mt-8 rounded-full px-6 py-4 text-center font-bold uppercase" style={p.hot ? { background: "var(--ink)", color: "var(--bg)" } : { background: "var(--ac)", color: "var(--on)" }}>Choose {p.n}</a>
                </div>
              </Tilt>
            </Up>
          ))}
        </div>
      </section>

      {/* reviews */}
      <section className="overflow-hidden py-24" style={{ background: "var(--sf)" }}>
        <div className="dwrap grid gap-8 md:grid-cols-2">
          {c.quotes.map((q, i) => (
            <Up key={q.n} d={i * 0.15}>
              <p className="dh text-4xl uppercase leading-[0.95] sm:text-5xl">&ldquo;{q.q}&rdquo;</p>
              <p className="mt-5 font-semibold">{q.n} <span className="dmut">· {q.r}</span></p>
            </Up>
          ))}
        </div>
        <p className="dwrap mt-8 text-xs dmut">Sample reviews for this concept design.</p>
      </section>

      {/* join */}
      <section id="join" className="relative overflow-hidden py-24" style={{ background: "var(--ink)", color: "var(--bg)" }}>
        <Reveal id={c.pic(1)} className="absolute inset-0 opacity-30" imgClass="grayscale" />
        <div className="dwrap relative grid gap-10 md:grid-cols-2">
          <h2 className="dh text-[16vw] uppercase leading-[0.82] md:text-[8vw]"><Chars text="Start" inView /><br /><span style={stroke}><Chars text="today" inView d={0.3} /></span></h2>
          <Up><div className="rounded-[var(--r)] p-6 sm:p-8" style={{ background: "var(--bg)", color: "var(--ink)" }}><BookingForm site={site} fields={["name", "phone", "email", "note"]} /></div></Up>
        </div>
      </section>
      <footer className="flex flex-wrap items-center justify-between gap-4 px-5 py-8 pb-24 text-sm font-semibold uppercase sm:px-8" style={{ background: "var(--ac)", color: "var(--on)" }}>
        <span className="dh text-2xl">{site.name}</span><span>{site.contact.phone}</span><span>{site.city}</span><span className="text-xs normal-case opacity-70">Concept site by Muhammad Bilal · Photos: Unsplash</span>
      </footer>
    </div>
  );
}

function SpinBadge({ text }) {
  return (
    <div className="absolute right-6 top-24 hidden h-36 w-36 md:block" aria-hidden="true">
      <motion.svg viewBox="0 0 200 200" className="h-full w-full" animate={{ rotate: 360 }} transition={{ duration: 14, repeat: Infinity, ease: "linear" }}>
        <defs><path id="circ" d="M100,100 m-80,0 a80,80 0 1,1 160,0 a80,80 0 1,1 -160,0" /></defs>
        <text fill="white" fontSize="17" fontWeight="700" letterSpacing="3"><textPath href="#circ">{text.toUpperCase().repeat(2).slice(0, 60)}</textPath></text>
      </motion.svg>
      <span className="absolute inset-0 m-auto grid h-14 w-14 place-items-center rounded-full text-2xl" style={{ background: "var(--ac)", color: "var(--on)" }}>↓</span>
    </div>
  );
}
