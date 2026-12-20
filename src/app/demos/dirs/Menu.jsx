"use client";
import { useEffect, useRef, useState } from "react";
import { img } from "../../work/data/photos";
import { Icon } from "../parts";
import { content } from "../content";
import { Up, Words, Reveal, Parallax, VMarquee, CursorList, DragRow, Magnetic, Progress, motion, AnimatePresence, useScroll, useTransform, ease } from "../motion";

// Menu-first: rotating dish hero, tabbed menu with cursor previews, parallax story, visit map, reservation picker.
export default function Menu({ site, v = 0 }) {
  const c = content(site);
  const up = site.theme.upper ? "uppercase" : "";
  const hero = useRef(null);
  const { scrollYProgress } = useScroll({ target: hero, offset: ["start start", "end start"] });
  const rot = useTransform(scrollYProgress, [0, 1], [0, 140]);
  const plateY = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);
  const rotSoft = useTransform(rot, (r) => r * 0.25);
  const cats = site.menu ? Object.keys(site.menu) : ["Menu"];
  const [tab, setTab] = useState(cats[0]);
  const items = c.menuItems.length ? c.menuItems.filter((m) => m.cat === tab).map((m, i) => ({ ...m, img: c.pic(i + cats.indexOf(tab) * 3 + 1) })) : c.offers;
  const dark = v === 0;
  const loud = v === 1 || v === 3;

  return (
    <div id="top">
      <Progress />
      <header className="absolute inset-x-0 top-0 z-40">
        <div className="dwrap grid h-20 grid-cols-[1fr_auto_1fr] items-center text-sm font-semibold" style={dark ? { color: "#fff" } : {}}>
          <nav className="hidden gap-6 md:flex"><a href="#menu">Menu</a><a href="#story">Story</a></nav>
          <a href="#top" className={`dh col-start-2 text-2xl ${up}`}>{site.name}</a>
          <div className="flex items-center justify-end gap-6"><a href="#visit" className="hidden md:inline">Visit</a><a href="#reserve" className="dbtn !rounded-full !py-2.5 text-sm">{site.cta}</a></div>
        </div>
      </header>

      {/* hero */}
      <section ref={hero} className="relative min-h-[100svh] overflow-hidden pt-24" style={dark ? { background: "var(--ink)", color: "var(--bg)" } : {}}>
        <div className="dwrap grid min-h-[calc(100svh-6rem)] items-center gap-10 pb-16 md:grid-cols-2">
          <div className="relative z-10">
            <Up><span className="dpill">{site.hero.eyebrow}</span></Up>
            <Words as="h1" inView={false} d={0.2} text={site.hero.title} className={`dh mt-6 block ${loud ? "text-[15vw] uppercase leading-[0.85] md:text-[7.5vw]" : "text-[12vw] leading-[0.95] md:text-[5.8vw]"} ${up}`} />
            <Up d={0.6}><p className={`mt-6 max-w-md text-lg ${dark ? "opacity-75" : "dmut"}`}>{site.hero.text}</p></Up>
            <Up d={0.75} className="mt-8 flex flex-wrap gap-3"><Magnetic><a href="#reserve" className="dbtn !rounded-full !px-7 !py-4">{site.cta} <Icon n="arrow" className="h-4 w-4" /></a></Magnetic><a href="#menu" className="dbtn2 !rounded-full !px-7 !py-4">See the menu</a></Up>
          </div>
          <div className="relative mx-auto aspect-square w-full max-w-[640px]">
            {v === 2 ? (
              <>
                <motion.div className="absolute inset-[8%] overflow-hidden rounded-[45%_55%_52%_48%]" style={{ rotate: rotSoft }}><img src={img(c.pic(0), 1200)} alt={site.name} className="h-full w-full object-cover" /></motion.div>
                <Parallax amount={-60} className="absolute -left-4 bottom-4 w-[38%]"><div className="aspect-square overflow-hidden rounded-full border-8" style={{ borderColor: "var(--bg)" }}><img src={img(c.pic(1), 600)} alt="" className="h-full w-full object-cover" /></div></Parallax>
              </>
            ) : (
              <motion.div className="absolute inset-0" style={{ y: plateY }}>
                <motion.div className="absolute inset-[6%] overflow-hidden rounded-full shadow-[0_40px_120px_-30px_rgba(0,0,0,.6)]" style={{ rotate: rot }}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={img(c.pic(0), 1400)} alt={site.name} className="h-full w-full scale-110 object-cover" />
                </motion.div>
                <svg viewBox="0 0 200 200" className="absolute inset-0 h-full w-full" aria-hidden="true"><circle cx="100" cy="100" r="98" fill="none" stroke="currentColor" strokeOpacity=".2" strokeDasharray="2 6" /></svg>
              </motion.div>
            )}
            {c.offers.slice(0, 3).map((o, i) => (
              <motion.span key={o.t} className="absolute z-10 rounded-full px-4 py-2 text-sm font-semibold shadow-lg" style={{ background: i === 1 ? "var(--ac)" : "var(--bg)", color: i === 1 ? "var(--on)" : "var(--ink)", ...[{ top: "8%", left: "-2%" }, { top: "46%", right: "-4%" }, { bottom: "6%", left: "18%" }][i] }} initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1, y: [0, -8, 0] }} transition={{ opacity: { delay: 1 + i * 0.2 }, scale: { delay: 1 + i * 0.2 }, y: { duration: 3 + i, repeat: Infinity, ease: "easeInOut" } }}>
                {o.t}{o.p ? ` · ${o.p}` : ""}
              </motion.span>
            ))}
            {loud && <motion.span className="absolute right-[6%] top-[4%] z-10 grid h-28 w-28 place-items-center rounded-full text-center text-sm font-black uppercase leading-tight" style={{ background: "var(--alt)", color: "var(--ink)" }} animate={{ rotate: [-8, 8, -8] }} transition={{ duration: 4, repeat: Infinity }}>Made<br />fresh<br />daily</motion.span>}
          </div>
        </div>
      </section>

      <div className="border-y dline py-5" style={{ background: "var(--ac)", color: "var(--on)" }}>
        <VMarquee base={-2}>{[0, 1].map((k) => <span key={k} className={`dh flex items-center gap-8 pr-8 text-3xl sm:text-5xl ${up}`}>{[...cats, site.hero.eyebrow, site.city].map((t) => <span key={t} className="flex items-center gap-8">{t}<span>✺</span></span>)}</span>)}</VMarquee>
      </div>

      {/* menu */}
      <section id="menu" className="dwrap py-24">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <Words as="h2" text="On the menu" className={`dh block text-6xl sm:text-8xl ${up}`} />
          <div className="flex gap-1 rounded-full p-1" style={{ background: "var(--sf)" }} role="tablist">
            {cats.map((t) => (
              <button key={t} type="button" role="tab" aria-selected={tab === t} onClick={() => setTab(t)} className="relative rounded-full px-5 py-2.5 text-sm font-semibold">
                {tab === t && <motion.span layoutId={`tab-${site.slug}`} className="absolute inset-0 rounded-full" style={{ background: "var(--ink)" }} transition={{ type: "spring", stiffness: 380, damping: 30 }} />}
                <span className="relative" style={{ color: tab === t ? "var(--bg)" : undefined }}>{t}</span>
              </button>
            ))}
          </div>
        </div>
        <AnimatePresence mode="wait">
          <motion.div key={tab} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.4, ease }}>
            <CursorList className="mt-10" items={items} renderRow={(m, i, hover) => (
              <div className="flex items-center gap-4 border-b dline py-6">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={img(m.img, 200)} alt="" className="h-16 w-16 shrink-0 rounded-full object-cover md:hidden" loading="lazy" />
                <div className="flex-1">
                  <div className="flex items-baseline">
                    <span className={`dh text-2xl transition-colors sm:text-4xl ${up}`} style={{ color: hover ? "var(--ac)" : undefined }}>{m.t}</span>
                    <span className="ddots hidden sm:block" />
                    <span className="dh ml-auto text-2xl sm:ml-0 sm:text-3xl">{m.p}</span>
                  </div>
                  <p className="mt-1 dmut">{m.d}</p>
                </div>
              </div>
            )} />
          </motion.div>
        </AnimatePresence>
      </section>

      {/* story */}
      <section id="story" className="overflow-hidden py-24" style={{ background: "var(--sf)" }}>
        <div className="dwrap grid items-center gap-12 md:grid-cols-2">
          <div className="relative h-[80vh] min-h-[480px]">
            <Parallax amount={90} className="absolute left-0 top-[5%] w-[58%]"><Reveal id={c.pic(2)} className="aspect-[3/4] rounded-[var(--r)]" /></Parallax>
            <Parallax amount={-60} className="absolute right-0 top-[25%] w-[46%]"><Reveal id={c.pic(3)} className="aspect-square rounded-[var(--r)]" from="right" d={0.15} /></Parallax>
            <Parallax amount={30} className="absolute bottom-0 left-[22%] w-[40%]"><Reveal id={c.pic(4)} className="aspect-[4/3] rounded-[var(--r)]" from="left" d={0.3} /></Parallax>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] dac">Our story</p>
            <Words as="h2" text="Made by people who care" className={`dh mt-5 block text-5xl leading-[0.98] sm:text-7xl ${up}`} />
            <Up d={0.2}><p className="mt-8 text-xl leading-relaxed dmut">{c.story}</p></Up>
          </div>
        </div>
      </section>

      {/* signatures */}
      <section className="dwrap py-24">
        <Words as="h2" text="House favourites" className={`dh block text-5xl sm:text-7xl ${up}`} />
        <DragRow className="mt-4" itemClass="w-[72%] sm:w-[40%] lg:w-[28%]" label="House favourites">
          {c.offers.slice(0, 7).map((o, i) => (
            <figure key={o.t + i} className="group">
              <div className="aspect-[3/4] overflow-hidden rounded-[var(--r)]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={img(c.pic(i + 2), 800)} alt={o.t} loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-110 group-hover:rotate-1" />
              </div>
              <figcaption className="mt-4 flex justify-between gap-4"><span className={`dh text-xl ${up}`}>{o.t}</span><span className="font-semibold dac">{o.p}</span></figcaption>
            </figure>
          ))}
        </DragRow>
      </section>

      {/* visit */}
      <section id="visit" className="py-24" style={{ background: "var(--ink)", color: "var(--bg)" }}>
        <div className="dwrap grid items-center gap-12 md:grid-cols-2">
          <div>
            <Words as="h2" text="Come and visit" className={`dh block text-6xl sm:text-7xl ${up}`} />
            <div className="mt-8 grid gap-3 text-lg opacity-85"><span className="flex items-center gap-3"><Icon n="pin" /> {site.city}</span><span className="flex items-center gap-3"><Icon n="clock" /> {site.contact.hours}</span><span className="flex items-center gap-3"><Icon n="phone" /> {site.contact.phone}</span></div>
          </div>
          <MapArt />
        </div>
      </section>

      <Reserve site={site} up={up} />

      <section className="dwrap grid gap-8 py-20 md:grid-cols-2">
        {c.quotes.map((q, i) => <Up key={q.n} d={i * 0.1}><p className={`dh text-3xl leading-snug ${up}`}>&ldquo;{q.q}&rdquo;</p><p className="mt-4 text-sm dmut">{q.n} · {q.r}</p></Up>)}
        <p className="text-xs dmut md:col-span-2">Sample reviews for this concept design.</p>
      </section>
      <footer className="border-t dline">
        <div className="dwrap flex flex-wrap items-end justify-between gap-6 py-12 pb-24"><p className={`dh text-6xl sm:text-8xl ${up}`}>{site.name}</p><p className="text-sm dmut">© 2026 · Concept site by Muhammad Bilal · Photos: Unsplash</p></div>
      </footer>
    </div>
  );
}

