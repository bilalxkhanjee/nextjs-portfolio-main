"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import "@fontsource/solitreo/400.css";
import "@fontsource/plus-jakarta-sans/500.css";
import "@fontsource/dm-sans/400.css";
import "@fontsource/jost/500.css";

// Coded from the "Leo Jackson — The Bluff" author website Figma design.
// Every image is taken from the design file (backgrounds were captured with the
// text layers hidden). Desktop sizes follow the 1920px canvas via --u; phone layout is my own.
const A = (f) => `/live/leo-jackson/${f}`;
const G = "#354226", INK = "#252525", Y = "#fcd175";
const u = (n) => `calc(${n} * var(--u))`;
const fs = (n, min) => `max(${min}px, calc(${n} * var(--u)))`;
const T = { fontFamily: "'Times New Roman', Times, serif", textTransform: "uppercase", fontWeight: 400, lineHeight: 1 };
const SOL = { fontFamily: "Solitreo, cursive", textTransform: "uppercase", color: G, letterSpacing: "0.04em" };
const BODY = { fontFamily: "'DM Sans', system-ui, sans-serif", color: INK, lineHeight: 1.75 };
const LOREM = "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.";
const up = { initial: { opacity: 0, y: 30 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: "-60px" }, transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] } };
const stroke = { color: G, WebkitTextStroke: "1.5px #fff", textShadow: "0 2px 0 rgba(0,0,0,.08)" };

const CSS = `
.lj{--u:calc(min(100vw,1920px)/1920);font-family:'DM Sans',system-ui,sans-serif;color:${INK};background:#fff;overflow-x:hidden}
.lj .px{padding-left:20px;padding-right:20px}
@media(min-width:640px){.lj .px{padding-left:40px;padding-right:40px}}
@media(min-width:1024px){.lj .px{padding-left:calc(160*var(--u));padding-right:calc(160*var(--u))}}
`;
function Pill({ children, href = "#contact", dark, className = "", onClick }) {
  const Tag = onClick ? "button" : "a";
  return (
    <Tag href={onClick ? undefined : href} onClick={onClick} className={`group inline-flex items-center rounded-full text-white transition hover:-translate-y-0.5 ${className}`} style={{ background: dark ? "#141414" : G, fontSize: fs(16, 14), padding: `5px 5px 5px max(22px, ${u(30)})`, gap: "max(18px, calc(40 * var(--u)))" }}>
      {children}
      <span className="grid place-items-center rounded-full bg-white transition group-hover:rotate-[-45deg]" style={{ color: G, width: "max(34px, calc(40 * var(--u)))", height: "max(34px, calc(40 * var(--u)))" }}>→</span>
    </Tag>
  );
}

