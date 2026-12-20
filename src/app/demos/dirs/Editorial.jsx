"use client";
import { useState } from "react";
import { img } from "../../work/data/photos";
import { Icon, BookingForm } from "../parts";
import { content } from "../content";
import { Up, Words, Reveal, Parallax, VMarquee, CursorList, Fold, Count, Magnetic, Progress, motion, AnimatePresence, ease } from "../motion";
import { Scene3D } from "../three";

// Editorial: magazine masthead, chapters, index list with cursor preview, pull quotes, journal grid.
export default function Editorial({ site, v = 0 }) {
  const c = content(site);
  const [menu, setMenu] = useState(false);
  const up = site.theme.upper ? "uppercase" : "";
  const links = ["Index", "Story", "Journal", "Contact"];
  const mono = v === 2; // law: black & white

  return (
    <div id="top">
      <Progress />
      <div className="border-b dline">
        <div className="dwrap flex h-10 items-center justify-between text-[11px] font-medium uppercase tracking-[0.2em] dmut">
          <span>Vol. 01 — {site.city}</span>
          <span className="hidden sm:inline">{site.type}</span>
          <a href="#contact" className="dac">{site.cta} →</a>
        </div>
      </div>
      <header className="dwrap pt-6">
        <div className="flex items-end justify-between gap-6 border-b dline pb-4">
          <a href="#top" className={`dh block text-[13vw] leading-[0.85] md:text-[8.5vw] ${up}`}><Words inView={false} text={site.name} stagger={0.08} /></a>
          <button type="button" onClick={() => setMenu(!menu)} aria-label="Menu" aria-expanded={menu} className="mb-3 grid h-12 w-12 shrink-0 place-items-center rounded-full border dline md:hidden"><Icon n={menu ? "x" : "menu"} /></button>
        </div>
        <nav className="hidden items-center justify-between py-3 text-sm md:flex">
          {links.map((l, i) => <a key={l} href={`#${l.toLowerCase()}`} className="group flex items-center gap-2"><span className="dmut">0{i + 1}</span><span className="relative">{l}<span className="absolute -bottom-0.5 left-0 h-px w-0 bg-current transition-all duration-500 group-hover:w-full" /></span></a>)}
          <Magnetic><a href="#contact" className="dbtn !py-2.5 text-sm">{site.cta}</a></Magnetic>
        </nav>
        <AnimatePresence>
          {menu && (
            <motion.nav initial={{ height: 0 }} animate={{ height: "auto" }} exit={{ height: 0 }} className="overflow-hidden md:hidden">
              <div className="grid gap-1 py-4">{links.map((l) => <a key={l} href={`#${l.toLowerCase()}`} onClick={() => setMenu(false)} className="dh border-b dline py-3 text-3xl">{l}</a>)}</div>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>

      {/* hero */}
      <section className="dwrap pb-20 pt-10">
        {v === 0 || v === 3 ? (
          <div className="grid gap-6 md:grid-cols-12">
            <Reveal id={c.pic(0)} className="aspect-[3/4] md:col-span-4 md:aspect-auto md:h-[78vh]" alt={site.name} from="bottom" />
            <div className="flex flex-col justify-between md:col-span-5">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.25em] dac">{site.hero.eyebrow}</p>
                <Words as="h1" inView={false} d={0.3} text={site.hero.title} className={`dh mt-5 block text-5xl leading-[1.02] sm:text-6xl lg:text-7xl ${up}`} />
              </div>
              <Up d={0.6} className="mt-8"><p className="first-letter:float-left first-letter:mr-3 first-letter:text-7xl first-letter:leading-[0.8] first-letter:dac max-w-md text-lg dmut" style={{ fontFamily: "var(--bf)" }}>{site.hero.text}</p></Up>
            </div>
            <div className="flex flex-col justify-end gap-4 md:col-span-3">
              <Reveal id={c.pic(1)} className="aspect-square" from="left" d={0.3} />
              <p className="text-xs uppercase tracking-[0.2em] dmut">Fig. 1 — {c.offers[0]?.t}</p>
            </div>
          </div>
        ) : v === 1 ? (
          <div className="grid items-center gap-10 md:grid-cols-[1.2fr_1fr]">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.25em] dac">{site.hero.eyebrow}</p>
              <Words as="h1" inView={false} d={0.2} text={site.hero.title} className={`dh mt-6 block text-[12vw] italic leading-[0.95] md:text-[6vw] ${up}`} />
              <Up d={0.6} className="mt-8 flex flex-wrap items-center gap-6"><a href="#contact" className="dbtn">{site.cta}</a><p className="max-w-xs text-sm dmut">{site.hero.text}</p></Up>
            </div>
            <Parallax amount={50}><Reveal id={c.pic(0)} className="aspect-[4/5]" from="circle" alt={site.name} /></Parallax>
          </div>
        ) : (
          <div>
            <div className="grid gap-8 border-b dline pb-10 md:grid-cols-[2fr_1fr]">
              <Words as="h1" inView={false} d={0.2} text={site.hero.title} className={`dh block text-[11vw] leading-[0.95] md:text-[6.5vw] ${up}`} />
              <Up d={0.5} className="self-end"><p className="dmut">{site.hero.text}</p><a href="#contact" className="dbtn mt-6">{site.cta} <Icon n="arrow" className="h-4 w-4" /></a></Up>
            </div>
            <div className="grid grid-cols-2 divide-x dline border-b dline md:grid-cols-4">
              {[...c.stats, ["24h", "response time"]].slice(0, 4).map(([n, l]) => <div key={l} className="px-4 py-8 first:pl-0"><p className="dh text-4xl sm:text-5xl"><Count value={n} /></p><p className="mt-1 text-sm dmut">{l}</p></div>)}
            </div>
            <Reveal id={c.pic(0)} className={`mt-6 aspect-[21/9] ${mono ? "grayscale" : ""}`} from="top" alt={site.name} />
          </div>
        )}
      </section>

      {/* ribbon */}
      <div className="border-y dline py-6" style={{ background: "var(--ink)", color: "var(--bg)" }}>
        <VMarquee>
          {[0, 1].map((k) => <span key={k} className="flex items-center gap-10 pr-10 text-4xl italic sm:text-6xl" style={{ fontFamily: "var(--hf)" }}>{c.line}<span className="not-italic dac">✦</span>{site.hero.eyebrow}<span className="not-italic dac">✦</span></span>)}
        </VMarquee>
      </div>

      {/* index */}
      <section id="index" className="dwrap py-24">
        <div className="flex items-end justify-between gap-6">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] dmut">Chapter 01</p>
          <Words as="h2" text="The index" className={`dh block text-6xl sm:text-8xl ${up}`} />
        </div>
        <CursorList className="mt-12 border-t dline" items={c.offers.map((o) => ({ ...o }))} renderRow={(o, i, hover) => (
          <a href="#contact" className="flex items-center gap-4 border-b dline py-6 sm:gap-8 sm:py-8">
            <span className="w-10 text-sm dmut">{String(i + 1).padStart(2, "0")}</span>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={img(o.img, 200)} alt="" className="h-14 w-14 rounded-full object-cover md:hidden" loading="lazy" />
            <span className={`dh flex-1 text-3xl transition-all duration-500 sm:text-5xl ${up}`} style={{ transform: hover ? "translateX(24px)" : "none", color: hover ? "var(--ac)" : undefined }}>{o.t}</span>
            <span className="hidden max-w-xs text-sm dmut lg:block">{o.d}</span>
            {o.p && <span className="shrink-0 text-sm font-semibold">{o.p}</span>}
          </a>
        )} />
      </section>

      {/* story */}
      <section id="story" className="py-24" style={{ background: "var(--sf)" }}>
        <div className="dwrap grid gap-12 md:grid-cols-2">
          <div className="relative h-[70vh] min-h-[440px]">
            <Parallax amount={70} className="absolute left-0 top-0 w-[72%]"><Reveal id={c.pic(2)} className={`aspect-[3/4] ${mono ? "grayscale" : ""}`} from="bottom" /></Parallax>
            <Parallax amount={-50} className="absolute bottom-0 right-0 w-[52%]"><Reveal id={c.pic(3)} className={`aspect-square ${mono ? "grayscale" : ""}`} from="right" d={0.2} /></Parallax>
          </div>
          <div className="flex flex-col justify-center">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] dmut">Chapter 02 — Our story</p>
            <Words as="h2" text={c.line} className={`dh mt-6 block text-4xl leading-tight sm:text-6xl ${up}`} />
            <Up d={0.2}><p className="mt-8 text-lg leading-relaxed dmut first-letter:float-left first-letter:mr-3 first-letter:text-6xl first-letter:leading-[0.85] first-letter:dac">{c.story}</p></Up>
            <Up d={0.3} className="mt-10 grid grid-cols-3 gap-4 border-t dline pt-6">
              {c.stats.map(([n, l]) => <div key={l}><p className="dh text-3xl"><Count value={n} /></p><p className="text-xs dmut">{l}</p></div>)}
            </Up>
          </div>
        </div>
      </section>

      {/* pull quote */}
      <section className="relative isolate overflow-hidden py-28 text-center"><div className="dwrap">
        <Scene3D kind="blob" intensity={0.8} className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[340px] w-[340px] -translate-x-1/2 -translate-y-1/2 opacity-40 sm:h-[520px] sm:w-[520px]" />
        <p className="dh text-[30vw] leading-[0.5] dac md:text-[14vw]" aria-hidden="true">&ldquo;</p>
        <Words as="blockquote" text={c.quotes[0].q} className={`dh mx-auto block max-w-4xl text-4xl leading-tight sm:text-6xl ${up}`} />
        <Up d={0.3}><p className="mt-8 text-sm uppercase tracking-[0.2em] dmut">{c.quotes[0].n} — {c.quotes[0].r}</p></Up>
      </div></section>

      {/* journal */}
      <section id="journal" className="dwrap pb-24">
        <div className="flex items-end justify-between border-b dline pb-4"><p className="text-xs font-semibold uppercase tracking-[0.25em] dmut">Chapter 03</p><h2 className={`dh text-5xl sm:text-7xl ${up}`}>Journal</h2></div>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {c.pool.slice(0, 6).map((id, i) => (
            <Up key={id} d={(i % 3) * 0.1} className={i % 3 === 1 ? "lg:mt-24" : ""}>
              <Reveal id={id} className={`${i % 2 ? "aspect-square" : "aspect-[3/4]"} ${mono ? "grayscale" : ""}`} from={i % 2 ? "left" : "bottom"} />
              <p className="mt-4 text-xs uppercase tracking-[0.2em] dmut">No. {String(i + 1).padStart(2, "0")}</p>
              <p className={`dh mt-2 text-2xl ${up}`}>{c.offers[i % c.offers.length]?.t}</p>
            </Up>
          ))}
        </div>
      </section>

      {/* voices */}
      <section className="border-y dline py-20">
        <div className="dwrap grid gap-10 md:grid-cols-2">
          {c.quotes.map((q, i) => (
            <Up key={q.n} d={i * 0.15}><p className="dh text-3xl leading-snug">&ldquo;{q.q}&rdquo;</p><p className="mt-5 text-sm dmut">{q.n} · {q.r}</p></Up>
          ))}
        </div>
        <p className="dwrap mt-8 text-xs dmut">Sample reviews for this concept design.</p>
      </section>

      {c.faqs.length > 0 && (
        <section className="dwrap py-24">
          <h2 className={`dh text-5xl sm:text-7xl ${up}`}>Questions</h2>
          <div className="mt-10 border-t dline">{c.faqs.map(([q, a], i) => <Fold key={q} q={`${String(i + 1).padStart(2, "0")}  ${q}`} a={a} className="border-b dline" />)}</div>
        </section>
      )}

      {/* contact */}
      <section id="contact" className="py-24" style={{ background: "var(--ink)", color: "var(--bg)" }}>
        <div className="dwrap grid gap-12 md:grid-cols-2">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] opacity-60">Contact</p>
            <Words as="h2" text={`${site.cta}.`} className={`dh mt-6 block break-words text-5xl leading-[0.95] sm:text-8xl ${up}`} />
            <div className="mt-10 grid gap-2 text-sm opacity-80"><span>{site.contact.phone}</span><span>{site.contact.hours}</span><span>{site.city}</span></div>
          </div>
          <Up><div className="rounded-[var(--r)] p-6 sm:p-8" style={{ background: "var(--bg)", color: "var(--ink)" }}><BookingForm site={site} fields={["name", "phone", "email", "note"]} /></div></Up>
        </div>
      </section>
      <footer className="dwrap pb-24 pt-12">
        <p className={`dh text-[14vw] leading-[0.85] md:text-[10vw] ${up}`}>{site.name}</p>
        <p className="mt-6 border-t dline pt-6 text-xs dmut">© 2026 {site.name} · Concept website designed and built by Muhammad Bilal · Photos: Unsplash</p>
      </footer>
    </div>
  );
}
