"use client";
import { useState } from "react";
import "@fontsource/dm-serif-display/400.css";
import "@fontsource/dm-serif-display/400-italic.css";
import "@fontsource-variable/dm-sans";
import { motion, AnimatePresence } from "framer-motion";
import { Scene3D } from "../three";
import { glass, Float } from "./fx";
import { Pro, Marquee, Sec, Heading, Bento, Story, Steps, Gallery, Reviews, Faq, Contact, Ph, Btn, useT } from "./pro";
import { ease } from "./kit";

const T = {
  page: "#DDEDF2", paper: "#F3F8FA", ink: "#1D2A33", mute: "#5F6E78", soft: "#FFFFFF", line: "rgba(29,42,51,.12)",
  a: "#1D2A33", a2: "#9ED8E6", a3: "#3E7E91", dark: "#1D2A33", hl: "#3E7E91", em: true,
  hf: '"DM Serif Display", Georgia, serif', hw: 400, up: false, ls: "-0.02em", lh: 0.92, bf: '"DM Sans Variable", system-ui, sans-serif',
  r: 28, navDark: true, star: "◦", btnDark: false, logoF: '"DM Serif Display", Georgia, serif',
  panel: "radial-gradient(ellipse at 80% 0%, rgba(158,216,230,.45), transparent 55%), #1D2A33",
};
const PRODUCTS = {
  cleanser: ["Cloud Cleanse", "Gel-to-milk cleanser", "$24", "1608068811588-3a67006b7489"],
  serum: ["Dew Serum", "5% niacinamide + panthenol", "$38", "1583209814683-c023dd293cc6"],
  retinal: ["Night Shift", "0.1% retinal in squalane", "$46", "1785581778868-79100f7fe56c"],
  cream: ["Barrier Cream", "Ceramides, no fragrance", "$32", "1608068811588-3a67006b7489"],
  spf: ["Daylight SPF 40", "Mineral, no white cast", "$34", "1583209814683-c023dd293cc6"],
  acid: ["Clear Days", "2% salicylic acid toner", "$28", "1785581778868-79100f7fe56c"],
};
const ROUTINE = {
  Dry: { am: ["cleanser", "serum", "cream", "spf"], pm: ["cleanser", "retinal", "cream"] },
  Oily: { am: ["cleanser", "acid", "serum", "spf"], pm: ["cleanser", "serum", "cream"] },
  Sensitive: { am: ["cleanser", "cream", "spf"], pm: ["cleanser", "cream"] },
  Combination: { am: ["cleanser", "serum", "spf"], pm: ["cleanser", "retinal", "cream"] },
};

