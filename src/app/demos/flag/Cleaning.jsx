"use client";
import { useState } from "react";
import "@fontsource/anton/400.css";
import "@fontsource-variable/dm-sans";
import { img } from "../../work/data/photos";
import { In, ease } from "./kit";
import { Scene3D } from "../three";
import { glass, Float } from "./fx";
import { motion, AnimatePresence } from "framer-motion";
import { Pro, Marquee, Sec, Heading, Services, Story, Steps, Team, Plans, Prices, Bento, Cards, Gallery, Reviews, Faq, Contact } from "./pro";

const C = { bg: "#F1F3F6", ink: "#14171C", mute: "#6C7380", ghost: "#DDE1E7", teal: "#2BB5A6" };
const display = { fontFamily: '"Anton", Impact, sans-serif', textTransform: "uppercase" };

const T = { r: 22, frame: false, page: "#F1F3F6", paper: "#F1F3F6", ink: "#14171C", mute: "#6C7380", soft: "#FFFFFF", line: "rgba(20,23,28,.1)", a: "#2BB5A6", a2: "#8BE3D9", dark: "#14171C", hf: '"Anton", Impact, sans-serif', hw: 400, up: true, ls: "0", lh: 0.88, bf: '"DM Sans Variable", system-ui, sans-serif', panel: "radial-gradient(ellipse at 85% 0%, rgba(43,181,166,.4), transparent 55%), #14171C" };