const NAV = [["Home", "#top"], ["About the Author", "#author"], ["About the Book", "#book"]];
function Nav() {
  const [open, setOpen] = useState(false);
  return (
    <header className="px absolute inset-x-0 top-0 z-30">
      <div className="flex items-center justify-between" style={{ paddingTop: "max(18px, calc(36 * var(--u)))" }}>
        <a href="#top"><img src={A("logo.png")} alt="Leo Jackson" style={{ width: "max(130px, calc(200 * var(--u)))" }} /></a>
        <nav className="hidden items-center rounded-full lg:flex" style={{ background: "rgba(53,66,38,.55)", backdropFilter: "blur(6px)", padding: u(6), gap: u(12) }}>
          {NAV.map(([l, h], i) => <a key={l} href={h} className={`rounded-full font-medium text-white transition ${i === 0 ? "" : "hover:bg-white/10"}`} style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: fs(17, 14), background: i === 0 ? G : undefined, padding: `${u(12)} ${u(26)}` }}>{l}</a>)}
        </nav>
        <div className="hidden lg:block"><Pill href="#contact">Contact Us</Pill></div>
        <button aria-label="Menu" onClick={() => setOpen(!open)} className="grid h-11 w-11 place-items-center rounded-full text-white lg:hidden" style={{ background: G }}>{open ? "✕" : "☰"}</button>
      </div>
      <AnimatePresence>{open && <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-3 grid gap-1 rounded-2xl p-3 text-white lg:hidden" style={{ background: G }}>{[...NAV, ["Contact Us", "#contact"]].map(([l, h]) => <a key={l} href={h} onClick={() => setOpen(false)} className="rounded-lg px-3 py-3">{l}</a>)}</motion.div>}</AnimatePresence>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative">
      <div className="relative overflow-hidden" style={{ minHeight: "max(560px, calc(652 * var(--u)))" }}>
        <motion.img initial={{ scale: 1.08 }} animate={{ scale: 1 }} transition={{ duration: 2 }} src={A("hero.jpg")} alt="Golden courthouse illustration" className="absolute inset-0 h-full w-full object-cover object-[40%_center]" />
        <div className="px relative flex flex-col items-center text-center" style={{ paddingTop: "max(120px, calc(198 * var(--u)))", paddingBottom: 50 }}>
          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1 }} style={{ ...T, ...stroke, fontSize: fs(156.13, 64), WebkitTextStroke: "2px #fff8e5" }}>The Bluff</motion.h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3, duration: 0.9 }} className="mt-6" style={{ ...BODY, fontSize: fs(20, 15), maxWidth: "max(300px, calc(830 * var(--u)))", marginTop: "max(18px, calc(36 * var(--u)))" }}>{LOREM}</motion.p>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="mt-8 flex flex-wrap justify-center gap-4" style={{ marginTop: "max(24px, calc(44 * var(--u)))", gap: "max(14px, calc(30 * var(--u)))" }}>
            <Pill href="#author">Read More</Pill><Pill href="#book" dark>Buy the Book</Pill>
          </motion.div>
        </div>
      </div>
      <div className="relative" style={{ background: G }}>
        <div className="px relative grid items-center gap-8 py-12 lg:grid-cols-[1fr_calc(628*var(--u))] lg:py-0" style={{ minHeight: "max(0px, calc(312 * var(--u)))" }}>
          <motion.div {...up} className="lg:py-[calc(64*var(--u))]">
            <h2 className="lg:whitespace-nowrap" style={{ ...T, ...stroke, WebkitTextStroke: "1.5px #e9e3c8", fontSize: fs(80, 36) }}>“Why This Book Matter”</h2>
            <p className="mt-6" style={{ ...BODY, color: "#fff", fontSize: fs(20, 15), maxWidth: "max(300px, calc(1040 * var(--u)))", marginTop: "max(16px, calc(22 * var(--u)))" }}>{LOREM}</p>
          </motion.div>
          <motion.img initial={{ opacity: 0, y: 40, rotate: -3 }} animate={{ opacity: 1, y: 0, rotate: 0 }} transition={{ delay: 0.4, duration: 1.2, ease: [0.22, 1, 0.36, 1] }} src={A("hero-book.png")} alt="The Bluff hardcover book" className="mx-auto w-[260px] drop-shadow-2xl lg:absolute lg:bottom-[calc(30*var(--u))] lg:right-[calc(106*var(--u))] lg:w-[calc(473*var(--u))]" />
        </div>
      </div>
    </section>
  );
}

function Author() {
  return (
    <section id="author" className="px grid items-start gap-10 lg:grid-cols-[calc(530*var(--u))_calc(488*var(--u))_1fr] lg:gap-[calc(34*var(--u))]" style={{ paddingTop: "max(60px, calc(111 * var(--u)))", paddingBottom: "max(60px, calc(120 * var(--u)))" }}>
      <motion.div {...up}>
        <p style={{ ...SOL, fontSize: fs(40, 24) }}>About the Author</p>
        <h2 className="mt-2 whitespace-nowrap" style={{ ...T, color: G, fontSize: fs(80, 44) }}>Leo Jackson</h2>
        <p className="mt-5" style={{ ...BODY, fontSize: fs(20, 15) }}>{LOREM}</p>
        <p className="mt-8" style={{ ...BODY, fontSize: fs(20, 15) }}>{LOREM}</p>
      </motion.div>
      <motion.div {...up} className="overflow-hidden"><motion.img whileHover={{ scale: 1.04 }} transition={{ duration: 0.6 }} src={A("author.jpg")} alt="Author Leo Jackson" className="w-full" /></motion.div>
      <motion.div {...up} className="lg:pt-[calc(345*var(--u))]">
        <h3 style={{ ...T, color: G, fontSize: fs(40, 28) }}>why i wrote this book</h3>
        <p className="mt-5" style={{ ...BODY, fontSize: fs(20, 15) }}>{LOREM}</p>
        <Pill href="#book" className="mt-7">Read More</Pill>
      </motion.div>
    </section>
  );
}

