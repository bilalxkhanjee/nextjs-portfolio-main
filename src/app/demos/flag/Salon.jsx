"use client";
import { useEffect, useRef, useState } from "react";
import "@fontsource-variable/archivo";
import "@fontsource-variable/inter-tight";
import { img } from "../../work/data/photos";
import { BackPill, ease } from "./kit";
import { motion, AnimatePresence, useScroll, useTransform, useInView, useMotionValue, useSpring } from "framer-motion";

/* The Velvet Room — benchmark site. Reference: Nova orange agency (duotone, two-tone caps headings, rounded panels). */
const C = { o1: "#FF8A00", o2: "#E8340C", o3: "#B81E05", ink: "#120804", text: "#1B1410", mute: "#857a74", soft: "#F4F1EF", white: "#fff" };
const H = { fontFamily: '"Archivo Variable", system-ui, sans-serif', fontWeight: 800, textTransform: "uppercase", letterSpacing: "-0.035em", lineHeight: 0.92 };
const P = {
  flip: "1633381521050-26bb467d9d5a", curl: "1535579710123-3c0f261c474e", blonde: "1524504388940-b1c1722653e1", pony: "1502823403499-6ccfcf4fb453",
  blue: "1690642143805-34aa01fdbba8", polka: "1603775020644-eb8decd79994", strap: "1606143412458-acc5f86de897", hat: "1581841064838-a470c740e8ee",
  short: "1495914510314-ba3164b1321f", glitter: "1563170446-9c3c0622d8a9", s1: "1672462478040-a5920e2c23d8", s2: "1771594836586-837aa05be563", s3: "1777125259057-67d1dae9caad", s4: "1762745103248-093916cce084",
  w1: "1634449571010-02389ed0f9b0", w2: "1580618672591-eb180b1a973f", w3: "1747832512459-5566e6d0ee5a",
};

/* ——— building blocks ——— */
function Duo({ id, w = 1200, className = "", alt = "", pos = "center", strong }) {
  return (
    <div className={`relative overflow-hidden ${className}`} style={{ background: `linear-gradient(160deg, ${C.o1}, ${C.o2} 55%, ${C.o3})` }}>
      <img src={img(id, w)} alt={alt} loading="lazy" className="absolute inset-0 h-full w-full object-cover" style={{ objectPosition: pos, filter: `grayscale(1) contrast(${strong ? 1.35 : 1.2}) brightness(1.05)`, mixBlendMode: "multiply" }} />
      <div className="pointer-events-none absolute inset-0" style={{ background: "radial-gradient(ellipse at 30% 20%, rgba(255,214,120,.55), transparent 55%)", mixBlendMode: "screen" }} />
    </div>
  );
}
function Reveal({ children, d = 0, y = 40, className = "" }) {
  const ref = useRef(null); const seen = useInView(ref, { once: true, margin: "-8% 0px" });
  return <motion.div ref={ref} className={className} initial={{ opacity: 0, y }} animate={seen ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.9, ease, delay: d }}>{children}</motion.div>;
}
function Pill({ id }) {
  return <span className="mx-[0.12em] inline-block h-[0.78em] w-[1.75em] translate-y-[0.06em] overflow-hidden rounded-full align-baseline"><Duo id={id} w={300} className="h-full w-full" /></span>;
}
function Heading({ a, b, pill, sub, light, center = true, small }) {
  return (
    <div className={center ? "text-center" : ""}>
      <Reveal><h2 className={small ? "text-[9vw] sm:text-[48px]" : "text-[9vw] sm:text-[52px] lg:text-[60px]"} style={{ ...H, color: light ? C.white : C.text }}>{a} {pill && <Pill id={pill} />}<br /><span style={{ color: C.o2 }}>{b}</span></h2></Reveal>
      {sub && <Reveal d={0.1}><p className={`mt-4 text-[15px] ${center ? "mx-auto" : ""} max-w-md`} style={{ color: light ? "rgba(255,255,255,.6)" : C.mute }}>{sub}</p></Reveal>}
    </div>
  );
}
function Arrow({ dark, size = 40 }) {
  return <span className="grid shrink-0 place-items-center rounded-full transition duration-500 group-hover:rotate-45" style={{ width: size, height: size, background: dark ? C.ink : C.o2, color: C.white }}><svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="M3 11 11 3M5 3h6v6" stroke="currentColor" strokeWidth="1.8" fill="none" strokeLinecap="round" /></svg></span>;
}
function Count({ to, suffix = "" }) {
  const ref = useRef(null); const seen = useInView(ref, { once: true }); const [n, setN] = useState(0);
  useEffect(() => { if (!seen) return; let f = 0; const id = setInterval(() => { f += 1; setN(Math.round((to * f) / 40)); if (f >= 40) clearInterval(id); }, 28); return () => clearInterval(id); }, [seen, to]);
  return <span ref={ref}>{n}{suffix}</span>;
}
function Logo({ className = "", color = "currentColor" }) {
  return <svg viewBox="0 0 24 24" className={className} aria-hidden="true"><path d="M3 4h5l4 9 4-9h5l-7 16h-4Z" fill={color} /></svg>;
}