function Top() {
  const [bed, setBed] = useState(2);
  const [bath, setBath] = useState(2);
  const [type, setType] = useState(0);
  const [often, setOften] = useState(1);
  const base = 89 + bed * 28 + bath * 22;
  const price = Math.round(base * [1, 1.7, 2.1][type] * [1, 0.85, 0.8][often]);
  const hours = (base / 46 * [1, 1.7, 2.1][type]).toFixed(1);
return (
<> (
    <div className="" style={{ background: C.bg, color: C.ink, fontFamily: '"DM Sans Variable", system-ui, sans-serif' }}>
      <header className="mx-auto flex max-w-[1240px] items-center justify-between px-5 py-5 text-[12px] font-medium uppercase tracking-[0.12em] sm:px-8"><nav className="hidden gap-6 md:flex"><a href="#top">Home</a><a href="#quote">Prices</a><a href="#how">How it works</a></nav><a href="#top" className="text-[24px] italic tracking-[0.05em]" style={display}>Sparkle</a><a href="#quote" className="rounded-full px-5 py-2.5 text-white" style={{ background: C.ink }}>Get a price</a></header>
      <section id="top" className="relative mx-auto max-w-[1240px] overflow-hidden px-5 sm:px-8" style={{ minHeight: 640 }}>
        <p className="pointer-events-none absolute inset-x-0 top-4 select-none text-center text-[30vw] leading-[0.82] lg:text-[340px]" style={{ ...display, color: C.ghost }}>Squeaky<br />clean</p>
        <Scene3D kind="blob" colors={["#BFEDE7", "#FFFFFF"]} intensity={0.35} className="pointer-events-none absolute right-[-10%] top-[8%] h-[520px] w-[520px] sm:right-[6%]" />
        <div className="relative z-10 grid min-h-[560px] items-center lg:grid-cols-2">
          <div>
            <p className="text-[12px] font-medium uppercase tracking-[0.4em]" style={{ color: C.mute }}>Home cleaning · Seattle</p>
            <In><h1 className="mt-4 text-[60px] leading-[0.92] sm:text-[88px]" style={display}>Your<br /><span style={{ color: "#9AA2AE" }}>Saturday</span><br />back.</h1></In>
            <p className="mt-5 max-w-sm text-[16px]" style={{ color: C.mute }}>Same two cleaners every visit, paid $28 an hour with benefits. Eco products, your keys in a lockbox, and a photo checklist when they leave.</p>
            <a href="#quote" className="mt-7 inline-block rounded-full px-7 py-3.5 text-[14px] font-medium uppercase tracking-[0.1em] text-white" style={{ background: C.ink }}>Price my home</a>
          </div>
          <Float d={0.5} amp={8} className="hidden justify-self-end lg:block"><div className="flex items-center gap-3 rounded-full py-2 pl-2 pr-5" style={glass(false)}><img src={img("1686178827149-6d55c72d81df", 200)} alt="" className="h-11 w-11 rounded-full object-cover" /><div><p className="text-[14px] font-semibold">Rosa & Mei</p><p className="text-[12px]" style={{ color: C.mute }}>Your team · 6 years together</p></div></div></Float>
        </div>
      </section>

      {/* quote — signature */}
      <section id="quote" className="mx-auto max-w-[1240px] px-5 pb-24 sm:px-8">
        <div className="grid items-center gap-3 rounded-[24px] bg-white p-3 shadow-[0_30px_60px_-40px_rgba(0,0,0,.4)] md:grid-cols-[1fr_1fr_1.2fr_1.2fr_auto]">
          {[["Bedrooms", bed, setBed, 0, 6], ["Bathrooms", bath, setBath, 1, 5]].map(([l, v, set, mn, mx]) => <div key={l} className="flex items-center justify-between rounded-[16px] px-4 py-3" style={{ background: C.bg }}><span><span className="block text-[11px] uppercase tracking-[0.15em]" style={{ color: C.mute }}>{l}</span><span className="text-[18px] font-semibold">{v}</span></span><span className="flex gap-1"><button type="button" onClick={() => set(Math.max(mn, v - 1))} className="h-8 w-8 rounded-full bg-white">−</button><button type="button" onClick={() => set(Math.min(mx, v + 1))} className="h-8 w-8 rounded-full bg-white">+</button></span></div>)}
          <div className="rounded-[16px] px-4 py-3" style={{ background: C.bg }}><span className="block text-[11px] uppercase tracking-[0.15em]" style={{ color: C.mute }}>Clean</span><div className="mt-1 flex gap-1 text-[13px]">{["Regular", "Deep", "Move-out"].map((x, i) => <button key={x} type="button" onClick={() => setType(i)} className="rounded-full px-2.5 py-1" style={type === i ? { background: C.ink, color: "#fff" } : {}}>{x}</button>)}</div></div>
          <div className="rounded-[16px] px-4 py-3" style={{ background: C.bg }}><span className="block text-[11px] uppercase tracking-[0.15em]" style={{ color: C.mute }}>How often</span><div className="mt-1 flex gap-1 text-[13px]">{["Once", "Fortnightly", "Weekly"].map((x, i) => <button key={x} type="button" onClick={() => setOften(i)} className="rounded-full px-2.5 py-1" style={often === i ? { background: C.ink, color: "#fff" } : {}}>{x}</button>)}</div></div>
          <div className="rounded-[16px] px-5 py-3 text-white" style={{ background: C.teal }}><AnimatePresence mode="wait"><motion.p key={price} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="text-[30px] leading-none" style={display}>${price}</motion.p></AnimatePresence><p className="text-[11px] opacity-90">~{hours} h for two</p></div>
        </div>
        <p className="mt-3 text-[13px]" style={{ color: C.mute }}>Flat price, tax included. Oven and fridge interiors included in deep and move-out cleans. Not happy? We come back free within 24 hours.</p>
      </section>
</div></>
  );
}

export default function Cleaning({ site }) {
  return (
    <Pro theme={T} site={site} nav={false}>
      <Top />

      <Marquee items={["Weekly cleans", "Deep cleans", "Move-out", "Eco products", "Same cleaner", "Seattle"]} />
      <Steps id="how" h={{ a: "How", b: "it works" }} items={[["60 sec", "Quote", "Bedrooms, bathrooms, how often. Price on screen."], ["Pick", "A time", "Two-hour arrival window, text when they're on the way."], ["Same person", "Your cleaner", "The same cleaner every visit, so they know your home."], ["24 h", "Not happy?", "We come back and redo it, free."]]} />
      <Bento h={{ a: "Clean, and", b: "kind about it" }} items={[
        { t: "Eco products, no bleach", d: "Plant-based, fragrance-free options. Safe for kids and dogs.", img: "1686178827149-6d55c72d81df" },
        { t: "paid to cleaners, per hour", v: "$28" },
        { t: "same cleaner every visit", v: "94%" },
        { t: "Insured and background-checked", d: "Every cleaner is an employee, not a gig worker.", img: "1758273238415-01ec03d9ef27" },
        { t: "homes cleaned weekly", v: { to: 860 } },
      ]} />
      <Team h={{ a: "Cleaners", b: "you'll know", cta: "Request" }} items={[
        { n: "Rosa Martínez", r: "Lead cleaner", y: "7 years", k: "Trains every new cleaner. Ovens look new when she's done.", id: "1780733058439-b8952315e59c", x: ["Area", "Capitol Hill"] },
        { n: "Lena Petrova", r: "Cleaner", y: "4 years", k: "Calm, quick, great with pets.", id: "1609371497456-3a55a205d5eb", x: ["Area", "Ballard"] },
        { n: "Kwame Asante", r: "Deep cleans & move-outs", y: "5 years", k: "Gets the deposit back. Every time.", id: "1771594836586-837aa05be563", x: ["Area", "Citywide"] },
      ]} />
      <Reviews h={{ a: "Saturdays,", b: "returned" }} items={[
        ["Same cleaner every two weeks for three years. Rosa is family now.", "Jen & Mike", "Capitol Hill"],
        ["Move-out clean got our full deposit back.", "Sam K.", "Fremont"],
        ["They pay cleaners properly. That's why I chose them.", "Aisha R.", "Ballard"],
        ["Quoted online, booked in a minute, house spotless.", "Tom W.", "Queen Anne"],
      ]} />
      <Faq h={{ a: "Cleaning", b: "questions" }} items={[
        ["Do I need to be home?", "No. Most clients leave a key or a door code."],
        ["Do you bring supplies?", "Everything, including a vacuum with a HEPA filter."],
        ["What if something breaks?", "We're insured, and we'll tell you the same day."],
        ["Can I skip a week?", "Yes, up to 48 hours before, free."],
      ]} />
      <Contact title={["Get your", "Saturday back"]} places={[["Office", "1520 E Pine St\nSeattle, WA 98122"], ["Open", "Mon–Sat 8–6"]]} fields={[["Name"], ["Email", "email"], ["Zip code"]]} select={["Weekly", "Every two weeks", "Monthly", "One-off deep clean", "Move-out"]} button="Get my price" done="Your price and first available slot are in your inbox." legal="Sparkle Home Cleaning LLC · WA UBI 604 118 902" socials={["G", "YP", "IG"]} />
    </Pro>
  );
}
