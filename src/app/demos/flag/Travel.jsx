"use client";
import { useState } from "react";
import "@fontsource/cormorant-garamond/300.css";
import "@fontsource/cormorant-garamond/400.css";
import "@fontsource/jost/400.css";
import "@fontsource/jost/500.css";
import { motion, AnimatePresence } from "framer-motion";
import { img } from "../../work/data/photos";
import { DepthHero, glass, Float } from "./fx";
import { Pro, Sec, Heading, Steps, Story, Team, Bento, Reviews, Faq, Contact, Marquee, Ph, useT } from "./pro";
import { ease } from "./kit";

const T = {
  page: "#DCCFC8", paper: "#F4EEEA", ink: "#1E2226", mute: "#6D6A6A", soft: "#EADCD6", line: "rgba(30,34,38,.13)",
  a: "#1E2226", a2: "#D9A68F", a3: "#3A3F45", dark: "#1E2226", hl: "#9A6B57", em: true,
  hf: '"Cormorant Garamond", Georgia, serif', hw: 300, up: false, ls: "-0.01em", lh: 0.92, bf: '"Jost", system-ui, sans-serif',
  r: 26, star: "◇", logoF: '"Cormorant Garamond", Georgia, serif', btnDark: false,
  panel: "radial-gradient(ellipse at 80% 0%, rgba(217,166,143,.4), transparent 55%), #1E2226",
};
const serif = { fontFamily: '"Cormorant Garamond", Georgia, serif' };
const REGIONS = ["Europe", "Asia", "Africa", "South America", "Oceania"];
const TRIPS = {
  Europe: [["Dolomites hut to hut", "Italy · 8 days", "$3,480", "1774192894413-9e16a8a84434", "Walk", 4.9], ["Lofoten by boat", "Norway · 6 days", "$4,120", "1590501006616-38ffdd0713ac", "Sail", 4.8], ["Slovenian lakes", "Slovenia · 5 days", "$2,260", "1634139104613-56ee22e1c0a8", "Walk", 4.9]],
  Asia: [["Hội An to Huế, slowly", "Vietnam · 9 days", "$2,980", "1559310589-2673bfe16970", "Food", 4.9], ["Kumano Kodo", "Japan · 7 days", "$4,650", "1583244685026-d8519b5e3d21", "Walk", 5.0], ["Komodo liveaboard", "Indonesia · 6 days", "$3,900", "1571502297375-0fe3ea2d1d48", "Sail", 4.7]],
  Africa: [["Atlas & desert", "Morocco · 8 days", "$2,640", "1559310589-2673bfe16970", "Walk", 4.8], ["Okavango by mokoro", "Botswana · 7 days", "$7,200", "1571502297375-0fe3ea2d1d48", "Wildlife", 4.9], ["Cape winelands", "South Africa · 6 days", "$3,100", "1583244685026-d8519b5e3d21", "Food", 4.8]],
  "South America": [["Torres del Paine W", "Chile · 7 days", "$4,380", "1774192894413-9e16a8a84434", "Walk", 4.9], ["Sacred Valley", "Peru · 8 days", "$3,560", "1590501006616-38ffdd0713ac", "Walk", 4.8], ["Galápagos small ship", "Ecuador · 8 days", "$6,900", "1571502297375-0fe3ea2d1d48", "Sail", 4.9]],
  Oceania: [["Milford & Routeburn", "New Zealand · 9 days", "$5,240", "1634139104613-56ee22e1c0a8", "Walk", 5.0], ["Tasmania east coast", "Australia · 6 days", "$3,380", "1590501006616-38ffdd0713ac", "Walk", 4.8], ["Fiji outer islands", "Fiji · 7 days", "$4,100", "1571502297375-0fe3ea2d1d48", "Sail", 4.7]],
};