/* ——— data ——— */
const WORK = [
  { tag: "Lived-in blonde", t: "Three-tone balayage", s: "Ama · 4 hours · £285", id: P.blonde },
  { tag: "Curl cut", t: "Defined curls, no frizz", s: "Yuki · 90 min · £95", id: P.curl, big: true },
  { tag: "Colour", t: "Electric copper", s: "Ama · 3 hours · £220", id: P.pony },
];
const SERVICES = [
  { n: "01", t: "Cut & finish", d: "Consultation, wash, precision cut and a blow-dry you can recreate at home.", p: "£68 – £95", style: "white" },
  { n: "02", t: "Colour", d: "Balayage, highlights, gloss and grey blending. Patch test 48 hours before.", p: "From £120", style: "orange" },
  { n: "03", t: "Curls & texture", d: "Dry cutting for curly and coily hair, curl definition and silk presses.", p: "From £95", style: "white" },
  { n: "04", t: "Repair", d: "K18 and Olaplex treatments for bleached, damaged or tired hair.", p: "From £45", style: "glass" },
];
const TEAM = [
  { n: "Ama Owusu", r: "Colour director", y: "14 years", k: "Lived-in blonde, copper, grey blending", id: P.s1, next: "Thu 10:30" },
  { n: "Leo Marsh", r: "Senior stylist", y: "9 years", k: "Short cuts, curtain fringes, textured crops", id: P.s2, next: "Today 16:15" },
  { n: "Yuki Sato", r: "Curl specialist", y: "11 years", k: "Curly & coily hair, dry cutting, silk press", id: P.s3, next: "Sat 09:00" },
  { n: "Priya Shah", r: "Stylist", y: "5 years", k: "Bridal hair, updos, extensions", id: P.s4, next: "Fri 13:00" },
];
const SERVE = [["Blondes", "who don't want to look brassy by week three"], ["Curls", "of every type, 2A to 4C"], ["Short hair", "pixies, crops and the brave"], ["Brides", "trials, mornings and the whole party"], ["First-timers", "who've had a bad experience before"]];
const PRICES = {
  Cuts: [["Cut & finish (short)", "£68"], ["Cut & finish (long)", "£82"], ["Restyle", "£95"], ["Fringe trim", "£15"], ["Men's cut", "£48"]],
  Colour: [["Balayage", "from £220"], ["Full head highlights", "from £180"], ["Root tint", "£85"], ["Gloss & tone", "£55"], ["Colour correction", "consultation"]],
  Curls: [["Curl cut (dry)", "£95"], ["Curl definition & style", "£60"], ["Silk press", "£85"], ["Big chop", "£110"]],
  Treatments: [["K18 repair", "£45"], ["Olaplex stand-alone", "£55"], ["Scalp detox", "£40"]],
};
const REVIEWS = [
  ["I've been going to Ama for six years. My blonde has never once gone yellow.", "Hannah R.", "Hackney"],
  ["First salon in London that didn't try to straighten my curls. Yuki is a genius.", "Zainab O.", "Peckham"],
  ["Leo talked me out of a fringe. He was right. Then two years later he gave me the best fringe of my life.", "Tom W.", "Bethnal Green"],
  ["They told me the colour I wanted would take two visits and why. Honest, and worth it.", "Mei L.", "Islington"],
  ["The consultation alone is better than most salons' whole appointment.", "Sophie K.", "Shoreditch"],
];
const FAQ = [
  ["Do I need a patch test?", "Yes, for any colour if you're new or it's been over six months. It takes five minutes, at least 48 hours before your appointment."],
  ["How long does balayage take?", "Usually three to four hours, including the consultation and toning. Bring a book or a laptop — we have fast Wi-Fi."],
  ["What if I don't like it?", "Tell us within seven days and we'll fix it for free. It almost never happens because we talk properly first."],
  ["Can I bring my child?", "Yes. Kids' cuts are £30 for under 12s, Saturday mornings at Shoreditch."],
];

