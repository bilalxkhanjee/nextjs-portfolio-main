"use client";
import { useRef, useState } from "react";
import { Icon } from "../parts";
import { Scene3D } from "../three";
import { content } from "../content";
import { Up, Words, VMarquee, Count, Fold, Magnetic, Progress, motion, AnimatePresence, useScroll, useTransform, useInView, ease } from "../motion";

// Product: aurora hero, tilting coded dashboard, logo marquee, bento micro-interactions, steps, animated pricing.
export default function Product({ site, v = 0 }) {
  const c = content(site);
  const dark = v === 1 || v === 4;
  const centred = v !== 2 && v !== 3;
  const hero = useRef(null);
  const { scrollYProgress } = useScroll({ target: hero, offset: ["start start", "end start"] });
  const tilt = useTransform(scrollYProgress, [0, 0.5], [18, 0]);
  const dashY = useTransform(scrollYProgress, [0, 1], [0, -80]);
  const [yearly, setYearly] = useState(false);
  const logos = c.logos.length ? c.logos : ["Northwind", "Hexa", "Lumen", "Stackly", "Orbit", "Brightpath"];
  const plans = c.plans.length ? c.plans : c.offers.slice(0, 3).map((o, i) => ({ n: o.t, p: o.p || ["$49", "$99", "Custom"][i], py: o.p || ["$39", "$79", "Custom"][i], f: [o.d, "Dedicated support", i ? "Priority response" : "Email support"], hot: i === 1 }));
  const shell = dark ? { background: "#07080C", color: "#ECEEF5" } : {};

  return (
    <div id="top" style={shell} className="relative overflow-x-clip">
      <Progress />
      <header className="sticky top-0 z-50 border-b backdrop-blur-xl" style={{ borderColor: dark ? "rgba(255,255,255,.08)" : "color-mix(in srgb, var(--ink) 8%, transparent)", background: dark ? "rgba(7,8,12,.7)" : "color-mix(in srgb, var(--bg) 75%, transparent)" }}>
        <div className="dwrap flex h-16 items-center justify-between">
          <a href="#top" className="flex items-center gap-2"><span className="grid h-8 w-8 place-items-center rounded-lg text-sm font-black" style={{ background: "var(--ac)", color: "var(--on)" }}>{site.name[0]}</span><span className="dh text-lg">{site.name}</span></a>
          <nav className="hidden gap-8 text-sm opacity-80 md:flex"><a href="#features">Product</a><a href="#how">How it works</a><a href="#pricing">Pricing</a><a href="#faq">FAQ</a></nav>
          <div className="flex items-center gap-3"><a href="#pricing" className="hidden text-sm opacity-80 sm:inline">Sign in</a><Magnetic><a href="#pricing" className="dbtn !rounded-full !py-2 text-sm">{site.cta}</a></Magnetic></div>
        </div>
      </header>

      {/* hero */}
      <section ref={hero} className="relative isolate overflow-hidden pb-10 pt-20 sm:pt-28">
        <Aurora dark={dark} />
        {centred && <Scene3D kind="particles" className={`pointer-events-none absolute inset-x-0 top-0 -z-10 h-[90vh] [mask-image:radial-gradient(ellipse_at_center,transparent_18%,black_60%)] ${dark ? "opacity-90" : "opacity-50"}`} />}
        <div className="pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]" style={{ backgroundImage: `linear-gradient(${dark ? "rgba(255,255,255,.06)" : "rgba(0,0,0,.05)"} 1px, transparent 1px), linear-gradient(90deg, ${dark ? "rgba(255,255,255,.06)" : "rgba(0,0,0,.05)"} 1px, transparent 1px)`, backgroundSize: "56px 56px" }} />
        <div className={`dwrap relative ${centred ? "text-center" : "grid items-center gap-12 lg:grid-cols-[1fr_1.15fr]"}`}>
          <div>
            <Up><a href="#features" className={`relative inline-flex items-center gap-2 overflow-hidden rounded-full border px-4 py-1.5 text-sm ${centred ? "" : ""}`} style={{ borderColor: dark ? "rgba(255,255,255,.15)" : "color-mix(in srgb, var(--ink) 12%, transparent)" }}><span className="rounded-full px-2 py-0.5 text-xs font-bold" style={{ background: "var(--ac)", color: "var(--on)" }}>New</span>{site.hero.eyebrow} →<span className="shine absolute inset-0" /></a></Up>
            <Words as="h1" inView={false} d={0.15} text={site.hero.title} className={`dh mt-7 block text-[12vw] leading-[0.98] sm:text-6xl lg:text-7xl ${centred ? "mx-auto max-w-4xl" : ""}`} />
            <Up d={0.5}><p className={`mt-6 text-lg opacity-70 ${centred ? "mx-auto max-w-2xl" : "max-w-lg"}`}>{site.hero.text}</p></Up>
            <Up d={0.65} className={`mt-9 flex flex-wrap gap-3 ${centred ? "justify-center" : ""}`}><Magnetic><a href="#pricing" className="dbtn !rounded-full !px-7 !py-4">{site.cta} <Icon n="arrow" className="h-4 w-4" /></a></Magnetic><a href="#how" className="dbtn2 !rounded-full !px-7 !py-4">See how it works</a></Up>
            <Up d={0.8}><p className={`mt-5 text-sm opacity-50 ${centred ? "" : ""}`}>No credit card · Set up in minutes</p></Up>
          </div>
          <motion.div className={centred ? "mx-auto mt-16 max-w-5xl" : ""} style={{ rotateX: centred ? tilt : 0, y: dashY, transformPerspective: 1200 }}>
            <Dashboard site={site} c={c} dark={dark} />
          </motion.div>
        </div>
      </section>

      {/* logos */}
      <section className="py-12">
        <p className="text-center text-sm opacity-50">Trusted by teams at</p>
        <VMarquee base={-1.5} className="mt-6 [mask-image:linear-gradient(90deg,transparent,black_15%,black_85%,transparent)]">
          {[0, 1].map((k) => <span key={k} className="flex items-center gap-16 pr-16">{logos.map((l, i) => <span key={l} className="dh flex items-center gap-2 text-2xl opacity-50"><span className="h-6 w-6" style={{ borderRadius: ["50%", "6px", "50% 0", "2px 50%"][i % 4], background: "currentColor" }} />{l}</span>)}</span>)}
        </VMarquee>
      </section>

      {/* bento */}
      <section id="features" className="dwrap py-24">
        <div className="text-center"><p className="text-sm font-semibold dac">Everything in one place</p><Words as="h2" text="Built to save you hours" className="dh mx-auto mt-3 block max-w-3xl text-5xl sm:text-6xl" /></div>
        <div className="mt-14 grid gap-4 md:grid-cols-6">
          {c.offers.slice(0, 6).map((o, i) => (
            <Up key={o.t} d={(i % 3) * 0.08} className={["md:col-span-4", "md:col-span-2", "md:col-span-2", "md:col-span-2", "md:col-span-2", "md:col-span-6"][i]}>
              <div className="group relative h-full overflow-hidden rounded-[22px] border p-7 transition hover:-translate-y-1" style={{ borderColor: dark ? "rgba(255,255,255,.08)" : "color-mix(in srgb, var(--ink) 8%, transparent)", background: dark ? "rgba(255,255,255,.03)" : "var(--sf)" }}>
                <div className="h-36"><Micro i={i} dark={dark} /></div>
                <h3 className="dh mt-6 text-2xl">{o.t}</h3>
                <p className="mt-2 opacity-65">{o.d}</p>
                <span className="pointer-events-none absolute -right-20 -top-20 h-48 w-48 rounded-full opacity-0 blur-3xl transition duration-700 group-hover:opacity-60" style={{ background: "var(--ac)" }} />
              </div>
            </Up>
          ))}
        </div>
      </section>

      {/* how */}
      <section id="how" className="dwrap py-24">
        <Words as="h2" text="Up and running in three steps" className="dh block max-w-3xl text-5xl sm:text-6xl" />
        <Steps steps={c.steps.slice(0, 3)} dark={dark} />
      </section>

      {/* metrics */}
      <section className="py-20" style={{ background: "var(--ac)", color: "var(--on)" }}>
        <div className="dwrap grid gap-10 sm:grid-cols-3">
          {(c.stats.length ? c.stats : [["10k+", "teams"]]).map(([n, l]) => <div key={l}><p className="dh text-6xl sm:text-7xl"><Count value={n} /></p><p className="mt-2 opacity-80">{l}</p></div>)}
        </div>
      </section>

      {/* pricing */}
      <section id="pricing" className="dwrap py-24">
        <div className="text-center">
          <Words as="h2" text="Simple, honest pricing" className="dh block text-5xl sm:text-6xl" />
          <div className="mt-8 inline-flex rounded-full border p-1" style={{ borderColor: dark ? "rgba(255,255,255,.12)" : "color-mix(in srgb, var(--ink) 12%, transparent)" }}>
            {["Monthly", "Yearly"].map((t, i) => (
              <button key={t} type="button" onClick={() => setYearly(!!i)} className="relative rounded-full px-6 py-2 text-sm font-semibold" aria-pressed={yearly === !!i}>
                {yearly === !!i && <motion.span layoutId={`bill-${site.slug}`} className="absolute inset-0 rounded-full" style={{ background: "var(--ac)" }} transition={{ type: "spring", stiffness: 400, damping: 30 }} />}
                <span className="relative" style={{ color: yearly === !!i ? "var(--on)" : undefined }}>{t}{i ? " · save 20%" : ""}</span>
              </button>
            ))}
          </div>
        </div>
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {plans.map((p, i) => (
            <Up key={p.n} d={i * 0.1}>
              <div className={`relative flex h-full flex-col rounded-[22px] p-8 ${p.hot ? "shadow-2xl md:-translate-y-4" : "border"}`} style={p.hot ? { background: "var(--ink)", color: "var(--bg)", ...(dark ? { background: "#fff", color: "#07080C" } : {}) } : { borderColor: dark ? "rgba(255,255,255,.1)" : "color-mix(in srgb, var(--ink) 10%, transparent)" }}>
                {p.hot && <span className="absolute -top-3 left-8 rounded-full px-3 py-1 text-xs font-bold" style={{ background: "var(--ac)", color: "var(--on)" }}>Most popular</span>}
                <p className="font-semibold">{p.n}</p>
                <div className="mt-4 h-16 overflow-hidden">
                  <AnimatePresence mode="wait"><motion.p key={yearly ? "y" : "m"} initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -40, opacity: 0 }} transition={{ duration: 0.35, ease }} className="dh text-5xl">{yearly ? p.py || p.p : p.p}</motion.p></AnimatePresence>
                </div>
                <ul className="mt-4 grid flex-1 gap-3 text-sm">{p.f.map((f) => <li key={f} className="flex gap-2"><Icon n="check" className="mt-0.5 h-4 w-4 shrink-0" style={{}} />{f}</li>)}</ul>
                <a href="#top" className="mt-8 rounded-full px-6 py-3.5 text-center font-semibold" style={p.hot ? { background: "var(--ac)", color: "var(--on)" } : { border: "1.5px solid currentColor" }}>Get started</a>
              </div>
            </Up>
          ))}
        </div>
      </section>

      {c.faqs.length > 0 && (
        <section id="faq" className="dwrap max-w-3xl py-20">
          <h2 className="dh text-center text-5xl">FAQ</h2>
          <div className="mt-10 divide-y border-y" style={{ borderColor: dark ? "rgba(255,255,255,.1)" : undefined }}>{c.faqs.map(([q, a]) => <Fold key={q} q={q} a={a} />)}</div>
        </section>
      )}

      <section className="relative isolate overflow-hidden py-28 text-center">
        <Aurora dark={dark} />
        <Scene3D kind="glass" className="pointer-events-none absolute inset-0 -z-10 opacity-90" />
        <div className="dwrap relative"><Words as="h2" text={`Start with ${site.name} today`} className="dh mx-auto block max-w-3xl text-5xl sm:text-7xl" /><Up d={0.3} className="mt-10"><Magnetic><a href="#pricing" className="dbtn !rounded-full !px-9 !py-5 text-lg">{site.cta} <Icon n="arrow" className="h-5 w-5" /></a></Magnetic></Up></div>
      </section>
      <footer className="border-t py-10 pb-24 text-sm opacity-60" style={{ borderColor: dark ? "rgba(255,255,255,.08)" : "color-mix(in srgb, var(--ink) 8%, transparent)" }}>
        <div className="dwrap flex flex-wrap justify-between gap-4"><span>© 2026 {site.name}</span><span>Concept product site by Muhammad Bilal</span></div>
      </footer>
      <style dangerouslySetInnerHTML={{ __html: `.shine{background:linear-gradient(110deg,transparent 35%,rgba(255,255,255,.45) 50%,transparent 65%);transform:translateX(-100%);animation:shine 3.5s ease-in-out infinite}@keyframes shine{60%,100%{transform:translateX(100%)}}@keyframes aur{0%,100%{transform:translate(0,0) scale(1)}50%{transform:translate(8%,6%) scale(1.15)}}@media (prefers-reduced-motion:reduce){.shine,.aur{animation:none!important}}` }} />
    </div>
  );
}