function BlobHero() {
  const T = useT();
  return (
    <section id="top" className="p-2 pt-2 sm:p-3">
      <div className="relative overflow-hidden" style={{ borderRadius: 32, background: "radial-gradient(ellipse at 70% 30%, #E9F7FB 0%, #BFE6F0 40%, #8FC9DA 100%)" }}>
        <Scene3D kind="blob" colors={["#7FD3E8", "#FFFFFF"]} intensity={0.55} className="pointer-events-none absolute right-[-12%] top-[8%] h-[80%] w-[80%] sm:right-[2%] sm:w-[50%]" />
        <div className="relative z-10 grid min-h-[92svh] items-end gap-8 px-5 pb-10 pt-28 sm:px-10 lg:grid-cols-[1.2fr_1fr]">
          <div className="pb-4">
            <p className="text-[14px] font-medium" style={{ color: T.mute }}>Clinically tested · fragrance-free · made in Los Angeles</p>
            <motion.h1 initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.1, ease }} className="mt-4 text-[17vw] leading-[0.88] tracking-[-0.02em] sm:text-[110px] lg:text-[136px]" style={{ fontFamily: T.hf }}>Skin that <em>drinks</em> it in.</motion.h1>
            <div className="mt-8 flex flex-wrap items-center gap-4"><Btn href="#routine">Build my routine</Btn><span className="rounded-full px-4 py-2 text-[13px]" style={glass(false)}>★ 4.8 · 12,400 reviews</span></div>
          </div>
          <div className="hidden gap-3 self-end lg:grid lg:grid-cols-2">
            <Float d={0.5} amp={8}><div className="rounded-[24px] p-5" style={glass(false)}><p className="text-[44px] leading-none" style={{ fontFamily: T.hf }}>+62%</p><p className="mt-2 text-[13px]" style={{ color: T.mute }}>skin hydration after 4 weeks, 38-person study</p></div></Float>
            <Float d={0.7} amp={12}><div className="flex items-center gap-3 rounded-[24px] p-3" style={glass(false)}><Ph id="1583209814683-c023dd293cc6" w={300} className="h-20 w-16 shrink-0" style={{ borderRadius: 14 }} /><div><p className="text-[15px] font-medium">Dew Serum</p><p className="text-[13px]" style={{ color: T.mute }}>$38 · bestseller</p></div></div></Float>
          </div>
        </div>
      </div>
    </section>
  );
}
function Routine() {
  const T = useT(); const [skin, setSkin] = useState("Combination"); const [time, setTime] = useState("am"); const steps = ROUTINE[skin][time];
  const total = [...new Set([...ROUTINE[skin].am, ...ROUTINE[skin].pm])].reduce((s, k) => s + +PRODUCTS[k][2].slice(1), 0);
  return (
    <Sec id="routine">
      <Heading kicker="Routine builder" a="Your routine," b="in the right order" sub="Pick your skin type. Morning and evening steps, in the order they go on." />
      <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
        <div className="flex flex-wrap gap-2">{Object.keys(ROUTINE).map((k) => <button key={k} type="button" onClick={() => setSkin(k)} className="rounded-full border px-5 py-2.5 text-[14px]" style={skin === k ? { background: T.ink, color: "#fff", borderColor: T.ink } : { borderColor: T.line }}>{k}</button>)}</div>
        <div className="flex rounded-full p-1" style={{ background: "#E3EEF2" }}>{[["am", "☀ Morning"], ["pm", "☾ Evening"]].map(([k, l]) => <button key={k} type="button" onClick={() => setTime(k)} className="relative rounded-full px-5 py-2 text-[14px]">{time === k && <motion.span layoutId="tm" className="absolute inset-0 rounded-full bg-white shadow" />}<span className="relative">{l}</span></button>)}</div>
      </div>
      <motion.ol layout className="mx-auto mt-10 grid max-w-[1240px] gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <AnimatePresence mode="popLayout">{steps.map((k, i) => { const [n, d, p, ph] = PRODUCTS[k]; return (
          <motion.li layout key={skin + time + k} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.9 }} transition={{ duration: 0.45, ease, delay: i * 0.06 }} className="overflow-hidden" style={{ background: "#fff", borderRadius: 24 }}>
            <div className="relative"><Ph id={ph} w={700} className="aspect-[4/3]" /><span className="absolute left-3 top-3 grid h-9 w-9 place-items-center rounded-full text-[14px] font-semibold" style={glass(false)}>{i + 1}</span></div>
            <div className="p-5"><p className="text-[22px] leading-tight" style={{ fontFamily: T.hf }}>{n}</p><p className="mt-1 text-[14px]" style={{ color: T.mute }}>{d}</p><p className="mt-3 text-[15px] font-medium">{p}</p></div>
          </motion.li>); })}</AnimatePresence>
      </motion.ol>
      <div className="mx-auto mt-6 flex max-w-[1240px] flex-wrap items-center justify-between gap-4 p-6 text-white" style={{ background: T.ink, borderRadius: 24 }}>
        <p className="text-[18px]">Full {skin.toLowerCase()} routine, morning and night: <span style={{ fontFamily: T.hf, fontSize: 30 }}>${total}</span> <span className="opacity-60">· lasts about 10 weeks</span></p>
        <a href="#book" className="rounded-full bg-white px-6 py-3 text-[14px] font-medium text-[#1D2A33]">Add the set — save 15%</a>
      </div>
    </Sec>
  );
}