/* ——— page ——— */
export default function Salon({ site }) {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const imgS = useTransform(scrollYProgress, [0, 1], [1, 1.12]);
  return (
    <div className="min-h-screen" style={{ background: "#D9BFA6", color: C.text, fontFamily: '"Inter Tight Variable", system-ui, sans-serif' }}>
      <div className="mx-auto max-w-[1760px] p-1.5 sm:p-2.5">
        <div className="overflow-hidden rounded-[24px] bg-white">
          {/* 1 · HERO */}
          <section ref={heroRef} id="top" className="relative h-[100svh] min-h-[680px] max-h-[920px] overflow-hidden" style={{ background: `linear-gradient(160deg, ${C.o1}, ${C.o2} 55%, ${C.o3})` }}>
            <motion.img style={{ y: imgY, scale: imgS, filter: "grayscale(1) contrast(1.35)", mixBlendMode: "multiply" }} src={img(P.flip, 2200)} alt="Hair in motion, coloured at The Velvet Room" className="absolute inset-0 h-full w-full object-cover object-[60%_center]" />
            <div className="pointer-events-none absolute inset-0" style={{ background: "radial-gradient(ellipse at 20% 15%, rgba(255,214,120,.6), transparent 50%)", mixBlendMode: "screen" }} />
            <div className="absolute inset-x-0 bottom-0 h-[40%]" style={{ background: "linear-gradient(transparent, rgba(18,8,4,.85))" }} />
            <Nav />
            <div className="absolute inset-x-0 top-[17%] px-4 sm:px-8 lg:px-12">
              <motion.h1 initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.1, ease, delay: 0.1 }} className="max-w-[900px] text-[12vw] text-white sm:text-[84px] lg:text-[104px]" style={H}>Colour that<br />grows out<br />beautifully</motion.h1>
            </div>
            <div className="absolute inset-x-0 bottom-0 grid items-end gap-4 px-5 pb-6 sm:px-10 sm:pb-10 lg:grid-cols-[auto_1fr_auto]">
              <div className="flex gap-3">
                <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6, duration: 0.8, ease }} className="group flex w-[170px] flex-col justify-between rounded-[18px] bg-white p-4 sm:w-[190px]" style={{ height: 132 }}>
                  <div><p className="text-[38px] font-bold leading-none" style={{ color: C.o2, fontFamily: "Archivo Variable" }}><Count to={93} suffix="%" /></p><p className="mt-1 text-[11px] leading-tight" style={{ color: C.mute }}>of clients rebook before they leave the chair</p></div>
                  <div className="self-end"><Arrow size={34} /></div>
                </motion.div>
                <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.75, duration: 0.8, ease }} className="group hidden w-[200px] flex-col justify-between rounded-[18px] p-4 text-white sm:flex" style={{ height: 132, background: "rgba(255,255,255,.14)", backdropFilter: "blur(14px)", border: "1px solid rgba(255,255,255,.25)" }}>
                  <div><p className="text-[38px] font-bold leading-none" style={{ fontFamily: "Archivo Variable" }}><Count to={12} />k+</p><p className="mt-1 text-[11px] leading-tight opacity-80">appointments a year across Shoreditch & Soho</p></div>
                  <div className="flex items-center justify-between"><Logo className="h-5 w-5" /><Arrow size={34} /></div>
                </motion.div>
              </div>
              <div />
              <motion.p initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.5, duration: 1, ease }} className="hidden text-right text-[64px] text-white lg:block" style={H}>Of London</motion.p>
            </div>
            <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.9, duration: 0.8, ease }} className="absolute right-10 top-[22%] hidden w-[190px] rounded-[18px] bg-white p-2.5 shadow-2xl xl:block">
              <Duo id={P.glitter} w={500} className="aspect-[16/11] rounded-[12px]" />
              <div className="px-1.5 pb-1 pt-3 text-center"><Logo className="mx-auto h-5 w-5" color={C.o2} /><p className="mt-2 text-[10px] font-bold uppercase leading-tight" style={{ fontFamily: "Archivo Variable" }}>Free 15-minute <span style={{ color: C.o2 }}>consultation</span> before every first visit</p><a href="#book" className="mt-3 block rounded-full py-2 text-[10px] font-bold uppercase text-white" style={{ background: C.o2 }}>Book a consultation</a></div>
            </motion.div>
          </section>

          {/* 2 · MARQUEE */}
          <div className="overflow-hidden border-b py-5" style={{ borderColor: "#eee" }}>
            <motion.div className="flex w-max gap-10 whitespace-nowrap text-[26px]" animate={{ x: ["0%", "-50%"] }} transition={{ duration: 28, repeat: Infinity, ease: "linear" }} style={H}>
              {[0, 1].map((k) => <span key={k} className="flex gap-10">{["Balayage", "Curl cuts", "Silk press", "Copper", "Grey blending", "Bridal", "K18 repair", "Pixie cuts"].map((x, i) => <span key={x} className="flex items-center gap-10" style={{ color: i % 2 ? C.o2 : C.text }}>{x}<span style={{ color: C.o1 }}>✦</span></span>)}</span>)}
            </motion.div>
          </div>

          {/* 3 · REAL RESULTS */}
          <section id="work" className="px-5 py-24 sm:px-10">
            <Heading a="Real hair" pill={P.blue} b="with honest results" sub="Every photo here is a client, shot in the salon, no filters. Ask any stylist to show you more on their phone." />
            <div className="mx-auto mt-14 grid max-w-[1240px] items-center gap-4 md:grid-cols-3">
              {WORK.map((w, i) => (
                <Reveal key={w.t} d={i * 0.08}>
                  <a href="#book" className={`group relative block overflow-hidden rounded-[22px] ${w.big ? "md:-my-6 md:scale-[1.04]" : ""}`} style={w.big ? { boxShadow: `0 0 0 3px ${C.o1}, 0 30px 60px -20px rgba(232,52,12,.5)` } : {}}>
                    <Duo id={w.id} w={900} className={`${w.big ? "aspect-[3/4.4]" : "aspect-[3/4]"} transition duration-700 group-hover:scale-[1.03]`} />
                    <span className="absolute left-4 top-4 text-[10px] font-bold uppercase tracking-[0.08em] text-white" style={{ fontFamily: "Archivo Variable" }}>{w.tag}</span>
                    {w.big && <span className="absolute right-4 top-4"><Arrow size={30} dark /></span>}
                    <div className="absolute inset-x-0 bottom-0 p-4 text-white" style={{ background: "linear-gradient(transparent, rgba(18,8,4,.7))" }}><p className="text-[18px]" style={H}>{w.t}</p><p className="mt-1 text-[11px] opacity-80">{w.s}</p></div>
                  </a>
                </Reveal>
              ))}
            </div>
          </section>

          {/* 4 · SERVICES PANEL */}
          <section id="services" className="px-2 sm:px-3">
            <div className="relative overflow-hidden rounded-[34px] px-5 py-20 sm:px-12" style={{ background: `radial-gradient(ellipse at 90% 100%, ${C.o2}cc, transparent 55%), radial-gradient(ellipse at 0% 0%, #3a1406, transparent 50%), ${C.ink}` }}>
              <Logo className="pointer-events-none absolute -right-10 top-1/2 h-[420px] w-[420px] -translate-y-1/2 opacity-[0.06]" color="#fff" />
              <Heading light a="Everything your hair" b="actually needs" sub="No upsells at the basin. If you don't need a treatment, nobody will mention one." />
              <div className="relative mt-14 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {SERVICES.map((s, i) => (
                  <Reveal key={s.n} d={i * 0.07}>
                    <a href="#prices" className="group relative flex h-[250px] flex-col justify-between overflow-hidden rounded-[20px] p-5 transition duration-500 hover:-translate-y-2" style={s.style === "white" ? { background: C.white, color: C.text } : s.style === "orange" ? { background: `linear-gradient(150deg, ${C.o1}, ${C.o2})`, color: C.white } : { background: "rgba(255,255,255,.08)", border: "1px solid rgba(255,255,255,.14)", color: C.white }}>
                      {s.style === "orange" && <Logo className="absolute -right-4 -top-4 h-28 w-28 opacity-25" color="#fff" />}
                      <p className="text-[40px] font-light leading-none" style={{ fontFamily: "Archivo Variable" }}>{s.n}</p>
                      <div><p className="text-[18px]" style={H}>{s.t}</p><p className="mt-2 text-[12px] leading-snug opacity-75">{s.d}</p><div className="mt-4 flex items-center justify-between"><span className="text-[13px] font-semibold">{s.p}</span><Arrow size={30} dark={s.style === "orange"} /></div></div>
                    </a>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>

          {/* 5 · BEFORE / AFTER */}
          <section className="grid items-center gap-10 px-5 py-24 sm:px-10 lg:grid-cols-[1fr_1.2fr]">
            <div>
              <Heading center={false} small a="Drag to see" b="the difference" sub="Mei came in with box-dyed black. Two visits, eight weeks apart, a lot of bond builder, and Ama got her to a soft copper without breakage." />
              <Reveal d={0.15}><ul className="mt-8 grid grid-cols-3 gap-3 text-center">{[["2", "visits"], ["7 h", "in the chair"], ["0", "breakage"]].map(([n, l]) => <li key={l} className="rounded-[16px] py-4" style={{ background: C.soft }}><p className="text-[30px]" style={{ ...H, color: C.o2 }}>{n}</p><p className="text-[12px]" style={{ color: C.mute }}>{l}</p></li>)}</ul></Reveal>
            </div>
            <Reveal><Compare a={P.polka} b={P.blonde} /></Reveal>
          </section>

          {/* 6 · STYLISTS */}
          <Stylists />

          {/* 7 · WHO WE SERVE */}
          <section className="px-3 py-6 sm:px-6">
            <div className="grid overflow-hidden rounded-[34px] lg:grid-cols-[.8fr_1.2fr]" style={{ background: `radial-gradient(ellipse at 100% 100%, ${C.o3}, ${C.ink} 60%)` }}>
              <Duo id={P.short} w={1000} className="min-h-[340px]" strong />
              <div className="p-8 text-white sm:p-12">
                <p className="flex items-center gap-2 text-[11px] font-bold uppercase" style={{ fontFamily: "Archivo Variable" }}><Logo className="h-4 w-4" /> Who we <span style={{ color: C.o1 }}>serve</span></p>
                <ul className="mt-8 space-y-1">
                  {SERVE.map(([t, d], i) => (
                    <Reveal key={t} d={i * 0.06}><li className="group flex flex-wrap items-baseline gap-x-4 border-b py-3" style={{ borderColor: "rgba(255,255,255,.1)" }}><span className="text-[34px] transition-colors duration-300 group-hover:text-[#FF8A00] sm:text-[44px]" style={{ ...H, color: i === SERVE.length - 1 ? C.o1 : C.white }}>{t}</span><span className="text-[13px] opacity-60">{d}</span></li></Reveal>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          {/* 8 · FIRST VISIT */}
          <section className="px-5 py-24 sm:px-10">
            <Heading a="Your first visit," b="step by step" pill={P.s2} />
            <div className="mx-auto mt-14 grid max-w-[1400px] gap-3 md:grid-cols-4">
              {[["15 min", "Consultation", "We look at your hair in daylight, talk about your routine, and agree on a plan and a price."], ["5 min", "Patch test", "For colour, at least 48 hours before. Pop in, or we post you a kit."], ["The day", "Your appointment", "Coffee from Allpress next door, phone charger at every chair, no small talk unless you want it."], ["7 days", "Free fixes", "If anything isn't right within a week, we sort it. No questions."]].map(([k, t, d], i) => (
                <Reveal key={t} d={i * 0.07}><div className="relative h-full rounded-[22px] p-6" style={{ background: i === 0 ? `linear-gradient(150deg, ${C.o1}, ${C.o2})` : C.soft, color: i === 0 ? C.white : C.text }}><p className="text-[12px] font-bold uppercase opacity-70" style={{ fontFamily: "Archivo Variable" }}>Step {i + 1} · {k}</p><p className="mt-10 text-[22px]" style={H}>{t}</p><p className="mt-3 text-[13px] leading-relaxed opacity-75">{d}</p></div></Reveal>
              ))}
            </div>
          </section>

          {/* 9 · PRICES */}
          <Prices />

          {/* 10 · REVIEWS */}
          <section className="overflow-hidden py-24">
            <Heading a="4.9 stars from" pill={P.curl} b="2,140 Google reviews" />
            <div className="mt-12 flex overflow-hidden">
              <motion.div className="flex w-max gap-4 pr-4" animate={{ x: ["0%", "-50%"] }} transition={{ duration: 40, repeat: Infinity, ease: "linear" }}>
                {[...REVIEWS, ...REVIEWS].map(([q, n, a], i) => (
                  <figure key={i} className="w-[340px] shrink-0 rounded-[22px] p-6" style={{ background: i % 3 === 1 ? C.ink : C.soft, color: i % 3 === 1 ? C.white : C.text }}>
                    <p className="text-[15px] tracking-[0.2em]" style={{ color: C.o1 }}>★★★★★</p>
                    <blockquote className="mt-4 text-[16px] leading-relaxed">&ldquo;{q}&rdquo;</blockquote>
                    <figcaption className="mt-5 text-[12px] font-bold uppercase" style={{ fontFamily: "Archivo Variable" }}>{n} <span className="font-normal normal-case opacity-60">· {a}</span></figcaption>
                  </figure>
                ))}
              </motion.div>
            </div>
          </section>

          {/* 11 · INSTAGRAM */}
          <section className="px-5 pb-24 sm:px-10">
            <div className="flex flex-wrap items-end justify-between gap-4"><Heading center={false} a="Fresh from" b="the chair" /><a href="#top" className="group flex items-center gap-3 rounded-full py-2 pl-5 pr-2 text-[12px] font-bold uppercase" style={{ background: C.soft, fontFamily: "Archivo Variable" }}>@thevelvetroomldn <Arrow size={30} /></a></div>
            <div className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-4">
              {[P.w1, P.hat, P.w2, P.pony, P.w3, P.short, P.glitter, P.blue].map((id, i) => (
                <Reveal key={id} d={(i % 4) * 0.05}><div className="group relative overflow-hidden rounded-[18px]"><Duo id={id} w={600} className="aspect-square transition duration-700 group-hover:scale-110" /><span className="absolute inset-0 grid place-items-center bg-black/40 text-[12px] font-bold uppercase text-white opacity-0 transition group-hover:opacity-100" style={{ fontFamily: "Archivo Variable" }}>♥ {180 + i * 37}</span></div></Reveal>
              ))}
            </div>
          </section>

          {/* 12 · FAQ */}
          <Faq />

          {/* 13 · CONTACT + FOOTER */}
          <Contact />
        </div>
      </div>
      <BackPill slug={site.slug} />
    </div>
  );
}

function Nav() {
  const [open, setOpen] = useState(false);
  return (
    <header className="absolute inset-x-0 top-0 z-30 flex items-center justify-between px-5 py-5 sm:px-10">
      <a href="#top" className="flex items-center gap-2 text-[17px] font-bold text-white" style={{ fontFamily: "Archivo Variable" }}><Logo className="h-6 w-6" /> Velvet Room</a>
      <nav className="hidden gap-1.5 md:flex">{[["Services", "#services"], ["Work", "#work"], ["Stylists", "#stylists"], ["Prices", "#prices"]].map(([t, h], i) => <a key={t} href={h} className="rounded-full px-3.5 py-1.5 text-[10px] font-bold uppercase transition hover:bg-white hover:text-black" style={{ fontFamily: "Archivo Variable", ...(i ? { background: "rgba(255,255,255,.16)", color: "#fff" } : { background: "#fff", color: "#000" }) }}>{t}</a>)}</nav>
      <div className="flex items-center gap-2">
        <a href="https://instagram.com" aria-label="Instagram" className="hidden h-8 w-8 place-items-center rounded-full bg-white sm:grid"><span className="h-3.5 w-3.5 rounded-[4px] border-2" style={{ borderColor: C.o2 }} /></a>
        <a href="#book" className="flex items-center gap-2 rounded-full bg-white py-1 pl-3.5 pr-1 text-[10px] font-bold uppercase text-black" style={{ fontFamily: "Archivo Variable" }}>Book<span className="grid h-6 w-6 place-items-center rounded-full text-white" style={{ background: C.o2 }}>↗</span></a>
        <button type="button" onClick={() => setOpen(!open)} className="grid h-8 w-8 place-items-center rounded-full bg-white/20 text-white md:hidden" aria-label="Menu">≡</button>
      </div>
      <AnimatePresence>{open && <motion.nav initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="absolute inset-x-5 top-16 grid gap-1 rounded-[18px] bg-white p-3 md:hidden">{["Services", "Work", "Stylists", "Prices", "Book"].map((t) => <a key={t} href={`#${t === "Book" ? "book" : t.toLowerCase()}`} onClick={() => setOpen(false)} className="rounded-[12px] px-4 py-3 text-[14px] font-bold uppercase" style={{ fontFamily: "Archivo Variable" }}>{t}</a>)}</motion.nav>}</AnimatePresence>
    </header>
  );
}

function Compare({ a, b }) {
  const ref = useRef(null); const [x, setX] = useState(50); const [drag, setDrag] = useState(false);
  const move = (e) => { const r = ref.current.getBoundingClientRect(); const cx = (e.touches ? e.touches[0].clientX : e.clientX) - r.left; setX(Math.max(4, Math.min(96, (cx / r.width) * 100))); };
  return (
    <div ref={ref} className="relative aspect-[4/3.4] cursor-ew-resize select-none overflow-hidden rounded-[26px]" onPointerDown={(e) => { setDrag(true); move(e); }} onPointerMove={(e) => drag && move(e)} onPointerUp={() => setDrag(false)} onPointerLeave={() => setDrag(false)} onTouchMove={move}>
      <div className="absolute inset-0"><img src={img(a, 1200)} alt="Before: box-dyed black hair" className="h-full w-full object-cover" style={{ filter: "grayscale(1) contrast(1.1)" }} /></div>
      <div className="absolute inset-0" style={{ clipPath: `inset(0 0 0 ${x}%)` }}><Duo id={b} w={1200} className="h-full w-full" /></div>
      <span className="absolute left-4 top-4 rounded-full bg-black/60 px-3 py-1 text-[10px] font-bold uppercase text-white" style={{ fontFamily: "Archivo Variable" }}>Before</span>
      <span className="absolute right-4 top-4 rounded-full bg-white px-3 py-1 text-[10px] font-bold uppercase" style={{ fontFamily: "Archivo Variable", color: C.o2 }}>After</span>
      <div className="absolute inset-y-0 w-[3px] bg-white" style={{ left: `${x}%` }}><span className="absolute left-1/2 top-1/2 grid h-12 w-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white text-[14px] font-bold shadow-xl" style={{ color: C.o2 }}>⟷</span></div>
    </div>
  );
}

function Stylists() {
  const [i, setI] = useState(0);
  const s = TEAM[i];
  return (
    <section id="stylists" className="px-5 pb-24 sm:px-10">
      <Heading a="Stylists who blend" pill={P.s3} b="skill and honesty" sub="Fourteen stylists. Average time with us: seven years. You'll see the same person every visit." />
      <div className="mt-14 grid gap-4 lg:grid-cols-[1.4fr_1fr]">
        <div className="grid grid-cols-2 items-start gap-3 sm:grid-cols-4">
          {TEAM.map((t, k) => (
            <button key={t.n} type="button" onClick={() => setI(k)} className={`group relative overflow-hidden rounded-[22px] text-left transition duration-500 ${k === i ? "" : "opacity-80 hover:opacity-100"}`} style={k === i ? { boxShadow: `0 0 0 3px ${C.o1}` } : {}}>
              <Duo id={t.id} w={700} className="aspect-[3/4.2] transition duration-700 group-hover:scale-105" />
              <div className="absolute inset-x-0 bottom-0 p-3 text-white" style={{ background: "linear-gradient(transparent, rgba(18,8,4,.8))" }}><p className="text-[14px]" style={H}>{t.n}</p><p className="text-[10px] opacity-80">{t.r}</p></div>
            </button>
          ))}
        </div>
        <AnimatePresence mode="wait">
          <motion.div key={i} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.4, ease }} className="flex flex-col justify-between rounded-[26px] p-7" style={{ background: C.soft }}>
            <div>
              <p className="text-[11px] font-bold uppercase" style={{ fontFamily: "Archivo Variable", color: C.o2 }}>{s.r} · {s.y}</p>
              <p className="mt-3 text-[40px]" style={H}>{s.n}</p>
              <p className="mt-4 text-[16px] leading-relaxed">Best at: {s.k}.</p>
            </div>
            <div className="mt-8">
              <div className="flex items-center justify-between rounded-[16px] bg-white p-4"><span className="text-[13px]" style={{ color: C.mute }}>Next free slot</span><span className="text-[15px] font-semibold">{s.next}</span></div>
              <div className="mt-3 flex gap-2">
                <a href="#book" className="flex-1 rounded-full py-3.5 text-center text-[12px] font-bold uppercase text-white" style={{ background: C.o2, fontFamily: "Archivo Variable" }}>Book {s.n.split(" ")[0]}</a>
                <button type="button" onClick={() => setI((i + TEAM.length - 1) % TEAM.length)} className="grid h-12 w-12 place-items-center rounded-full bg-white" aria-label="Previous stylist">‹</button>
                <button type="button" onClick={() => setI((i + 1) % TEAM.length)} className="grid h-12 w-12 place-items-center rounded-full text-white" style={{ background: C.ink }} aria-label="Next stylist">›</button>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}