function Aurora({ dark }) {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {[["-10%", "-20%", "var(--ac)", 0], ["40%", "-30%", "var(--alt)", 4], ["70%", "10%", dark ? "#5B4BFF" : "#7DD3FC", 8]].map(([l, t, col, d], i) => (
        <span key={i} className="aur absolute h-[60vh] w-[60vh] rounded-full blur-[110px]" style={{ left: l, top: t, background: col, opacity: dark ? 0.35 : 0.22, animation: `aur 16s ease-in-out ${-d}s infinite` }} />
      ))}
    </div>
  );
}

function Dashboard({ site, c, dark }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const bars = [40, 62, 48, 75, 58, 88, 70, 95, 80, 99, 84, 92];
  const panel = dark ? { background: "#10121A", borderColor: "rgba(255,255,255,.08)" } : { background: "#fff", borderColor: "rgba(0,0,0,.08)" };
  return (
    <div ref={ref} className="overflow-hidden rounded-[20px] border p-2 shadow-[0_40px_120px_-40px_rgba(0,0,0,.5)]" style={panel}>
      <div className="flex items-center gap-1.5 px-3 py-2"><span className="h-2.5 w-2.5 rounded-full bg-[#FF5F57]" /><span className="h-2.5 w-2.5 rounded-full bg-[#FEBC2E]" /><span className="h-2.5 w-2.5 rounded-full bg-[#28C840]" /><span className="ml-3 text-xs opacity-50">app.{site.slug.split("-")[0]}.com</span></div>
      <div className="grid gap-3 rounded-[14px] p-3 text-left sm:grid-cols-[150px_1fr]" style={{ background: dark ? "#0B0D13" : "#F7F8FA", color: dark ? "#ECEEF5" : "#111" }}>
        <aside className="hidden flex-col gap-1 text-xs sm:flex">{["Overview", ...c.offers.slice(0, 4).map((o) => o.t.split(" ").slice(0, 2).join(" ")), "Settings"].map((t, i) => <span key={t + i} className="rounded-lg px-3 py-2" style={i === 0 ? { background: "var(--ac)", color: "var(--on)" } : { opacity: 0.6 }}>{t}</span>)}</aside>
        <div className="grid gap-3">
          <div className="grid grid-cols-3 gap-3">
            {(c.stats.length ? c.stats : [["98%", "uptime"], ["2.4k", "users"], ["4.9", "rating"]]).slice(0, 3).map(([n, l]) => (
              <div key={l} className="rounded-xl border p-3" style={panel}><p className="text-[10px] opacity-55 sm:text-xs">{l}</p><p className="dh mt-1 text-lg sm:text-2xl"><Count value={n} /></p></div>
            ))}
          </div>
          <div className="grid gap-3 sm:grid-cols-[1.6fr_1fr]">
            <div className="rounded-xl border p-3" style={panel}>
              <p className="text-xs opacity-55">Last 12 weeks</p>
              <svg viewBox="0 0 300 110" className="mt-2 h-28 w-full" aria-hidden="true">
                <defs><linearGradient id={`g-${site.slug}`} x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="var(--ac)" stopOpacity=".35" /><stop offset="1" stopColor="var(--ac)" stopOpacity="0" /></linearGradient></defs>
                <motion.path d="M0 90 C 30 80, 50 85, 75 66 S 120 70, 150 48 S 200 52, 225 34 S 270 20, 300 12 L300 110 L0 110Z" fill={`url(#g-${site.slug})`} initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ delay: 1, duration: 1 }} />
                <motion.path d="M0 90 C 30 80, 50 85, 75 66 S 120 70, 150 48 S 200 52, 225 34 S 270 20, 300 12" fill="none" stroke="var(--ac)" strokeWidth="3" strokeLinecap="round" initial={{ pathLength: 0 }} animate={inView ? { pathLength: 1 } : {}} transition={{ duration: 1.8, ease }} />
              </svg>
            </div>
            <div className="flex items-end gap-1.5 rounded-xl border p-3" style={panel}>
              {bars.map((h, i) => <motion.span key={i} className="flex-1 rounded-t" style={{ background: i === bars.length - 3 ? "var(--ac)" : dark ? "rgba(255,255,255,.18)" : "rgba(0,0,0,.12)" }} initial={{ height: 0 }} animate={inView ? { height: `${h}%` } : {}} transition={{ delay: 0.4 + i * 0.05, duration: 0.6, ease }} />)}
            </div>
          </div>
          <div className="rounded-xl border p-3 text-xs" style={panel}>
            {c.offers.slice(0, 3).map((o, i) => (
              <motion.div key={o.t} className="flex items-center justify-between gap-3 border-b py-2 last:border-0" style={{ borderColor: dark ? "rgba(255,255,255,.06)" : "rgba(0,0,0,.06)" }} initial={{ opacity: 0, x: -10 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ delay: 1.2 + i * 0.15 }}>
                <span className="truncate">{o.t}</span><span className="rounded-full px-2 py-0.5 font-semibold" style={{ background: "color-mix(in srgb, var(--ac) 18%, transparent)", color: "var(--ac)" }}>{["Done", "Running", "Scheduled"][i]}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// Six small looping visuals for the bento cards
function Micro({ i, dark }) {
  const fg = dark ? "rgba(255,255,255,.14)" : "rgba(0,0,0,.08)";
  if (i === 0) return (
    <div className="flex h-full items-end gap-2">{[30, 55, 40, 70, 52, 85, 64, 95].map((h, k) => <motion.span key={k} className="flex-1 rounded-md" style={{ background: k === 7 ? "var(--ac)" : fg }} initial={{ height: "10%" }} whileInView={{ height: `${h}%` }} viewport={{ once: true }} transition={{ delay: k * 0.07, duration: 0.7, ease }} />)}</div>
  );
  if (i === 1) return (
    <div className="grid h-full place-items-center"><svg viewBox="0 0 120 120" className="h-32 w-32"><circle cx="60" cy="60" r="48" fill="none" stroke={fg} strokeWidth="12" /><motion.circle cx="60" cy="60" r="48" fill="none" stroke="var(--ac)" strokeWidth="12" strokeLinecap="round" transform="rotate(-90 60 60)" initial={{ pathLength: 0 }} whileInView={{ pathLength: 0.82 }} viewport={{ once: true }} transition={{ duration: 1.6, ease }} /><text x="60" y="68" textAnchor="middle" fontSize="24" fontWeight="700" fill="currentColor">82%</text></svg></div>
  );
  if (i === 2) return (
    <div className="grid h-full content-center gap-3">{[1, 0, 1].map((on, k) => <div key={k} className="flex items-center justify-between rounded-xl px-4 py-2.5" style={{ background: fg }}><span className="h-2 w-20 rounded-full" style={{ background: dark ? "rgba(255,255,255,.3)" : "rgba(0,0,0,.2)" }} /><motion.span className="relative h-6 w-11 rounded-full" animate={{ background: on ? "var(--ac)" : dark ? "rgba(255,255,255,.2)" : "rgba(0,0,0,.18)" }}><motion.span className="absolute top-1 h-4 w-4 rounded-full bg-white" animate={{ left: on ? 24 : 4 }} transition={{ repeat: Infinity, repeatType: "reverse", duration: 1.2, repeatDelay: 1.5 + k }} /></motion.span></div>)}</div>
  );
  if (i === 3) return (
    <div className="flex h-full flex-col justify-center gap-2 text-sm">{["Draft ready", "Sent to client", "Paid ✓"].map((t, k) => <motion.div key={t} className="flex items-center gap-3 rounded-xl px-4 py-2" style={{ background: fg }} initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: 0.3 + k * 0.35 }}><span className="h-2 w-2 rounded-full" style={{ background: "var(--ac)" }} />{t}</motion.div>)}</div>
  );
  if (i === 4) return (
    <div className="relative h-full overflow-hidden rounded-xl" style={{ background: fg }}><motion.div className="absolute inset-y-0 w-1/3" style={{ background: "linear-gradient(90deg,transparent,color-mix(in srgb, var(--ac) 50%, transparent),transparent)" }} animate={{ x: ["-100%", "300%"] }} transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }} /><div className="absolute inset-0 grid grid-cols-6 gap-2 p-4">{Array.from({ length: 18 }).map((_, k) => <span key={k} className="rounded" style={{ background: k % 5 === 0 ? "var(--ac)" : dark ? "rgba(255,255,255,.12)" : "rgba(0,0,0,.08)" }} />)}</div></div>
  );
  return (
    <div className="flex h-full items-center gap-4 overflow-hidden">{["Connect", "Automate", "Report", "Grow"].map((t, k) => <motion.div key={t} className="flex flex-1 items-center gap-3" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: k * 0.15 }}><span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl font-bold" style={{ background: k === 3 ? "var(--ac)" : fg, color: k === 3 ? "var(--on)" : undefined }}>{k + 1}</span><span className="font-semibold">{t}</span>{k < 3 && <span className="hidden h-px flex-1 sm:block" style={{ background: "currentColor", opacity: 0.2 }} />}</motion.div>)}</div>
  );
}

function Steps({ steps, dark }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 80%", "end 50%"] });
  const w = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  return (
    <div ref={ref} className="relative mt-14">
      <div className="absolute left-0 right-0 top-6 hidden h-px md:block" style={{ background: dark ? "rgba(255,255,255,.1)" : "rgba(0,0,0,.1)" }}><motion.div className="h-full" style={{ width: w, background: "var(--ac)" }} /></div>
      <div className="grid gap-10 md:grid-cols-3">
        {steps.map((s, i) => <Up key={s} d={i * 0.15}><span className="relative grid h-12 w-12 place-items-center rounded-full text-lg font-bold" style={{ background: "var(--ac)", color: "var(--on)" }}>{i + 1}</span><h3 className="dh mt-6 text-2xl">{s}</h3></Up>)}
      </div>
    </div>
  );
}
