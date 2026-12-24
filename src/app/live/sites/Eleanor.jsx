"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import "@fontsource/outfit/400.css";
import "@fontsource/outfit/700.css";
import "@fontsource/dancing-script/500.css";

// Coded from the "Eleanor — Author Website" Figma design. Every image comes from the
// design file (section art captured with the text layers hidden). Desktop sizes follow
// the 1920px canvas via --u; the phone layout is my own.
const A = (f) => `/live/eleanor/${f}`;
const PINK = "#c53570", LIGHT = "#fff5f4", MID = "#f3d0d5";
const u = (n) => `calc(${n} * var(--u))`;
const fs = (n, min) => `max(${min}px, calc(${n} * var(--u)))`;
const SCRIPT = { fontFamily: "'Dancing Script', cursive", fontWeight: 500, color: PINK, lineHeight: 1.15 };
const up = { initial: { opacity: 0, y: 30 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: "-60px" }, transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] } };
const CSS = `
.el{--u:calc(min(100vw,1920px)/1920);font-family:Outfit,system-ui,sans-serif;color:#000;background:${LIGHT};overflow-x:hidden}
.el .px{padding-left:20px;padding-right:20px}
@media(min-width:640px){.el .px{padding-left:40px;padding-right:40px}}
@media(min-width:1024px){.el .px{padding-left:calc(160*var(--u));padding-right:calc(160*var(--u))}}
`;

function Arrow({ children, href = "#contact", onClick }) {
  const Tag = onClick ? "button" : "a";
  return (
    <Tag href={onClick ? undefined : href} onClick={onClick} className="group inline-flex items-center gap-3" style={{ color: PINK, fontSize: fs(20, 16) }}>
      <svg viewBox="0 0 82 58" style={{ width: "max(56px, calc(82 * var(--u)))" }} className="transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke={PINK} strokeWidth="2.2"><circle cx="29" cy="29" r="27" /><path d="M8 29h66M64 19l10 10-10 10" strokeLinecap="round" strokeLinejoin="round" /></svg>
      {children}
    </Tag>
  );
}

const LEFT = [["Home", "#top"], ["About the Author", "#author"], ["About the Book", "#book"]];
const RIGHT = [["Prayer Wall", "#reflections"], ["Blogs", "#reflections"], ["Contact", "#contact"]];
function Nav() {
  const [open, setOpen] = useState(false);
  const link = ([l, h]) => <a key={l} href={h} className="relative transition hover:text-[#c53570]" style={{ fontSize: fs(20, 15) }}>{l}</a>;
  return (
    <header className="px absolute inset-x-0 top-0 z-30">
      <div className="flex items-center justify-between lg:justify-center" style={{ paddingTop: "max(18px, calc(36 * var(--u)))", gap: u(60) }}>
        <nav className="hidden items-center lg:flex" style={{ gap: u(60) }}>{LEFT.map(link)}</nav>
        <a href="#top" className="lg:mx-[calc(30*var(--u))]"><img src={A("logo.png")} alt="Eleanor" style={{ width: "max(110px, calc(140 * var(--u)))" }} /></a>
        <nav className="hidden items-center lg:flex" style={{ gap: u(60) }}>{RIGHT.map(link)}</nav>
        <button aria-label="Menu" onClick={() => setOpen(!open)} className="grid h-11 w-11 place-items-center rounded-full text-white lg:hidden" style={{ background: PINK }}>{open ? "✕" : "☰"}</button>
      </div>
      <AnimatePresence>{open && <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-3 grid gap-1 rounded-2xl bg-white/95 p-3 shadow-lg lg:hidden">{[...LEFT, ...RIGHT].map(([l, h]) => <a key={l} href={h} onClick={() => setOpen(false)} className="rounded-lg px-3 py-3 text-[16px]">{l}</a>)}</motion.div>}</AnimatePresence>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative overflow-hidden" style={{ background: MID }}>
      <img src={A("hero.jpg")} alt="Powerful Prayers and Reflections book cover among roses" className="absolute inset-0 hidden h-full w-full object-cover lg:block" />
      <div className="px relative pb-6 lg:pb-0" style={{ minHeight: "calc(938 * var(--u))", paddingTop: "max(110px, calc(295 * var(--u)))" }}>
        <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1 }} style={{ ...SCRIPT, fontSize: fs(88, 44), maxWidth: "max(320px, calc(1000 * var(--u)))" }}>Powerful Prayers and Reflections For Your Daily Encounters</motion.h1>
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }} className="mt-5 leading-[1.4]" style={{ fontSize: fs(20, 15), maxWidth: "max(300px, calc(640 * var(--u)))" }}>A faith-filled devotional offering honest prayers and grounding reflections for everyday moments - guiding hearts through decisions, challenges, gratitude, and quiet encounters with God’s steady presence</motion.p>
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="mt-8 flex flex-wrap gap-8" style={{ marginTop: "max(24px, calc(40 * var(--u)))", columnGap: u(60) }}><Arrow href="#author">Read More</Arrow><Arrow href="#book">Buy Now</Arrow></motion.div>
      </div>
      <img src={A("hero.jpg")} alt="" className="relative block aspect-square w-full object-cover object-[86%_50%] lg:hidden" />
    </section>
  );
}