function Prices() {
  const [tab, setTab] = useState("Colour");
  return (
    <section id="prices" className="px-2 sm:px-3">
      <div className="grid gap-10 rounded-[34px] p-6 sm:p-12 lg:grid-cols-[.9fr_1.1fr]" style={{ background: C.soft }}>
        <div>
          <Heading center={false} small a="Prices," b="no surprises" sub="Every price includes consultation, wash and finish. Senior stylists are 15% more; we'll always tell you before." />
          <div className="mt-8 flex flex-wrap gap-2">{Object.keys(PRICES).map((t) => <button key={t} type="button" onClick={() => setTab(t)} className="relative rounded-full bg-white px-5 py-2.5 text-[11px] font-bold uppercase" style={{ fontFamily: "Archivo Variable" }}>{tab === t && <motion.span layoutId="ptab" className="absolute inset-0 rounded-full" style={{ background: C.o2 }} transition={{ type: "spring", stiffness: 400, damping: 30 }} />}<span className="relative" style={{ color: tab === t ? C.white : C.text }}>{t}</span></button>)}</div>
        </div>
        <AnimatePresence mode="wait">
          <motion.ul key={tab} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.35, ease }} className="self-center rounded-[24px] bg-white p-2">
            {PRICES[tab].map(([n, p]) => <li key={n} className="flex items-center justify-between rounded-[16px] px-5 py-4 transition hover:bg-[#FFF3EC]"><span className="text-[17px]">{n}</span><span className="text-[17px] font-semibold" style={{ color: C.o2 }}>{p}</span></li>)}
          </motion.ul>
        </AnimatePresence>
      </div>
    </section>
  );
}