function Book() {
  return (
    <section id="book" className="relative overflow-hidden" style={{ background: "#fcd175" }}>
      <img src={A("about-court.jpg")} alt="" className="absolute inset-x-0 bottom-0 w-full" />
      <div className="px relative text-center" style={{ paddingTop: "max(50px, calc(81 * var(--u)))", paddingBottom: "max(50px, calc(80 * var(--u)))" }}>
        <motion.p {...up} style={{ ...SOL, fontSize: fs(40, 24) }}>About the book</motion.p>
        <motion.h2 {...up} className="mt-1" style={{ ...T, ...stroke, fontSize: fs(80, 44) }}>The Bluff</motion.h2>
        <motion.p {...up} className="mx-auto mt-3" style={{ fontFamily: "Solitreo, cursive", color: INK, fontSize: fs(35, 20), maxWidth: 1300 }}>Lorem Ipsum is simply dummy text of the printing and typesetting industry.</motion.p>
        <motion.p {...up} className="mx-auto mt-4" style={{ ...BODY, fontSize: fs(20, 15), maxWidth: "max(300px, calc(1120 * var(--u)))" }}>{LOREM}</motion.p>
        <div className="mx-auto" style={{ marginTop: "max(24px, calc(60 * var(--u)))" }}>
          <motion.img initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 1 }} src={A("books.jpg")} alt="The Bluff front cover, spine and back cover" className="mx-auto w-full max-w-[640px] lg:w-[calc(1175*var(--u))] lg:max-w-none" style={{ WebkitMaskImage: "radial-gradient(ellipse 60% 62% at 50% 50%, #000 70%, transparent 100%)", maskImage: "radial-gradient(ellipse 60% 62% at 50% 50%, #000 70%, transparent 100%)" }} />
        </div>
        <div className="mt-6 flex flex-wrap justify-center gap-4 lg:mt-[calc(40*var(--u))]" style={{ gap: "max(14px, calc(30 * var(--u)))" }}><Pill href="#author">Read More</Pill><Pill href="#contact" dark>Buy the Book</Pill></div>
      </div>
    </section>
  );
}

function Video() {
  const [play, setPlay] = useState(false);
  return (
    <section className="px text-center" style={{ paddingTop: "max(60px, calc(140 * var(--u)))" }}>
      <motion.h2 {...up} style={{ ...T, color: G, fontSize: fs(80, 44) }}>Our Video</motion.h2>
      <motion.div {...up} className="relative mx-auto mt-6 overflow-hidden" style={{ width: "min(100%, calc(1142 * var(--u)))", marginTop: "max(16px, calc(15 * var(--u)))" }}>
        <img src={A("video.jpg")} alt="Courthouse illustration from The Bluff" className="w-full" />
        {!play && <button aria-label="Play video" onClick={() => setPlay(true)} className="absolute inset-0 grid place-items-center"><span className="grid place-items-center rounded-full bg-black/35 text-white backdrop-blur transition hover:scale-110" style={{ width: "max(64px, calc(106 * var(--u)))", height: "max(64px, calc(106 * var(--u)))" }}>▶</span></button>}
        {play && <div className="absolute inset-0 grid place-items-center bg-black/70 text-white" onClick={() => setPlay(false)}><p style={{ ...T, fontSize: 26 }}>Book trailer coming soon</p></div>}
      </motion.div>
    </section>
  );
}