function Author() {
  return (
    <section id="author" className="relative overflow-hidden" style={{ background: LIGHT }}>
      <img src={A("author.jpg")} alt="Dr. Eleanor Miller writing in her journal, framed with roses" className="mx-auto hidden w-full lg:absolute lg:inset-0 lg:block lg:h-full lg:object-cover" />
      <div className="px relative grid gap-8 lg:block" style={{ paddingTop: "max(50px, calc(45 * var(--u)))", paddingBottom: "max(50px, calc(70 * var(--u)))", minHeight: "calc(815 * var(--u))" }}>
        <motion.h2 {...up} className="text-center" style={{ ...SCRIPT, fontSize: fs(75, 44) }}>About The Author</motion.h2>
        <motion.div {...up} className="lg:absolute lg:left-[calc(160*var(--u))] lg:top-[calc(160*var(--u))] lg:w-[calc(400*var(--u))]">
          <p className="leading-[1.45]" style={{ fontSize: fs(20, 15) }}>Dr. Eleanor Miller is a devoted minister, award-winning oncology nurse, and trusted mentor whose life’s work centers on healing, purpose, and faith-driven leadership. With over three decades of service, she brings compassion shaped by real-world experience.</p>
          <img src={A("signature.png")} alt="Dr. Eleanor Miller signature" className="mt-6" style={{ width: "max(180px, calc(240 * var(--u)))" }} />
        </motion.div>
        <img src={A("author.jpg")} alt="" className="aspect-square w-full object-cover object-center lg:hidden" />
        <motion.div {...up} className="lg:absolute lg:right-[calc(260*var(--u))] lg:top-[calc(514*var(--u))] lg:w-[calc(365*var(--u))]">
          <p className="leading-[1.45]" style={{ fontSize: fs(20, 15) }}>As founder of EM Career Coaching and Consulting and senior pastor of Legacy Christian Community Worship Centre, she empowers others to rise through adversity with clarity, strength, and spiritual confidence.</p>
          <div className="mt-6"><Arrow href="#book">Read More</Arrow></div>
        </motion.div>
      </div>
    </section>
  );
}

function Book() {
  return (
    <section id="book" className="relative overflow-hidden" style={{ background: MID }}>
      <img src={A("book.jpg")} alt="Powerful Prayers and Reflections book in a flower wreath" className="hidden lg:absolute lg:inset-0 lg:block lg:h-full lg:w-full lg:object-cover" />
      <div className="px relative grid items-center gap-8 lg:block" style={{ minHeight: "calc(951 * var(--u))", paddingTop: "max(50px, calc(320 * var(--u)))", paddingBottom: 50 }}>
        <motion.div {...up} className="lg:w-[calc(620*var(--u))]">
          <h2 style={{ ...SCRIPT, fontSize: fs(75, 44) }}>About The Book</h2>
          <p className="mt-3 leading-[1.45]" style={{ fontSize: fs(20, 15) }}>Life presents moments that call for strength, calm, and unwavering faith. Powerful Prayers and Reflections for Your Daily Encounters speaks to those moments with sincerity, offering prayers that feel personal and reflections that steady the heart. Each page invites readers to slow down, breathe, and reconnect with God in the middle of real life.</p>
          <p className="mt-5 leading-[1.45]" style={{ fontSize: fs(20, 15) }}>Designed for everyday use, this devotional meets you where you are - during uncertainty, gratitude, or quiet reflection. It encourages spiritual awareness, renewed trust, and peaceful closure to each day’s journey.</p>
          <div className="mt-8 flex flex-wrap gap-8" style={{ columnGap: u(60) }}><Arrow href="#author">Read More</Arrow><Arrow href="#contact">Buy Now</Arrow></div>
        </motion.div>
        <img src={A("book.jpg")} alt="" className="w-full object-cover object-right lg:hidden" style={{ aspectRatio: "1.1" }} />
      </div>
    </section>
  );
}