function Faq() {
  const [o, setO] = useState(0);
  return (
    <section className="grid gap-10 px-5 pb-24 sm:px-10 lg:grid-cols-[.8fr_1.2fr]">
      <Heading center={false} small a="Good" b="questions" sub="Anything else? WhatsApp us on 07700 900 412 — a real person replies within the hour." />
      <div className="space-y-2">
        {FAQ.map(([q, a], i) => (
          <div key={q} className="overflow-hidden rounded-[20px]" style={{ background: o === i ? C.ink : C.soft, color: o === i ? C.white : C.text }}>
            <button type="button" onClick={() => setO(o === i ? -1 : i)} className="flex w-full items-center justify-between gap-4 p-5 text-left text-[17px] font-semibold" aria-expanded={o === i}>{q}<motion.span animate={{ rotate: o === i ? 45 : 0 }} className="grid h-8 w-8 shrink-0 place-items-center rounded-full text-[18px]" style={{ background: o === i ? C.o2 : C.white, color: o === i ? C.white : C.text }}>+</motion.span></button>
            <AnimatePresence initial={false}>{o === i && <motion.p initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="px-5 text-[15px] leading-relaxed opacity-75"><span className="block pb-5">{a}</span></motion.p>}</AnimatePresence>
          </div>
        ))}
      </div>
    </section>
  );
}