const QUOTE = "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s,Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has";
function Testimonials() {
  const [i, setI] = useState(0);
  const n = 7;
  const card = (k, big) => (
    <div key={k} className={`border border-[#e5b545]/60 text-left transition-all duration-500 ${big ? "" : "hidden md:block"}`} style={{ background: big ? "#fbcd63" : "#fbdb8f", padding: big ? `max(18px, ${u(29)}) max(18px, ${u(29)}) max(26px, ${u(30)})` : `max(16px, ${u(24)})`, width: big ? "max(280px, calc(574 * var(--u)))" : "calc(498 * var(--u))" }}>
      <div className="flex items-center gap-3 border-b border-black/40 pb-4" style={{ fontFamily: "system-ui, sans-serif", fontWeight: 600, color: big ? "#545454" : "#5a5a5a", fontSize: big ? fs(25.75, 17) : fs(22.25, 15) }}>
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" /></svg>JOHN DOE
      </div>
      <p className="mt-4" style={{ fontFamily: "system-ui, sans-serif", color: big ? "#545454" : "#5a5a5a", fontSize: big ? fs(19.9, 15) : fs(17.2, 14), lineHeight: 1.6 }}>{QUOTE}</p>
    </div>
  );
  return (
    <section className="px text-center" style={{ paddingTop: "max(60px, calc(150 * var(--u)))", paddingBottom: "max(60px, calc(140 * var(--u)))" }}>
      <motion.p {...up} style={{ ...SOL, fontSize: fs(40, 24) }}>Testimonials</motion.p>
      <motion.h2 {...up} className="mt-1" style={{ ...T, color: G, fontSize: fs(80, 36) }}>What our reader’s say</motion.h2>
      <div className="relative mx-auto mt-10 flex items-center justify-center" style={{ marginTop: "max(30px, calc(52 * var(--u)))", gap: "max(12px, calc(20 * var(--u)))" }}>
        <button aria-label="Previous" onClick={() => setI((i + n - 1) % n)} className="grid shrink-0 place-items-center rounded-full text-white transition hover:scale-110" style={{ background: G, width: "max(40px, calc(66 * var(--u)))", height: "max(40px, calc(66 * var(--u)))" }}>←</button>
        <AnimatePresence mode="wait"><motion.div key={i} initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} transition={{ duration: 0.35 }} className="flex items-center" style={{ gap: "max(12px, calc(20 * var(--u)))" }}>{card("a", false)}{card("b", true)}{card("c", false)}</motion.div></AnimatePresence>
        <button aria-label="Next" onClick={() => setI((i + 1) % n)} className="grid shrink-0 place-items-center rounded-full text-white transition hover:scale-110" style={{ background: G, width: "max(40px, calc(66 * var(--u)))", height: "max(40px, calc(66 * var(--u)))" }}>→</button>
      </div>
      <div className="mt-8 flex justify-center gap-2">{Array.from({ length: n }, (_, k) => <button key={k} aria-label={`Slide ${k + 1}`} onClick={() => setI(k)} className="h-2.5 rounded-full transition-all" style={{ width: k === i ? 90 : 10, background: k === i ? G : "#ddd" }} />)}</div>
    </section>
  );
}