function MapArt() {
  return (
    <div className="relative aspect-[4/3] overflow-hidden rounded-[var(--r)]" style={{ background: "color-mix(in srgb, var(--bg) 8%, transparent)" }} aria-label="Map showing our location" role="img">
      <svg viewBox="0 0 400 300" className="h-full w-full" aria-hidden="true">
        {[40, 110, 190, 260, 330].map((x, i) => <path key={x} d={`M${x} 0 C ${x + 30} 120, ${x - 20} 180, ${x + 10} 300`} stroke="currentColor" strokeOpacity=".18" strokeWidth={i === 2 ? 10 : 4} fill="none" />)}
        {[50, 120, 200, 250].map((y, i) => <path key={y} d={`M0 ${y} C 120 ${y + 20}, 260 ${y - 25}, 400 ${y + 10}`} stroke="currentColor" strokeOpacity=".18" strokeWidth={i === 1 ? 10 : 4} fill="none" />)}
        <path d="M0 230 Q 120 180 220 220 T 400 190 L 400 300 L 0 300 Z" fill="var(--ac)" fillOpacity=".25" />
      </svg>
      <span className="absolute left-[52%] top-[40%] -translate-x-1/2 -translate-y-full">
        <span className="absolute left-1/2 top-full h-10 w-10 -translate-x-1/2 -translate-y-1/2 animate-ping rounded-full" style={{ background: "var(--ac)", opacity: 0.4 }} />
        <span className="relative grid h-12 w-12 place-items-center rounded-full rounded-bl-none shadow-xl" style={{ background: "var(--ac)", color: "var(--on)", transform: "rotate(-45deg)" }}><span style={{ transform: "rotate(45deg)" }}>★</span></span>
      </span>
    </div>
  );
}

