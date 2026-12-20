"use client";
import { useRef, useState } from "react";
import { img } from "../../work/data/photos";
import { Icon, BookingForm } from "../parts";
import { content } from "../content";
import { Scene3D } from "../three";
import { Up, Words, Reveal, KenBurns, VMarquee, Count, Fold, Magnetic, Tilt, BeforeAfter, Progress, motion, AnimatePresence, useScroll, useTransform, ease } from "../motion";

// Local hero: instant-quote wizard in the hero, badge ticker, before/after, drawn process line, areas, glass CTA.
export default function Local({ site, v = 0 }) {
  const c = content(site);
  const phone = site.contact?.phone || "(555) 010-2030";
  const badges = c.badges.length ? c.badges : ["Licensed & insured", "Upfront pricing", "Same-day service", "5-star rated"];
  const areas = c.areas.length ? c.areas : ["Downtown", "Northside", "Eastwood", "Lakeview", "Westfield", "Old Town", "Riverside", "Hillcrest"];
  const splitHero = v % 2 === 0;

  return (
    <div id="top" className="relative overflow-x-clip">
      <Progress />
      <div className="py-2 text-center text-sm font-semibold" style={{ background: "var(--ink)", color: "var(--bg)" }}><span className="mr-2 inline-block h-2 w-2 animate-pulse rounded-full bg-green-400" />Open now · Call <a href={`tel:${phone}`} className="underline">{phone}</a></div>
      <header className="sticky top-0 z-40 border-b dline backdrop-blur-xl" style={{ background: "color-mix(in srgb, var(--bg) 85%, transparent)" }}>
        <div className="dwrap flex h-16 items-center justify-between">
          <a href="#top" className="flex items-center gap-2"><span className="grid h-9 w-9 place-items-center rounded-[10px]" style={{ background: "var(--ac)", color: "var(--on)" }}><Icon n="spark" className="h-5 w-5" /></span><span className="dh text-xl">{site.name}</span></a>
          <nav className="hidden gap-7 text-sm font-medium md:flex"><a href="#services">Services</a><a href="#work">Our work</a><a href="#process">How it works</a><a href="#areas">Areas</a></nav>
          <Magnetic><a href="#quote" className="dbtn !py-2.5 text-sm">{site.cta}</a></Magnetic>
        </div>
      </header>

      {/* hero */}
      <section className="relative overflow-hidden">
        {!splitHero && <div className="absolute inset-0"><KenBurns id={c.pic(0)} className="h-full w-full" /><div className="absolute inset-0" style={{ background: "linear-gradient(90deg, color-mix(in srgb, var(--ink) 92%, transparent) 30%, transparent)" }} /></div>}
        <div className={`dwrap relative grid items-center gap-12 py-16 lg:grid-cols-[1.1fr_0.9fr] lg:py-24 ${splitHero ? "" : "text-white"}`}>
          <div>
            <Up><span className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-semibold" style={{ background: "color-mix(in srgb, var(--ac) 14%, transparent)", color: splitHero ? "var(--ac)" : "#fff" }}><Icon n="check" className="h-4 w-4" />{site.hero.eyebrow}</span></Up>
            <Words as="h1" inView={false} d={0.15} text={site.hero.title} className="dh mt-6 block text-5xl leading-[1.02] sm:text-6xl lg:text-7xl" />
            <Up d={0.5}><p className={`mt-6 max-w-xl text-lg ${splitHero ? "dmut" : "text-white/80"}`}>{site.hero.text}</p></Up>
            <Up d={0.65} className="mt-8 flex flex-wrap items-center gap-6">
              <div className="flex -space-x-3">{[3, 4, 5, 6].map((k) => <img key={k} src={img(c.pic(k), 120)} alt="" className="h-11 w-11 rounded-full border-2 object-cover" style={{ borderColor: "var(--bg)" }} />)}</div>
              <div><p className="flex gap-0.5 text-amber-400">{"★★★★★"}</p><p className={`text-sm ${splitHero ? "dmut" : "text-white/70"}`}>{c.stats[0]?.[0]} from {c.stats[1]?.[0] || "500+"} local reviews</p></div>
            </Up>
            {splitHero && <Up d={0.8} className="mt-10 hidden lg:block"><Reveal id={c.pic(0)} className="aspect-[16/8] rounded-[var(--r)]" /></Up>}
          </div>
          <Up d={0.3}><Quote site={site} c={c} /></Up>
        </div>
      </section>

      {/* ticker */}
      <section className="border-y dline py-5" style={{ background: "var(--ac)", color: "var(--on)" }}>
        <VMarquee base={-1.6}>{[0, 1].map((k) => <span key={k} className="flex items-center gap-10 pr-10 text-lg font-semibold">{badges.concat(badges).map((b, i) => <span key={i} className="flex items-center gap-3"><Icon n="check" className="h-5 w-5" />{b}</span>)}</span>)}</VMarquee>
      </section>

      {/* services */}
      <section id="services" className="dwrap py-24">
        <div className="flex flex-wrap items-end justify-between gap-6"><Words as="h2" text="What we fix, every day" className="dh block text-5xl sm:text-6xl" /><p className="max-w-sm dmut">Upfront price before we start. If it isn&rsquo;t fixed, you don&rsquo;t pay.</p></div>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {c.offers.slice(0, 6).map((o, i) => (
            <Up key={o.t} d={(i % 3) * 0.08}>
              <Tilt max={6}>
                <a href="#quote" className="group relative block overflow-hidden rounded-[var(--r)] border dline p-7 transition hover:shadow-2xl" style={{ background: "var(--sf)" }}>
                  <span className="dh text-6xl opacity-10">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="dh mt-2 text-2xl">{o.t}</h3>
                  <p className="mt-2 dmut">{o.d}</p>
                  <div className="mt-6 flex items-center justify-between"><span className="font-semibold dac">{o.p || "Free quote"}</span><span className="grid h-10 w-10 place-items-center rounded-full transition group-hover:rotate-[-45deg]" style={{ background: "var(--ac)", color: "var(--on)" }}><Icon n="arrow" className="h-4 w-4" /></span></div>
                  <span className="pointer-events-none absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 transition duration-500 group-hover:scale-x-100" style={{ background: "var(--ac)" }} />
                </a>
              </Tilt>
            </Up>
          ))}
        </div>
      </section>

      {/* before / after */}
      <section id="work" className="py-24" style={{ background: "var(--ink)", color: "var(--bg)" }}>
        <div className="dwrap grid items-center gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div><p className="text-sm font-semibold uppercase tracking-[0.2em] dac">Real jobs</p><Words as="h2" text="Drag to see the difference" className="dh mt-4 block text-5xl sm:text-6xl" /><p className="mt-6 max-w-md opacity-70">{c.story}</p></div>
          <Up><BeforeAfter a={c.pic(2)} b={c.pic(1)} className="aspect-[4/3] rounded-[var(--r)]" /></Up>
        </div>
      </section>

      <Process steps={c.steps} />

      {/* stats + reviews */}
      <section className="dwrap py-20">
        <div className="grid gap-6 sm:grid-cols-3">{c.stats.map(([n, l]) => <Up key={l} className="rounded-[var(--r)] border dline p-8"><p className="dh text-6xl dac"><Count value={n} /></p><p className="mt-2 dmut">{l}</p></Up>)}</div>
        <div className="mt-6 grid gap-6 md:grid-cols-2">{c.quotes.slice(0, 2).map((q, i) => <Up key={q.n} d={i * 0.1}><div className="h-full rounded-[var(--r)] p-8" style={{ background: "var(--sf)" }}><p className="text-amber-400">★★★★★</p><p className="dh mt-4 text-2xl leading-snug">&ldquo;{q.q}&rdquo;</p><p className="mt-6 text-sm dmut">{q.n} · {q.r}</p></div></Up>)}</div>
      </section>

      {/* areas */}
      <section id="areas" className="dwrap pb-24">
        <Words as="h2" text="Areas we cover" className="dh block text-4xl sm:text-5xl" />
        <div className="mt-8 flex flex-wrap gap-3">{areas.map((a, i) => <motion.span key={a} initial={{ opacity: 0, scale: 0.6 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ type: "spring", delay: i * 0.05 }} className="flex items-center gap-2 rounded-full border dline px-5 py-2.5"><Icon n="pin" className="h-4 w-4 dac" />{a}</motion.span>)}</div>
      </section>

      {c.faqs.length > 0 && <section className="dwrap max-w-3xl pb-24"><h2 className="dh text-4xl">Good to know</h2><div className="mt-6 divide-y border-y dline">{c.faqs.map(([q, a]) => <Fold key={q} q={q} a={a} />)}</div></section>}

      {/* glass CTA */}
      <section className="relative isolate overflow-hidden py-28 text-center" style={{ background: "var(--sf)" }}>
        <Scene3D kind="glass" className="pointer-events-none absolute inset-0 -z-10" />
        <div className="dwrap relative"><Words as="h2" text="Need it sorted today?" className="dh mx-auto block max-w-3xl text-5xl sm:text-7xl" /><Up d={0.3} className="mt-10 flex flex-wrap justify-center gap-4"><Magnetic><a href={`tel:${phone}`} className="dbtn !px-8 !py-5 text-lg"><Icon n="phone" /> Call {phone}</a></Magnetic><a href="#quote" className="dbtn2 !px-8 !py-5 text-lg">Get a free quote</a></Up></div>
      </section>
      <footer className="py-10 pb-24 text-sm" style={{ background: "var(--ink)", color: "var(--bg)" }}><div className="dwrap flex flex-wrap justify-between gap-4 opacity-70"><span>© 2026 {site.name} · {site.city}</span><span>Concept site by Muhammad Bilal</span></div></footer>

      {/* sticky mobile call bar */}
      <a href={`tel:${phone}`} className="fixed inset-x-4 bottom-16 z-40 flex items-center justify-center gap-2 rounded-full py-4 font-semibold shadow-2xl md:hidden" style={{ background: "var(--ac)", color: "var(--on)" }}><Icon n="phone" /> Call now</a>
    </div>
  );
}