function DepthSearch() {
  const T = useT(); const [style, setStyle] = useState("Walk"); const [who, setWho] = useState(2);
  return (
    <>
      <DepthHero id="top" src={img("1774192894413-9e16a8a84434", 2400)} cut={66} className="h-[100svh] min-h-[700px]" textClass="top-[13%] text-center text-white" overlay="linear-gradient(180deg, rgba(20,24,30,.35), transparent 40%)">
        <motion.p initial={{ opacity: 0, letterSpacing: "0.8em" }} animate={{ opacity: 1, letterSpacing: "0.4em" }} transition={{ duration: 1.4, ease }} className="text-[12px] uppercase sm:text-[14px]">The world&rsquo;s most</motion.p>
        <motion.h1 initial={{ opacity: 0, y: 60, scale: 1.05 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: 1.6, ease, delay: 0.15 }} className="mt-3 text-[19vw] font-light uppercase leading-[0.82] tracking-[0.02em] sm:text-[17vw]" style={serif}>Extra<br />ordinary</motion.h1>
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.1, duration: 1 }} className="mt-3 text-[9vw] font-light uppercase leading-none tracking-[0.18em] sm:text-[6vw]" style={serif}>places</motion.p>
      </DepthHero>
      <div className="relative z-20 mx-auto -mt-28 max-w-[1100px] px-4 sm:-mt-24 sm:px-10">
        <Float amp={4} dur={7}>
          <form id="plan" onSubmit={(e) => e.preventDefault()} className="grid items-center gap-2 rounded-[22px] p-3 text-[14px] sm:grid-cols-[1.3fr_1fr_1fr_1fr_auto]" style={glass(false)}>
            <label className="px-4 py-2"><span className="block text-[11px] uppercase tracking-[0.18em]" style={{ color: T.mute }}>Destination</span><input placeholder="Where would you like to go?" className="w-full bg-transparent outline-none placeholder:text-[#1E2226]/60" /></label>
            <label className="px-4 py-2"><span className="block text-[11px] uppercase tracking-[0.18em]" style={{ color: T.mute }}>Travel style</span><select value={style} onChange={(e) => setStyle(e.target.value)} className="w-full bg-transparent outline-none">{["Walk", "Sail", "Food", "Wildlife"].map((x) => <option key={x}>{x}</option>)}</select></label>
            <label className="px-4 py-2"><span className="block text-[11px] uppercase tracking-[0.18em]" style={{ color: T.mute }}>When</span><select className="w-full bg-transparent outline-none">{["Spring 2027", "Summer 2027", "Autumn 2027", "I'm flexible"].map((x) => <option key={x}>{x}</option>)}</select></label>
            <div className="flex items-center justify-between px-4 py-2"><span><span className="block text-[11px] uppercase tracking-[0.18em]" style={{ color: T.mute }}>Travellers</span>{who} {who === 1 ? "person" : "people"}</span><span className="flex gap-1"><button type="button" onClick={() => setWho(Math.max(1, who - 1))} className="h-7 w-7 rounded-full bg-white/70">−</button><button type="button" onClick={() => setWho(Math.min(12, who + 1))} className="h-7 w-7 rounded-full bg-white/70">+</button></span></div>
            <a href="#trips" className="rounded-full px-7 py-4 text-center text-[13px] uppercase tracking-[0.2em] text-white" style={{ background: T.ink }}>Find trips</a>
          </form>
        </Float>
      </div>
    </>
  );
}
function Trips() {
  const T = useT(); const [region, setRegion] = useState("Europe");
  return (
    <Sec id="trips">
      <Heading kicker="Small groups of 8–12" a="Top rated" b="journeys" />
      <div className="mt-8 flex flex-wrap justify-center gap-x-8 gap-y-2 text-[14px]">{REGIONS.map((r) => <button key={r} type="button" onClick={() => setRegion(r)} className="relative pb-2" style={{ color: region === r ? T.ink : T.mute }}>{r}{region === r && <motion.span layoutId="rg" className="absolute inset-x-0 -bottom-0.5 mx-auto h-[2px] w-6 rounded-full" style={{ background: T.ink }} />}</button>)}</div>
      <div className="mx-auto mt-12 grid max-w-[1300px] gap-5 md:grid-cols-3">
        <AnimatePresence mode="popLayout">{TRIPS[region].map(([t, where, price, p, kind, rate], i) => (
          <motion.a key={region + t} href="#book" layout initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95 }} transition={{ duration: 0.6, ease, delay: i * 0.08 }} className="group relative block aspect-[3/4] overflow-hidden rounded-[26px]">
            <Ph id={p} w={1000} className="!absolute inset-0 transition duration-[1.4s] group-hover:scale-110" />
            <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, transparent 45%, rgba(0,0,0,.6))" }} />
            <span className="absolute left-4 top-4 rounded-full px-3 py-1 text-[12px] text-white" style={glass(true)}>{kind} · ★ {rate}</span>
            <div className="absolute inset-x-3 bottom-3 flex items-end justify-between gap-3 rounded-[18px] p-4 text-white" style={glass(true)}><div><p className="text-[26px] leading-none" style={serif}>{t}</p><p className="mt-1 text-[13px] opacity-85">{where}</p></div><p className="text-[16px]">{price}</p></div>
          </motion.a>))}</AnimatePresence>
      </div>
    </Sec>
  );
}