function Reserve({ site, up }) {
  const [days, setDays] = useState([]);
  useEffect(() => setDays(Array.from({ length: 7 }, (_, i) => { const d = new Date(); d.setDate(d.getDate() + i); return d; })), []);
  const [day, setDay] = useState(0);
  const [size, setSize] = useState(2);
  const [time, setTime] = useState("19:30");
  const [done, setDone] = useState(false);
  const times = ["17:30", "18:00", "18:45", "19:30", "20:15", "21:00"];
  return (
    <section id="reserve" className="dwrap py-24">
      <div className="grid gap-10 rounded-[calc(var(--r)*1.5)] p-6 sm:p-12 md:grid-cols-[1fr_1.3fr] [&>*]:min-w-0" style={{ background: "var(--sf)" }}>
        <div><Words as="h2" text={site.cta} className={`dh block text-5xl sm:text-7xl ${up}`} /><p className="mt-6 dmut">Pick a day, a time and how many of you. We&apos;ll hold the table for 15 minutes.</p></div>
        <AnimatePresence mode="wait">
          {done ? (
            <motion.div key="ok" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="grid place-items-center text-center">
              <div><div className="mx-auto grid h-16 w-16 place-items-center rounded-full" style={{ background: "var(--ac)", color: "var(--on)" }}><Icon n="check" className="h-8 w-8" /></div><p className="dh mt-5 text-3xl">Table for {size}, {days[day]?.toLocaleDateString("en-GB", { weekday: "long" })} at {time}</p><p className="mt-2 text-sm dmut">This is a concept site, so nothing was booked.</p><button type="button" onClick={() => setDone(false)} className="dbtn2 mt-6">Change booking</button></div>
            </motion.div>
          ) : (
            <motion.div key="form" exit={{ opacity: 0 }} className="grid min-w-0 gap-6 [&>*]:min-w-0">
              <div><p className="text-sm font-semibold">Day</p><div className="mt-3 flex gap-2 overflow-x-auto pb-1">{days.map((d, i) => <button key={i} type="button" onClick={() => setDay(i)} className="min-w-[64px] rounded-2xl border px-3 py-3 text-center text-sm transition" style={day === i ? { background: "var(--ink)", color: "var(--bg)", borderColor: "var(--ink)" } : { borderColor: "color-mix(in srgb, var(--ink) 15%, transparent)" }}><span className="block text-xs opacity-70">{d.toLocaleDateString("en-GB", { weekday: "short" })}</span><span className="dh text-xl">{d.getDate()}</span></button>)}</div></div>
              <div><p className="text-sm font-semibold">Time</p><div className="mt-3 flex flex-wrap gap-2">{times.map((t) => <button key={t} type="button" onClick={() => setTime(t)} className="rounded-full border px-4 py-2 text-sm font-semibold transition" style={time === t ? { background: "var(--ac)", color: "var(--on)", borderColor: "var(--ac)" } : { borderColor: "color-mix(in srgb, var(--ink) 15%, transparent)" }}>{t}</button>)}</div></div>
              <div className="flex items-center justify-between"><p className="text-sm font-semibold">Guests</p><div className="flex items-center gap-4"><button type="button" aria-label="Fewer guests" onClick={() => setSize(Math.max(1, size - 1))} className="grid h-11 w-11 place-items-center rounded-full border dline text-xl">−</button><motion.span key={size} initial={{ y: -10, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="dh w-8 text-center text-3xl">{size}</motion.span><button type="button" aria-label="More guests" onClick={() => setSize(Math.min(12, size + 1))} className="grid h-11 w-11 place-items-center rounded-full border dline text-xl">+</button></div></div>
              <button type="button" onClick={() => setDone(true)} className="dbtn !rounded-full !py-4">{site.cta} <Icon n="arrow" className="h-4 w-4" /></button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
