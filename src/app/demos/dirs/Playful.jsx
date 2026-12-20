"use client";
import { useRef, useState } from "react";
import { img } from "../../work/data/photos";
import { Icon, BookingForm } from "../parts";
import { content } from "../content";
import { Scene3D } from "../three";
import { Up, Words, VMarquee, Count, Fold, Magnetic, Tilt, Progress, motion, AnimatePresence, ease } from "../motion";

const STICKERS = [["⭐", "Loved by families"], ["🌈", "Every day is new"], ["💛", "Gentle & kind"], ["✨", "Book in 60 seconds"]];

// Playful: 3D floating shapes, morphing blobs, draggable stickers, bouncy cards, schedule tabs, quiz.
export default function Playful({ site, v = 0 }) {
  const c = content(site);
  const area = useRef(null);
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const [day, setDay] = useState(0);
  const slots = (d) => c.offers.slice(0, 4).map((o, i) => ({ t: ["8:30", "10:00", "13:30", "15:30"][(i + d) % 4], o: c.offers[(i + d) % c.offers.length] }));
  const palette = ["var(--ac)", "var(--alt, #FFC531)", "color-mix(in srgb, var(--ac) 40%, #fff)", "color-mix(in srgb, var(--alt, #FFC531) 50%, #fff)"];

  return (
    <div id="top" className="relative overflow-x-clip">
      <Progress />
      <header className="sticky top-3 z-40 mx-3 mt-3 rounded-full border dline shadow-lg backdrop-blur-xl sm:mx-6" style={{ background: "color-mix(in srgb, var(--bg) 85%, transparent)" }}>
        <div className="flex h-16 items-center justify-between px-3 pl-6">
          <a href="#top" className="dh flex min-w-0 items-center gap-2 text-lg sm:text-xl"><motion.span animate={{ rotate: [0, 12, -8, 0] }} transition={{ repeat: Infinity, duration: 4 }} className="grid h-9 w-9 place-items-center rounded-full text-lg" style={{ background: "var(--ac)", color: "var(--on)" }}>{site.name[0]}</motion.span>{site.name}</a>
          <nav className="hidden gap-7 text-sm font-semibold md:flex"><a href="#what">What we do</a><a href="#week">Our week</a><a href="#quiz">Find your fit</a><a href="#visit">Visit</a></nav>
          <Magnetic><a href="#visit" className="dbtn shrink-0 whitespace-nowrap !rounded-full !px-4 !py-2.5 text-sm">{site.cta}</a></Magnetic>
        </div>
      </header>

      {/* hero */}
      <section ref={area} className="relative isolate overflow-hidden pb-20 pt-12">
        <Blob className="-left-32 -top-24 h-[420px] w-[420px]" color={palette[2]} />
        <Blob className="-bottom-40 -right-24 h-[520px] w-[520px]" color={palette[3]} d={-6} />
        <div className="dwrap grid items-center gap-10 lg:grid-cols-2">
          <div className="relative z-10">
            <Up><span className="inline-flex -rotate-2 items-center gap-2 rounded-full px-4 py-2 text-sm font-bold shadow-md" style={{ background: "var(--alt, #FFC531)", color: "var(--ink)" }}>✦ {site.hero.eyebrow}</span></Up>
            <h1 className="dh mt-6 text-5xl leading-[1.02] sm:text-6xl lg:text-7xl">
              {site.hero.title.split(" ").map((w, i) => <motion.span key={i} className="mr-[0.22em] inline-block" initial={{ y: 60, opacity: 0, rotate: i % 2 ? 6 : -6 }} animate={{ y: 0, opacity: 1, rotate: 0 }} transition={{ type: "spring", stiffness: 260, damping: 14, delay: 0.1 + i * 0.07 }}>{i === 1 ? <span className="relative inline-block">{w}<motion.svg viewBox="0 0 120 20" className="absolute -bottom-2 left-0 w-full" aria-hidden="true"><motion.path d="M2 14 Q 30 2 60 12 T 118 8" fill="none" stroke="var(--ac)" strokeWidth="5" strokeLinecap="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 1, duration: 0.8 }} /></motion.svg></span> : w}</motion.span>)}
            </h1>
            <Up d={0.6}><p className="mt-6 max-w-lg text-lg dmut">{site.hero.text}</p></Up>
            <Up d={0.75} className="mt-8 flex flex-wrap gap-3"><Magnetic><a href="#visit" className="dbtn !rounded-full !px-8 !py-4">{site.cta} <Icon n="arrow" className="h-4 w-4" /></a></Magnetic><a href="#quiz" className="dbtn2 !rounded-full !px-8 !py-4">Take the 20-second quiz</a></Up>
          </div>
          <div className="relative h-[460px] sm:h-[560px]">
            <Scene3D kind="glass" className="pointer-events-none absolute -inset-10 z-0" />
            <motion.div initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: "spring", delay: 0.3 }} className="absolute inset-[12%] z-10 overflow-hidden shadow-2xl" style={{ borderRadius: "46% 54% 42% 58% / 52% 44% 56% 48%", animation: "morph 12s ease-in-out infinite" }}>
              <img src={img(c.pic(0), 1200)} alt={site.name} className="h-full w-full object-cover" />
            </motion.div>
            {STICKERS.map(([e, t], i) => (
              <motion.div key={t} drag dragConstraints={area} dragElastic={0.3} whileDrag={{ scale: 1.1, rotate: 0 }} whileHover={{ scale: 1.06 }} initial={{ scale: 0, rotate: 0 }} animate={{ scale: 1, rotate: [-8, 6, -4, 7][i] }} transition={{ type: "spring", delay: 0.8 + i * 0.15 }} className="absolute z-20 flex cursor-grab items-center gap-2 rounded-2xl px-4 py-3 text-sm font-bold shadow-xl active:cursor-grabbing" style={{ ...[{ left: "0%", top: "8%" }, { right: "0%", top: "18%" }, { left: "4%", bottom: "10%" }, { right: "6%", bottom: "4%" }][i], background: i % 2 ? "var(--bg)" : "var(--ac)", color: i % 2 ? "var(--ink)" : "var(--on)" }}>
                <span className="text-xl">{e}</span>{t}
              </motion.div>
            ))}
          </div>
        </div>
        <p className="mt-6 text-center text-xs dmut">Psst — the stickers are draggable</p>
      </section>

      <section className="-rotate-1 py-5" style={{ background: "var(--ink)", color: "var(--bg)" }}>
        <VMarquee base={-1.8}>{[0, 1].map((k) => <span key={k} className="dh flex items-center gap-10 pr-10 text-3xl">{c.offers.slice(0, 5).map((o, i) => <span key={i} className="flex items-center gap-10">{o.t}<span style={{ color: palette[i % 2] }}>✦</span></span>)}</span>)}</VMarquee>
      </section>

      {/* what */}
      <section id="what" className="dwrap py-24">
        <Words as="h2" text="What we do best" className="dh block text-center text-5xl sm:text-6xl" />
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {c.offers.slice(0, 6).map((o, i) => (
            <motion.div key={o.t} initial={{ y: 60, opacity: 0, rotate: i % 2 ? 3 : -3 }} whileInView={{ y: 0, opacity: 1, rotate: 0 }} viewport={{ once: true }} transition={{ type: "spring", stiffness: 160, damping: 14, delay: (i % 3) * 0.08 }}>
              <Tilt max={10}>
                <div className="relative h-full overflow-hidden rounded-[32px] p-7" style={{ background: palette[i % 4], color: i % 4 === 0 ? "var(--on)" : "var(--ink)" }}>
                  <div className="relative h-40 overflow-hidden rounded-[24px]"><img src={img(o.img, 700)} alt="" className="h-full w-full object-cover transition duration-700 hover:scale-110" /></div>
                  <h3 className="dh mt-5 text-2xl">{o.t}</h3>
                  <p className="mt-2 opacity-80">{o.d}</p>
                  {o.p && <span className="mt-4 inline-block rounded-full bg-white/80 px-3 py-1 text-sm font-bold text-black">{o.p}</span>}
                </div>
              </Tilt>
            </motion.div>
          ))}
        </div>
      </section>

      {/* week */}
      <section id="week" className="relative py-24" style={{ background: "var(--sf)" }}>
        <div className="dwrap">
          <Words as="h2" text="A peek at our week" className="dh block text-5xl sm:text-6xl" />
          <div className="mt-10 flex flex-wrap gap-2">{days.map((d, i) => <button key={d} type="button" onClick={() => setDay(i)} className="relative rounded-full px-6 py-3 font-bold">{day === i && <motion.span layoutId={`day-${site.slug}`} className="absolute inset-0 rounded-full" style={{ background: "var(--ac)" }} transition={{ type: "spring", stiffness: 380, damping: 26 }} />}<span className="relative" style={day === i ? { color: "var(--on)" } : {}}>{d}</span></button>)}</div>
          <AnimatePresence mode="wait">
            <motion.div key={day} className="mt-8 grid gap-4 sm:grid-cols-2" initial="h" animate="s" exit="h" variants={{ s: { transition: { staggerChildren: 0.07 } } }}>
              {slots(day).map((s, i) => <motion.div key={i} variants={{ h: { opacity: 0, y: 20, scale: 0.96 }, s: { opacity: 1, y: 0, scale: 1 } }} className="flex items-center gap-5 rounded-[24px] p-5" style={{ background: "var(--bg)" }}><span className="dh grid h-16 w-16 shrink-0 place-items-center rounded-2xl text-lg" style={{ background: palette[(i + day) % 4], color: (i + day) % 4 === 0 ? "var(--on)" : "var(--ink)" }}>{s.t}</span><div><p className="dh text-xl">{s.o.t}</p><p className="text-sm dmut">{s.o.d}</p></div></motion.div>)}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      <Quiz c={c} site={site} palette={palette} />

      {/* stats + love */}
      <section className="dwrap py-20">
        <div className="grid gap-6 sm:grid-cols-3">{c.stats.map(([n, l], i) => <Up key={l} d={i * 0.1}><div className="rounded-[32px] p-8 text-center" style={{ background: palette[(i + 1) % 4] }}><p className="dh text-6xl"><Count value={n} /></p><p className="mt-2 font-semibold opacity-70">{l}</p></div></Up>)}</div>
        <div className="mt-10 grid gap-6 md:grid-cols-2">{c.quotes.slice(0, 2).map((q, i) => <motion.figure key={q.n} initial={{ rotate: 0, opacity: 0 }} whileInView={{ rotate: i ? 1.5 : -1.5, opacity: 1 }} viewport={{ once: true }} className="rounded-[32px] border-2 border-dashed dline p-8"><p className="text-3xl">💬</p><blockquote className="dh mt-3 text-2xl leading-snug">{q.q}</blockquote><figcaption className="mt-5 text-sm dmut">{q.n} · {q.r}</figcaption></motion.figure>)}</div>
      </section>

      {c.faqs.length > 0 && <section className="dwrap max-w-3xl pb-20"><h2 className="dh text-center text-4xl">Parents often ask</h2><div className="mt-8 divide-y border-y dline">{c.faqs.map(([q, a]) => <Fold key={q} q={q} a={a} />)}</div></section>}

      <section id="visit" className="relative isolate overflow-hidden py-24" style={{ background: "var(--ac)", color: "var(--on)" }}>
        <Blob className="-right-20 -top-20 h-[380px] w-[380px] opacity-40" color="#fff" />
        <div className="dwrap relative grid gap-12 lg:grid-cols-2"><div><Words as="h2" text="Come and say hello" className="dh block text-6xl" /><p className="mt-5 max-w-md opacity-85">Pick a time that suits you. We&rsquo;ll send a friendly confirmation and directions.</p></div><div className="rounded-[32px] p-2" style={{ background: "var(--bg)", color: "var(--ink)" }}><BookingForm site={site} title={site.cta} /></div></div>
      </section>
      <footer className="py-10 pb-24 text-center text-sm dmut">© 2026 {site.name} · {site.city} · Concept site by Muhammad Bilal</footer>
      <style dangerouslySetInnerHTML={{ __html: `@keyframes morph{0%,100%{border-radius:46% 54% 42% 58%/52% 44% 56% 48%}33%{border-radius:58% 42% 55% 45%/42% 58% 42% 58%}66%{border-radius:40% 60% 48% 52%/60% 40% 60% 40%}}@media (prefers-reduced-motion:reduce){[style*="morph"]{animation:none!important}}` }} />
    </div>
  );
}

function Blob({ className = "", color, d = 0 }) {
  return <span aria-hidden="true" className={`pointer-events-none absolute -z-10 blur-2xl ${className}`} style={{ background: color, borderRadius: "46% 54% 42% 58% / 52% 44% 56% 48%", animation: `morph 14s ease-in-out ${d}s infinite` }} />;
}

function Quiz({ c, site, palette }) {
  const qs = [
    ["What matters most?", ["Feeling relaxed", "Fast results", "Expert care", "Great value"]],
    ["When suits you?", ["Weekday mornings", "After work", "Weekends", "Any time"]],
    ["Have you been before?", ["First visit", "A few times", "I'm a regular"]],
  ];
  const [i, setI] = useState(0);
  const [score, setScore] = useState(0);
  const done = i >= qs.length;
  const pick = c.offers[score % Math.max(1, c.offers.length)];
  return (
    <section id="quiz" className="dwrap py-24">
      <div className="mx-auto max-w-3xl rounded-[40px] p-8 text-center sm:p-14" style={{ background: "var(--ink)", color: "var(--bg)" }}>
        <p className="text-sm font-bold uppercase tracking-[0.2em] opacity-60">{done ? "Your match" : `Question ${i + 1} of ${qs.length}`}</p>
        <div className="mx-auto mt-4 flex max-w-xs gap-2">{qs.map((_, k) => <motion.span key={k} className="h-2 flex-1 rounded-full" animate={{ background: k < i || done ? palette[0] : "rgba(255,255,255,.15)" }} />)}</div>
        <AnimatePresence mode="wait">
          {!done ? (
            <motion.div key={i} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -30 }} transition={{ duration: 0.35, ease }}>
              <h2 className="dh mt-8 text-4xl sm:text-5xl">{qs[i][0]}</h2>
              <div className="mt-8 grid gap-3 sm:grid-cols-2">{qs[i][1].map((a, k) => <motion.button key={a} type="button" whileHover={{ scale: 1.04, rotate: k % 2 ? 1 : -1 }} whileTap={{ scale: 0.96 }} onClick={() => { setScore(score + k); setI(i + 1); }} className="rounded-2xl border border-white/15 px-5 py-4 text-lg font-semibold">{a}</motion.button>)}</div>
            </motion.div>
          ) : (
            <motion.div key="r" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ type: "spring" }}>
              <p className="mt-6 text-6xl">🎉</p>
              <h2 className="dh mt-4 text-4xl sm:text-5xl">{pick?.t}</h2>
              <p className="mx-auto mt-3 max-w-md opacity-70">{pick?.d}</p>
              <div className="mt-8 flex flex-wrap justify-center gap-3"><a href="#visit" className="rounded-full px-7 py-4 font-semibold" style={{ background: palette[0], color: "var(--on)" }}>Book {pick?.t}</a><button type="button" onClick={() => { setI(0); setScore(0); }} className="rounded-full border border-white/20 px-7 py-4">Start again</button></div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