function Blogs() {
  return (
    <section className="px" style={{ background: "#fbcc64", paddingTop: "max(50px, calc(60 * var(--u)))", paddingBottom: "max(50px, calc(90 * var(--u)))" }}>
      <div className="text-center">
        <motion.p {...up} style={{ ...SOL, fontSize: fs(40, 24) }}>Blogs</motion.p>
        <motion.h2 {...up} className="mt-1" style={{ ...T, ...stroke, fontSize: fs(80, 40) }}>Our Recent Blogs</motion.h2>
      </div>
      <div className="mx-auto mt-10 grid gap-8 md:grid-cols-3" style={{ maxWidth: "calc(1500 * var(--u) + 200px)", marginTop: "max(30px, calc(40 * var(--u)))", gap: "max(24px, calc(40 * var(--u)))" }}>
        {[1, 2, 3].map((k) => (
          <motion.article {...up} key={k} className="group">
            <div className="overflow-hidden"><img src={A(`blog${k}.jpg`)} alt="Blog post" className="w-full transition duration-700 group-hover:scale-[1.03]" /></div>
            <p className="mt-4" style={{ ...BODY, fontSize: fs(20, 15) }}>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry&apos;s standard dummy text ever since the 1500s,</p>
            <Pill href="#contact" className="mt-5">Read More</Pill>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

function Contact() {
  const [sent, setSent] = useState(false);
  const F = ["Name*", "Email Address*", "Phone Number*", "Your Message*"];
  return (
    <section id="contact" className="px grid gap-10 lg:grid-cols-[calc(720*var(--u))_1fr]" style={{ paddingTop: "max(60px, calc(100 * var(--u)))", paddingBottom: "max(60px, calc(120 * var(--u)))" }}>
      <motion.div {...up} className="text-center lg:pl-[calc(120*var(--u))] lg:text-left">
        <h2 style={{ ...T, color: G, fontSize: fs(80, 44) }}>Get In Touch</h2>
        <img src={A("contact-book.jpg")} alt="The Bluff book front and back" className="mx-auto mt-8 w-full max-w-[520px] lg:mx-0 lg:w-[calc(616*var(--u))] lg:max-w-none" />
      </motion.div>
      <motion.form {...up} onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="lg:pl-[calc(70*var(--u))]">
        <h3 style={{ ...T, color: G, fontSize: fs(60, 34) }}>Send Us a Message</h3>
        <p className="mt-3 max-w-[560px]" style={{ fontFamily: "'DM Sans', sans-serif", color: "#141414", fontSize: fs(18, 15) }}>Have a question or need assistance? Send us a message, and our team will respond as quickly as possible.</p>
        <div className="mt-6 grid gap-8 lg:pr-[calc(160*var(--u))]">
          {F.map((f) => (f === "Your Message*" ? <textarea key={f} required placeholder={f} rows={3} className="resize-none border-b border-black/70 bg-transparent px-4 pb-3 outline-none placeholder:text-[#252525]" style={{ fontFamily: "Poppins, sans-serif", fontSize: fs(18, 15) }} /> : <input key={f} required={f !== "Phone Number*"} type={f.startsWith("Email") ? "email" : "text"} placeholder={f} className="border-b border-black/70 bg-transparent px-4 pb-3 outline-none placeholder:text-[#252525]" style={{ fontSize: fs(18, 15) }} />))}
        </div>
        <Pill onClick={() => {}} className="mt-8">{sent ? "Sent ✓" : "Submit"}</Pill>
      </motion.form>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t-2 border-[#fbcc64]/70 text-center">
      <div className="px" style={{ paddingTop: "max(40px, calc(60 * var(--u)))", paddingBottom: "max(30px, calc(40 * var(--u)))" }}>
        <img src={A("logo.png")} alt="Leo Jackson" className="mx-auto" style={{ width: "max(150px, calc(240 * var(--u)))" }} />
        <p className="mx-auto mt-5" style={{ fontFamily: "Jost, sans-serif", fontWeight: 500, fontSize: fs(16, 13), lineHeight: 1.7, maxWidth: "max(300px, calc(840 * var(--u)))" }}>Lorem ipsum dolor sit amet, consectetur adipiscin elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua labore.Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.</p>
        <nav className="mt-6 flex flex-wrap justify-center gap-x-8 gap-y-2" style={{ fontFamily: "Jost, sans-serif", fontWeight: 500, fontSize: fs(18, 14) }}>{["Home", "About The Author", "About The Book", "Contact Us"].map((l) => <a key={l} href="#top" className="hover:text-[#354226]">{l}</a>)}</nav>
        <p className="mt-6" style={{ ...T, textTransform: "uppercase", fontSize: fs(20, 15) }}>follow us on</p>
        <div className="mt-3 flex justify-center gap-3">{["f", "x", "ig"].map((s) => <a key={s} href="#top" aria-label={s} className="grid h-8 w-8 place-items-center rounded-full bg-[#252525] text-[11px] font-bold text-white hover:bg-[#354226]">{s === "ig" ? "◎" : s}</a>)}</div>
      </div>
      <div className="py-5 font-medium uppercase" style={{ background: Y, fontFamily: "Roboto, system-ui, sans-serif", fontSize: fs(16, 12) }}>Copyright © 2025 Leo Jackson - All Rights Reserved.</div>
    </footer>
  );
}

export default function LeoJackson() {
  return (
    <div className="lj">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <Nav /><Hero /><Author /><Book /><Video /><Testimonials /><Blogs /><Contact /><Footer />
    </div>
  );
}