function Contact() {
  const [sent, setSent] = useState(false);
  const field = "w-full border-b bg-transparent py-3 text-[15px] text-white outline-none placeholder:text-white/40 focus:border-white";
  return (
    <section id="book" className="px-3 pb-3 sm:px-6 sm:pb-6">
      <div className="relative overflow-hidden rounded-[34px] p-6 text-white sm:p-12" style={{ background: `radial-gradient(ellipse at 15% 90%, ${C.o2}, transparent 55%), radial-gradient(ellipse at 90% 10%, #4a1505, transparent 50%), ${C.ink}` }}>
        <div className="grid gap-12 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <Reveal><h2 className="text-[11vw] sm:text-[64px] lg:text-[76px]" style={H}>Book the chair<br /><span style={{ color: C.o1 }}>together</span></h2></Reveal>
            <div className="mt-10 grid gap-6 text-[14px] sm:grid-cols-2">
              <div><p className="text-[11px] font-bold uppercase opacity-60" style={{ fontFamily: "Archivo Variable" }}>Shoreditch</p><p className="mt-2 leading-relaxed">41 Redchurch Street<br />London E2 7DJ<br />Tue–Sat 9–8, Sun 10–5</p></div>
              <div><p className="text-[11px] font-bold uppercase opacity-60" style={{ fontFamily: "Archivo Variable" }}>Soho</p><p className="mt-2 leading-relaxed">12 Greek Street<br />London W1D 4DL<br />Mon–Sat 10–8</p></div>
            </div>
            <div className="mt-8 flex gap-2">{["IG", "TT", "G"].map((s) => <span key={s} className="grid h-10 w-10 place-items-center rounded-full bg-white text-[11px] font-bold" style={{ color: C.o2 }}>{s}</span>)}</div>
          </div>
          <AnimatePresence mode="wait">
            {sent ? (
              <motion.div key="ok" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="self-center text-center"><p className="text-[44px]" style={H}>Thank you</p><p className="mt-3 opacity-75">We&rsquo;ll call within the hour to find a time.</p></motion.div>
            ) : (
              <motion.form key="f" onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="grid content-end gap-2">
                <input required placeholder="Full name" className={field} style={{ borderColor: "rgba(255,255,255,.25)" }} />
                <input required placeholder="Phone" type="tel" className={field} style={{ borderColor: "rgba(255,255,255,.25)" }} />
                <select className={field} style={{ borderColor: "rgba(255,255,255,.25)" }}>{["What would you like?", "Cut & finish", "Colour / balayage", "Curl cut", "Consultation only"].map((o) => <option key={o} className="text-black">{o}</option>)}</select>
                <button className="group mt-6 flex items-center justify-between rounded-full bg-white py-2 pl-6 pr-2 text-[12px] font-bold uppercase" style={{ color: C.o2, fontFamily: "Archivo Variable" }}>Request my free consultation <Arrow size={36} /></button>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
        <div className="mt-16 flex flex-wrap items-center justify-between gap-3 border-t pt-6 text-[11px] uppercase opacity-60" style={{ borderColor: "rgba(255,255,255,.15)", fontFamily: "Archivo Variable" }}>
          <span>The Velvet Room Ltd · 020 7739 4410</span><span>Privacy policy</span><span>Concept project · Muhammad Bilal</span>
        </div>
      </div>
    </section>
  );
}
