"use client";
import { useState } from "react";
import "@fontsource/bodoni-moda/400.css";
import "@fontsource/bodoni-moda/400-italic.css";
import "@fontsource/work-sans/400.css";
import "@fontsource/work-sans/500.css";
import { motion, AnimatePresence } from "framer-motion";
import { Pro, Hero, Marquee, Sec, Heading, Cards, Story, Team, Steps, Reviews, Faq, Contact, Bento, useT, heading } from "./pro";
import { ease } from "./kit";

const T = {
  page: "#E3DDD1", paper: "#F4F1EA", ink: "#141311", mute: "#7C776D", soft: "#EAE5DA", line: "rgba(20,19,17,.14)",
  a: "#8B6B43", a2: "#D2B48C", a3: "#5E4628", dark: "#141311", hl: "#8B6B43", em: true,
  hf: '"Bodoni Moda", Didot, serif', hw: 400, up: false, ls: "-0.02em", lh: 0.9, bf: '"Work Sans", system-ui, sans-serif',
  r: 4, pill: false, navDark: true, star: "·", logoF: '"Bodoni Moda", Didot, serif',
  panel: "radial-gradient(ellipse at 90% 100%, rgba(139,107,67,.5), transparent 55%), #141311",
};
const MARKET = {
  "Bel Air": { med: "$9.8M", dom: "64", chg: "+4.1%", pts: [52, 55, 54, 58, 61, 60, 63, 66, 64, 68, 71, 72] },
  Brentwood: { med: "$5.2M", dom: "38", chg: "+2.6%", pts: [40, 42, 41, 44, 43, 46, 47, 46, 49, 50, 49, 52] },
  "Santa Monica": { med: "$4.1M", dom: "45", chg: "−1.2%", pts: [60, 59, 61, 58, 57, 58, 56, 55, 57, 55, 54, 54] },
  "Hollywood Hills": { med: "$3.6M", dom: "52", chg: "+0.8%", pts: [44, 43, 45, 46, 44, 45, 47, 46, 45, 47, 46, 47] },
};

function Market() {
  const T = useT(); const [hood, setHood] = useState("Bel Air"); const m = MARKET[hood];
  const max = Math.max(...m.pts), min = Math.min(...m.pts);
  const path = m.pts.map((v, i) => `${i ? "L" : "M"}${(i / 11) * 600} ${150 - ((v - min) / (max - min || 1)) * 120}`).join(" ");
  return (
    <section id="market" className="px-2 py-2 sm:px-3">
      <div className="grid gap-12 px-5 py-20 text-[#F4F1EA] sm:px-12 lg:grid-cols-12" style={{ background: T.panel, borderRadius: 14 }}>
        <div className="lg:col-span-4">
          <Heading light center={false} kicker="Market index · Dec 2026" a="What houses" b="really sell for" />
          <div className="mt-8 flex flex-wrap gap-2">{Object.keys(MARKET).map((k) => <button key={k} type="button" onClick={() => setHood(k)} className="border px-4 py-2 text-[13px] transition" style={hood === k ? { background: "#F4F1EA", color: T.ink, borderColor: "#F4F1EA" } : { borderColor: "rgba(244,241,234,.25)" }}>{k}</button>)}</div>
        </div>
        <div className="lg:col-span-7 lg:col-start-6">
          <div className="grid grid-cols-3 gap-6 border-b pb-8" style={{ borderColor: "rgba(244,241,234,.2)" }}>{[["Median sale", m.med], ["Days on market", m.dom], ["12 months", m.chg]].map(([l, v]) => <div key={l}><p className="text-[12px] opacity-60">{l}</p><AnimatePresence mode="wait"><motion.p key={hood + l} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-2 text-[34px] sm:text-[52px]" style={heading(T)}>{v}</motion.p></AnimatePresence></div>)}</div>
          <svg viewBox="0 0 600 160" className="mt-8 w-full" aria-label={`Price trend in ${hood}`}>{[30, 70, 110, 150].map((y) => <line key={y} x1="0" x2="600" y1={y} y2={y} stroke="rgba(244,241,234,.1)" />)}<motion.path key={hood} d={path} fill="none" stroke={T.a2} strokeWidth="2.5" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.4, ease }} /></svg>
          <div className="mt-2 flex justify-between text-[11px] opacity-50"><span>Jan</span><span>Jun</span><span>Dec</span></div>
          <p className="mt-6 text-[13px] opacity-60">Single-family sales over $2M, from MLS closed data. We send the full report to anyone who asks, buying or not.</p>
        </div>
      </div>
    </section>
  );
}