export default function Travel({ site }) {
  return (
    <Pro theme={T} site={site} brand="WANDERLY" nav={[["Trips", "#trips"], ["How we travel", "#process"], ["Guides", "#team"], ["Plan", "#book"]]} cta="Call me back">
      <DepthSearch />
      <div className="pt-16"><Marquee items={["Dolomites", "Kumano Kodo", "Lofoten", "Okavango", "Torres del Paine", "Galápagos", "Routeburn"]} /></div>
      <Trips />
      <Bento h={{ a: "Travel that", b: "leaves less behind" }} items={[
        { t: "Local guides, paid properly", d: "Every guide lives where they lead. We publish what they earn.", img: "1583244685026-d8519b5e3d21" },
        { t: "average group size", v: { to: 10 } },
        { t: "of trip cost stays local", v: { to: 74, s: "%" } },
        { t: "Carbon, counted", d: "Every itinerary shows its footprint. We fund verified removal, not offsets.", img: "1571502297375-0fe3ea2d1d48" },
        { t: "travellers rate us", v: "4.9 ★" },
      ]} />
      <Steps id="process" h={{ a: "How we", b: "travel" }} items={[["Small", "8–12 people", "Big enough to share a table, small enough to stay in family-run places."], ["Slow", "Two nights minimum", "Never a different hotel every night. You unpack."], ["Local", "Guides who live there", "Not tour managers flown in. People with a home address on the route."], ["Honest", "One price", "Hotels, guides, most meals and transfers. Flights on top."]]} />
      <Team h={{ a: "Guides who", b: "live there", cta: "Travel with" }} items={[
        { n: "Giulia Rossi", r: "Dolomites", y: "Rifugio-born", k: "Grew up in a mountain hut above Cortina. Knows which ones make the best strudel.", id: "1701096374092-bb70915fdc5c", x: ["Next trip", "Jun 14, 2027"] },
        { n: "Kenji Mori", r: "Kumano Kodo", y: "14 years guiding", k: "Walks the pilgrim trail 30 times a year. Fluent in onsen etiquette.", id: "1600878459138-e1123b37cb30", x: ["Next trip", "Apr 2, 2027"] },
        { n: "Thandi Moyo", r: "Okavango", y: "Bayei guide", k: "Poles a mokoro like her grandfather did. Spots leopards before the trackers.", id: "1609371497456-3a55a205d5eb", x: ["Next trip", "Aug 9, 2027"] },
        { n: "Ingrid Berg", r: "Lofoten", y: "Skipper", k: "Sails the 1914 schooner we use. Will teach you to tie a bowline.", id: "1659481993364-4512775ed911", x: ["Next trip", "Jul 20, 2027"] },
      ]} />
      <Story h={{ a: "We walk every", b: "trip first", sub: "Before a journey goes on sale, two of us walk or sail it with the local guide. If it isn't extraordinary, it doesn't run." }} img="1590501006616-38ffdd0713ac" img2="1634139104613-56ee22e1c0a8" stats={[[{ to: 41 }, "journeys"], [{ to: 23 }, "countries"], ["2012", "first trip"]]} />
      <Reviews h={{ a: "Postcards", b: "from travellers" }} items={[
        ["Giulia's hut-to-hut was the best week of my life. I've booked again.", "Clare W.", "Dolomites, 2026"],
        ["Ten people, one long table in a ryokan. Kenji made it feel like family.", "Raj & Amira", "Kumano Kodo"],
        ["A leopard in a sausage tree at dawn. Thandi saw it first.", "Tom H.", "Okavango"],
        ["Two nights everywhere. I actually unpacked.", "Mei L.", "Slovenia"],
      ]} />
      <Faq h={{ a: "Before you", b: "book" }} items={[
        ["How fit do I need to be?", "Every trip is graded 1–5. Grade 3 means 5–6 hours of walking a day with a light pack."],
        ["Can I travel solo?", "About 40% of our travellers do. No single supplement on 12 of our journeys."],
        ["What's included?", "Hotels, local guides, most meals, all transfers and entry fees. Flights and drinks aren't."],
        ["What if I need to cancel?", "Full refund up to 90 days before, 50% up to 30 days. We recommend travel insurance."],
      ]} />
      <Contact title={["Talk to a", "trip planner"]} places={[["Studio", "18 Hoxton Square\nLondon N1 6NT"], ["Call", "+44 20 3966 1180\nMon–Sat 9–6"]]} fields={[["Name"], ["Email", "email"]]} select={["Europe", "Asia", "Africa", "South America", "Oceania", "Not sure yet"]} button="Call me back" done="A trip planner will call you within one working day." legal="Wanderly Travel Ltd · ATOL 11842 · ABTA P7312" socials={["IG", "YT", "G"]} />
    </Pro>
  );
}