function Quote({ site, c }) {
  const [step, setStep] = useState(0);
  const [pick, setPick] = useState({ job: null, when: null });
  const jobs = c.offers.slice(0, 4).map((o) => o.t);
  const whens = ["Today", "Tomorrow", "This week", "Just a quote"];
  return (
    <div id="quote" className="relative overflow-hidden rounded-[calc(var(--r)*1.6)] border p-6 shadow-[0_30px_80px_-30px_rgba(0,0,0,.35)] sm:p-8" style={{ background: "var(--bg)", color: "var(--ink)", borderColor: "color-mix(in srgb, var(--ink) 10%, transparent)" }}>
      <div className="flex items-center justify-between"><p className="dh text-2xl">Instant quote</p><p className="text-sm dmut">Step {Math.min(step + 1, 3)} of 3</p></div>
      <div className="mt-4 h-1.5 overflow-hidden rounded-full" style={{ background: "color-mix(in srgb, var(--ink) 8%, transparent)" }}><motion.div className="h-full rounded-full" style={{ background: "var(--ac)" }} animate={{ width: `${((step + 1) / 3) * 100}%` }} transition={{ duration: 0.5, ease }} /></div>
      <AnimatePresence mode="wait">
        <motion.div key={step} initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -40 }} transition={{ duration: 0.35, ease }} className="mt-6">
          {step === 0 && (<><p className="font-semibold">What do you need?</p><div className="mt-4 grid gap-2">{jobs.map((j) => <button key={j} type="button" onClick={() => { setPick({ ...pick, job: j }); setStep(1); }} className="flex items-center justify-between rounded-xl border dline px-4 py-3.5 text-left transition hover:border-[var(--ac)]">{j}<Icon n="arrow" className="h-4 w-4 opacity-50" /></button>)}</div></>)}
          {step === 1 && (<><p className="font-semibold">When do you need us?</p><div className="mt-4 grid grid-cols-2 gap-2">{whens.map((w) => <button key={w} type="button" onClick={() => { setPick({ ...pick, when: w }); setStep(2); }} className="rounded-xl border dline px-4 py-5 font-semibold transition hover:border-[var(--ac)]">{w}</button>)}</div><button type="button" onClick={() => setStep(0)} className="mt-4 text-sm dmut">← Back</button></>)}
          {step === 2 && (<><p className="text-sm dmut">{pick.job} · {pick.when}</p><BookingForm site={site} title="Where should we send your price?" fields={["name", "phone"]} button="Get my price" /><button type="button" onClick={() => setStep(1)} className="mt-2 text-sm dmut">← Back</button></>)}
        </motion.div>
      </AnimatePresence>
      <p className="mt-6 flex items-center gap-2 text-xs dmut"><Icon n="clock" className="h-4 w-4" />Average reply: 9 minutes</p>
    </div>
  );
}

function Process({ steps }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 60%"] });
  const h = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  return (
    <section id="process" ref={ref} className="dwrap max-w-4xl py-24">
      <Words as="h2" text="How it works" className="dh block text-5xl sm:text-6xl" />
      <div className="relative mt-14 pl-14">
        <div className="absolute bottom-2 left-[19px] top-2 w-0.5" style={{ background: "color-mix(in srgb, var(--ink) 10%, transparent)" }}><motion.div className="w-full" style={{ height: h, background: "var(--ac)" }} /></div>
        {steps.map((s, i) => (
          <Up key={s} d={0.05} className="relative pb-14 last:pb-0">
            <span className="absolute -left-14 grid h-10 w-10 place-items-center rounded-full text-sm font-bold" style={{ background: "var(--ac)", color: "var(--on)" }}>{i + 1}</span>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] dmut">Step {i + 1} of {steps.length}</p>
            <h3 className="dh mt-2 text-3xl">{s}</h3>
          </Up>
        ))}
      </div>
    </section>
  );
}