export default function Estate({ site }) {
  return (
    <Pro theme={T} site={site} brand="HAVEN" nav={[["Homes", "#homes"], ["Market", "#market"], ["Agents", "#team"], ["Sell", "#book"]]} cta="Valuation">
      <Hero v="editorial" title={["Haven Estates"]} img="1613490493576-7fde63acd811" sub="Houses with a past, on the Westside. 1247 Stradella Road, Bel Air — Paul R. Williams, 1952." stats={[["$186M", "sold in 2026"], [{ to: 31 }, "homes"], ["41", "avg. days on market"]]} />
      <Marquee items={["Bel Air", "Brentwood", "Santa Monica", "Hollywood Hills", "Holmby Hills", "Pacific Palisades", "Los Feliz"]} />
      <Cards id="homes" v="grid" h={{ kicker: "Issue 14 · Winter 2026", a: "On the", b: "market", sub: "Four homes, updated today. Every listing carries its architect and year." }} items={[
        { t: "1247 Stradella Road", s: "Bel Air · $14,950,000 · 6 bd · Paul R. Williams, 1952", id: "1613490493576-7fde63acd811", tag: "Just listed" },
        { t: "2818 Westridge Road", s: "Brentwood · $8,250,000 · post-and-beam, 1961", id: "1505843513577-22bb7d21e455", tag: "Open Sun 2–5" },
        { t: "440 Adelaide Drive", s: "Santa Monica · $11,400,000 · Spanish Colonial, 1928", id: "1706808849780-7a04fbac83ef", tag: "In escrow" },
        { t: "7944 Mulholland Terrace", s: "Hollywood Hills · $6,795,000 · glass & steel, 2019", id: "1724582586529-62622e50c0b3", tag: "Price improved" },
      ]} />
      <Market />
      <Story h={{ a: "Seven agents,", b: "thirty houses a year", sub: "We are a small brokerage. We sell around thirty houses a year, most of them older than we are, and we write about every one as if it were the only one." }} img="1705321963943-de94bb3f0dd3" img2="1646987916641-1f3c8992daa2" points={[
        ["An essay for every house", "Architect, history, the light at 4 pm. Buyers read it; it's why they come."],
        ["Photographed by architects' photographers", "Not real-estate wide-angles. Shot over two days in natural light."],
        ["One agent, start to finish", "The person who lists your house is the person who hands over the keys."],
      ]} stats={[["$186M", "2026 sales"], ["98.4%", "of list price"], [{ to: 7 }, "agents"]]} />
      <Bento h={{ a: "Selling with", b: "Haven" }} items={[
        { t: "Architectural histories", d: "We research permits, original drawings and past owners for every listing.", img: "1646987916641-1f3c8992daa2" },
        { t: "of asking, on average", v: "98.4%" },
        { t: "average days on market", v: { to: 41 } },
        { t: "Private previews first", d: "Our list of 1,200 buyers sees your house two weeks before the MLS.", img: "1724582586529-62622e50c0b3" },
        { t: "commission, all-in", v: "2.5%" },
      ]} />
      <Team h={{ a: "Agents", b: "with licence numbers", cta: "Write to" }} items={[
        { n: "Claire Duval", r: "Founder", y: "DRE #01893422", k: "Bel Air and Holmby Hills. Sold four Paul R. Williams houses — more than anyone in LA.", id: "1585240975858-7264fd020798", x: ["Areas", "Bel Air · Holmby Hills"] },
        { n: "Marcus Bell", r: "Partner", y: "DRE #01977563", k: "Brentwood and the Palisades. Former architect, reads blueprints like menus.", id: "1600878459138-e1123b37cb30", x: ["Areas", "Brentwood · Palisades"] },
        { n: "Yuki Tanaka", r: "Agent", y: "DRE #02104118", k: "Santa Monica and Venice. Specialises in 1920s Spanish Colonial.", id: "1609436132311-e4b0c9370469", x: ["Areas", "Santa Monica · Venice"] },
        { n: "Daniel Ochoa", r: "Agent", y: "DRE #02231905", k: "Hollywood Hills and Los Feliz. The person to call about a Neutra.", id: "1771594836586-837aa05be563", x: ["Areas", "Hills · Los Feliz"] },
      ]} />
      <Steps h={{ a: "How we sell", b: "a house" }} items={[["Week 1", "Valuation", "A real number, with the comps that support it. Free, even if you don't list."], ["Weeks 2–3", "The story", "Research, essay, two days of photography."], ["Weeks 4–5", "Private preview", "1,200 buyers see it before the MLS does."], ["Week 6+", "Market & close", "Open houses on Sundays, offers reviewed with you, keys handed over in person."]]} />
      <Reviews h={{ a: "Sellers and", b: "buyers" }} items={[
        ["Claire found the original 1952 drawings in a basement in Pasadena. It sold in nine days.", "The Harlan family", "Bel Air"],
        ["The essay about our house made me cry. Then it made us $400K over asking.", "Sarah & Ken", "Brentwood"],
        ["Marcus talked us out of a house with a cracked foundation. We'll use him forever.", "R. Patel", "Palisades"],
        ["They don't do wide-angle photos. The house looked like itself.", "J. Moreau", "Santa Monica"],
      ]} />
      <Faq h={{ a: "Questions about", b: "selling" }} items={[
        ["What do you charge?", "2.5% all-in, including photography, research and the private preview. No extra marketing fees."],
        ["Do you only sell old houses?", "Mostly, but not only. We sell anything with a story — including a 2019 glass house in the Hills."],
        ["Is the valuation really free?", "Yes. You'll get a written number with comparable sales, whether or not you list with us."],
        ["Can I see the market report?", "Ask and we'll email the full December report. Buying or not."],
      ]} />
      <Contact title={["Thinking of", "selling?"]} places={[["Office", "9440 Santa Monica Blvd\nBeverly Hills, CA 90210"], ["Call", "(310) 278-4100\nMon–Sat 9–6"]]} fields={[["Your name"], ["Address of the property"], ["Email or phone"]]} button="Request a valuation" done="Claire or Marcus will call within one working day." legal="Haven Estates · DRE #02018834 · Equal housing opportunity" />
    </Pro>
  );
}