export default function Skincare({ site }) {
  return (
    <Pro theme={T} site={site} brand={<em>dewdrop</em>} nav={[["Routine", "#routine"], ["Ingredients", "#ingredients"], ["Results", "#results"], ["Journal", "#gallery"]]} cta="Bag (0)">
      <BlobHero />
      <Marquee items={["Fragrance-free", "Niacinamide", "Ceramides", "Retinal 0.1%", "Mineral SPF 40", "Dermatologist-tested", "Refillable"]} />
      <Routine />
      <Bento id="ingredients" h={{ a: "Six ingredients", b: "doing the work" }} items={[
        { t: "Niacinamide 5%", d: "Calms redness and evens tone. The workhorse of Dew Serum.", img: "1583209814683-c023dd293cc6" },
        { t: "fragrance in anything we make", v: "0%" },
        { t: "hydration after 4 weeks", v: { to: 62, s: "%" } },
        { t: "Retinal, not retinol", d: "One step closer to what skin uses. 0.1% in squalane, gentler than it sounds.", img: "1785581778868-79100f7fe56c" },
        { t: "ingredients per product, max", v: { to: 12 } },
      ]} />
      <Story id="results" h={{ a: "Tested on", b: "38 real people", sub: "Four weeks, independent lab, all skin types. We publish the study — including the two people it didn't help." }} img="1608068811588-3a67006b7489" img2="1785581778868-79100f7fe56c" stats={[["+62%", "hydration"], ["−31%", "redness"], ["36 / 38", "would keep using"]]} />
      <Steps h={{ a: "Refill,", b: "don't rebuy" }} items={[["Order 1", "Glass bottle", "Your first order comes in a heavy glass bottle you keep."], ["Every 10 wks", "Refill pouch", "A compostable pouch arrives. 20% cheaper than a new bottle."], ["Pour", "Top up", "Funnel included. Takes thirty seconds over the sink."], ["Return", "Send them back", "Empty pouches go back in the same envelope, free."]]} />
      <Gallery h={{ a: "On real", b: "skin" }} handle="@dewdrop.skin" ids={["1608068811588-3a67006b7489", "1583209814683-c023dd293cc6", "1785581778868-79100f7fe56c", "1494790108377-be9c29b29330", "1764971591006-b6eb67a8f0cb", "1609371497456-3a55a205d5eb", "1659481993364-4512775ed911", "1563170446-9c3c0622d8a9"]} />
      <Reviews h={{ a: "12,400", b: "reviews, 4.8 ★" }} items={[
        ["First serum that didn't break me out. Six months in.", "Jade T.", "combination skin"],
        ["The routine builder told me to stop using three products. Skin's never been calmer.", "Marisol V.", "sensitive"],
        ["Night Shift is the only retinal I can use without peeling.", "Hannah L.", "dry"],
        ["The SPF actually has no white cast on brown skin.", "Ama K.", "oily"],
      ]} />
      <Faq h={{ a: "Skin", b: "questions" }} items={[
        ["Can I use retinal and niacinamide together?", "Yes — that's why they're paired in the evening routine. Start retinal twice a week."],
        ["Is it safe in pregnancy?", "Skip Night Shift (retinal). Everything else is fine, but check with your doctor."],
        ["What if it doesn't suit my skin?", "60-day returns, even on opened bottles."],
        ["Is it vegan and cruelty-free?", "Yes, Leaping Bunny certified. Every product is vegan."],
      ]} />
      <Contact title={["Find your", "routine"]} places={[["Studio", "1220 Abbot Kinney Blvd\nVenice, CA 90291"], ["Help", "hello@dewdrop.com\nSkin advice by email, free"]]} fields={[["Email", "email"]]} select={["Dry", "Oily", "Sensitive", "Combination", "Not sure"]} button="Send my routine" done="Your routine and a 15% code are in your inbox." legal="Dewdrop Skin Inc. · Leaping Bunny certified" socials={["IG", "TT", "YT"]} />
    </Pro>
  );
}