const Q = "“This book became part of my morning routine. The prayers feel sincere and relatable, offering calm direction when life feels rushed or uncertain.”";
const REVIEWS = ["rev.jpg", "av1.jpg", "av2.jpg", "av3.jpg", "av4.jpg", "av5.jpg"].map((img) => ({ n: "Jennifer Thompson", img, q: Q }));
function Testimonials() {
  const [i, setI] = useState(0);
  const r = REVIEWS[i];
  return (
    <section className="relative overflow-hidden" style={{ background: LIGHT }}>
      <img src={A("flowers-bg.jpg")} alt="" className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0" style={{ background: "rgba(255,245,244,.94)" }} />
      <img src={A("blossom.png")} alt="" className="pointer-events-none absolute -left-6 -top-6 w-[110px] lg:w-[calc(200*var(--u))]" />
      <div className="px relative text-center" style={{ paddingTop: "max(56px, calc(100 * var(--u)))", paddingBottom: "max(56px, calc(110 * var(--u)))" }}>
        <motion.p {...up} style={{ ...SCRIPT, fontSize: fs(75, 44) }}>Testimonials</motion.p>
        <motion.h2 {...up} style={{ fontSize: fs(43.5, 26) }}>What Our Readers Say</motion.h2>
        <AnimatePresence mode="wait">
          <motion.div key={i} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.4 }}>
            <img src={A(r.img)} alt={r.n} className="mx-auto mt-8 rounded-full object-cover" style={{ width: "max(160px, calc(274 * var(--u)))", height: "max(160px, calc(274 * var(--u)))" }} />
            <p className="mx-auto mt-10 leading-[1.5]" style={{ fontSize: fs(20, 15), maxWidth: "max(300px, calc(1050 * var(--u)))", marginTop: "max(30px, calc(70 * var(--u)))" }}>{r.q}</p>
            <svg viewBox="0 0 80 44" className="mx-auto mt-8" style={{ width: "max(60px, calc(80 * var(--u)))" }} fill={PINK}><path d="M2 2h30v24c0 10-6 16-14 18l-3-6c5-2 7-5 7-9H2zM46 2h30v24c0 10-6 16-14 18l-3-6c5-2 7-5 7-9H46z" /></svg>
            <p className="mt-4 font-bold" style={{ color: PINK, fontSize: fs(30, 20) }}>{r.n}</p>
          </motion.div>
        </AnimatePresence>
        <div className="relative mx-auto mt-10 flex items-center justify-between" style={{ maxWidth: "max(320px, calc(1600 * var(--u)))", marginTop: "max(30px, calc(60 * var(--u)))" }}>
          <span className="absolute inset-x-6 top-1/2 h-px" style={{ background: PINK }} />
          <button aria-label="Previous" onClick={() => setI((i + REVIEWS.length - 1) % REVIEWS.length)} className="relative grid h-11 w-11 place-items-center rounded-full text-white transition hover:scale-110" style={{ background: PINK }}>←</button>
          {REVIEWS.map((x, k) => (
            <button key={x.img} onClick={() => setI(k)} aria-label={`Testimonial ${k + 1}`} className={`relative overflow-hidden rounded-full transition-all duration-300 ${k > 0 && k < 5 ? "" : "hidden sm:block"}`} style={{ width: k === i ? "max(64px, calc(125 * var(--u)))" : "max(40px, calc(90 * var(--u)))", height: k === i ? "max(64px, calc(125 * var(--u)))" : "max(40px, calc(90 * var(--u)))", outline: k === i ? `3px solid ${PINK}` : "none", outlineOffset: 3 }}><img src={A(x.img)} alt="" className="h-full w-full object-cover" /></button>
          ))}
          <button aria-label="Next" onClick={() => setI((i + 1) % REVIEWS.length)} className="relative grid h-11 w-11 place-items-center rounded-full text-white transition hover:scale-110" style={{ background: PINK }}>→</button>
        </div>
      </div>
    </section>
  );
}

const POSTS = [
  { t: "How Reflection Strengthens Faith During Uncertain Seasons", d: "Uncertainty has a way of shaking even the strongest foundations. When answers feel distant and clarity seems out of reach, faith can feel fragile.", img: "blog1.jpg", wide: true },
  { t: "Why Daily Prayer Changes How You Face Life", d: "Life is unpredictable, full of challenges, unexpected turns, and moments that test our patience, strength, and resolve.", img: "blog2.jpg" },
  { t: "Recognizing Divine Guidance in Unexpected Situations", d: "Life rarely unfolds according to plan. We prepare, strategize, and anticipate outcomes, yet the unexpected often arrives.", img: "blog3.jpg" },
];
function Reflections() {
  return (
    <section id="reflections" className="px" style={{ background: MID, paddingTop: "max(56px, calc(60 * var(--u)))", paddingBottom: "max(56px, calc(80 * var(--u)))" }}>
      <motion.h2 {...up} style={{ ...SCRIPT, fontSize: fs(68, 36) }}>Reflections Inspired by Faith and Daily Encounters</motion.h2>
      <motion.p {...up} className="mt-2 leading-[1.4]" style={{ fontSize: fs(20, 15), maxWidth: "max(300px, calc(620 * var(--u)))" }}>Thoughtful writings drawn from prayer, scripture, and real-life moments, offering insight, encouragement, and spiritual grounding for everyday challenges, quiet victories, and meaningful personal growth.</motion.p>
      <div className="mt-10 grid gap-6 md:grid-cols-[1.9fr_1fr_1fr]" style={{ marginTop: "max(30px, calc(55 * var(--u)))", gap: "max(18px, calc(25 * var(--u)))" }}>
        {POSTS.map((p) => (
          <motion.a {...up} key={p.t} href="#contact" className="group flex min-w-0 flex-col rounded-[18px] bg-white" style={{ padding: "max(14px, calc(24 * var(--u)))" }}>
            <div className="overflow-hidden rounded-[14px]" style={{ height: "max(220px, calc(324 * var(--u)))" }}><img src={A(p.img)} alt={p.t} className="h-full w-full object-cover transition duration-700 group-hover:scale-105" /></div>
            <p className="mt-4 truncate" style={{ color: "#131313", fontSize: fs(17.7, 15) }}>{p.t}</p>
            <p className="mt-1 truncate" style={{ color: "#5a5a59", fontSize: fs(15.7, 13) }}>{p.d}</p>
          </motion.a>
        ))}
      </div>
      <div className="mt-10 text-center"><Arrow href="#reflections">View All</Arrow></div>
    </section>
  );
}

function Contact() {
  const [sent, setSent] = useState(false);
  const box = "w-full rounded-[12px] border bg-transparent px-4 outline-none placeholder:text-black focus:ring-2 focus:ring-[#c53570]/30";
  const st = { borderColor: PINK, fontSize: fs(20, 15), height: "max(48px, calc(53 * var(--u)))" };
  return (
    <section id="contact" className="px relative" style={{ background: LIGHT, paddingTop: "max(56px, calc(95 * var(--u)))", paddingBottom: "max(110px, calc(150 * var(--u)))" }}>
      <motion.h2 {...up} className="text-center" style={{ ...SCRIPT, fontSize: fs(75, 44) }}>Contact Us</motion.h2>
      <p className="text-center" style={{ fontSize: fs(20, 15) }}>We&apos;re here to help – Reach out anytime</p>
      <motion.form {...up} onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="mx-auto mt-10 grid gap-5" style={{ maxWidth: "max(320px, calc(940 * var(--u)))", marginTop: "max(30px, calc(60 * var(--u)))" }}>
        <div className="grid gap-5 sm:grid-cols-2"><input required placeholder="Your name*" className={box} style={st} /><input required type="email" placeholder="Your email*" className={box} style={st} /></div>
        <input required placeholder="Phone number*" className={box} style={st} />
        <textarea placeholder="I’d love to learn more about your services here" rows={6} className={`${box} resize-none py-4`} style={{ ...st, height: "auto" }} />
        <label className="mx-auto flex items-center gap-3" style={{ fontSize: fs(20, 14) }}><input required type="checkbox" defaultChecked className="h-5 w-5 accent-[#c53570]" /> I agree to the Terms and Condition</label>
        <div className="text-center"><button className="inline-flex items-center gap-3" style={{ color: PINK, fontSize: fs(20, 16) }}><svg viewBox="0 0 82 58" style={{ width: "max(56px, calc(82 * var(--u)))" }} fill="none" stroke={PINK} strokeWidth="2.2"><circle cx="29" cy="29" r="27" /><path d="M8 29h66M64 19l10 10-10 10" strokeLinecap="round" strokeLinejoin="round" /></svg>{sent ? "Message sent ✓" : "Submit"}</button></div>
      </motion.form>
    </section>
  );
}

function Footer() {
  const [ok, setOk] = useState(false);
  return (
    <footer className="relative" style={{ background: MID }}>
      <div className="px relative -top-[50px] lg:-top-[calc(60*var(--u))]">
        <form onSubmit={(e) => { e.preventDefault(); setOk(true); }} className="mx-auto flex flex-col items-center gap-4 px-6 py-6 text-white lg:flex-row lg:justify-between lg:px-[calc(68*var(--u))]" style={{ background: PINK, maxWidth: "calc(1320 * var(--u) + 40px)", minHeight: "max(90px, calc(102 * var(--u)))" }}>
          <p className="uppercase" style={{ fontSize: fs(31, 20) }}>Subscribe to our Newsletter</p>
          <div className="flex w-full max-w-[420px] bg-white p-1.5" style={{ maxWidth: "max(300px, calc(410 * var(--u)))" }}>
            <input type="email" required placeholder="Enter Your Email...." className="min-w-0 flex-1 bg-transparent px-2 text-black outline-none" style={{ fontSize: fs(13.2, 13) }} />
            <button className="bg-black px-4 py-2 uppercase" style={{ fontSize: fs(12.4, 11) }}>{ok ? "Subscribed ✓" : "Subscribe now"}</button>
          </div>
        </form>
      </div>
      <img src={A("branch.png")} alt="" className="pointer-events-none absolute bottom-10 left-0 w-[110px] lg:w-[calc(206*var(--u))]" />
      <img src={A("star.png")} alt="" className="pointer-events-none absolute hidden lg:block" style={{ left: u(1116), bottom: u(140), width: u(50) }} />
      <div className="px relative grid gap-10 pb-16 sm:grid-cols-2 lg:grid-cols-[calc(543*var(--u))_calc(336*var(--u))_calc(351*var(--u))_1fr] lg:gap-0" style={{ paddingTop: 10 }}>
        <div>
          <img src={A("logo.png")} alt="Eleanor" className="brightness-0" style={{ width: "max(110px, calc(140 * var(--u)))" }} />
          <p className="mt-4 max-w-[330px] leading-[1.6]" style={{ fontSize: fs(15, 14) }}>Dr. Eleanor Miller inspires with faith, compassion, and wisdom, guiding others through life’s challenges with spiritual insight and heartfelt mentorship.</p>
          <div className="mt-5 flex gap-3">{["f", "𝕏", "◎"].map((s, k) => <a key={s} href="#top" aria-label={["Facebook", "X", "Instagram"][k]} className="grid h-9 w-9 place-items-center rounded-full text-white transition hover:scale-110" style={{ background: k === 1 ? PINK : "#e8a5b4" }}>{s}</a>)}</div>
        </div>
        <div><p className="font-bold" style={{ fontSize: fs(28, 20) }}>Quick Links</p><ul className="mt-4 grid gap-2" style={{ fontSize: fs(18, 15) }}>{["Home", "About the Author", "About the Book", "Blogs", "Prayer Wall", "Contact Us"].map((l) => <li key={l}><a href="#top" className="hover:text-[#c53570]">{l}</a></li>)}</ul></div>
        <div><p className="font-bold" style={{ fontSize: fs(28, 20) }}>Useful Links</p><ul className="mt-4 grid gap-3" style={{ fontSize: fs(18, 15) }}>{["Terms And Conditions", "Privacy Policy", "FAQ’s"].map((l) => <li key={l}><a href="#top" className="hover:text-[#c53570]">{l}</a></li>)}</ul></div>
        <div><p className="font-bold" style={{ fontSize: fs(28, 20) }}>Contact Info</p><ul className="mt-4 grid gap-5" style={{ fontSize: fs(19.2, 15) }}>{[["☎", "123-456-789", "tel:123456789"], ["✉", "eleanor.miller@live.ca", "mailto:eleanor.miller@live.ca"], ["⌖", "USA", "#top"]].map(([i, t, h]) => <li key={t}><a href={h} className="flex items-center gap-4 hover:text-[#c53570]"><span className="grid h-9 w-9 place-items-center rounded-full text-white" style={{ background: PINK }}>{i}</span>{t}</a></li>)}</ul></div>
      </div>
      <div className="py-6 text-center" style={{ background: PINK, color: "#fff6f5", fontSize: fs(18, 13) }}>Copyright © 2025 Eleanor - All Rights Reserved.</div>
    </footer>
  );
}

export default function Eleanor() {
  return (
    <div className="el">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <Nav /><Hero /><Author /><Book /><Testimonials /><Reflections /><Contact /><Footer />
    </div>
  );
}
