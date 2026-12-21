"use client";
import { useEffect, useMemo, useState } from "react";
import "@fontsource/cormorant-garamond/300.css";
import "@fontsource/cormorant-garamond/300-italic.css";
import "@fontsource/cormorant-garamond/500.css";
import "@fontsource/jost/400.css";
import "@fontsource/jost/500.css";
import { motion, AnimatePresence } from "framer-motion";
import { Pro, Hero, Marquee, Sec, Heading, Story, Cards, Plans, Team, Reviews, Faq, Contact, Ph, Reveal, useT, heading } from "./pro";
import { ease } from "./kit";

const T = {
  page: "#0A0908", paper: "#0E0D0B", ink: "#EDE4D3", mute: "rgba(237,228,211,.55)", soft: "#1A1815", line: "rgba(237,228,211,.14)",
  a: "#C8743A", a2: "#E3A56E", dark: "#171512", on: "#FFF8EE", hl: "#C8743A", em: true,
  hf: '"Cormorant Garamond", Georgia, serif', hw: 300, up: false, ls: "-0.02em", lh: 0.92, bf: '"Jost", system-ui, sans-serif',
  r: 6, pill: false, star: "—", darkPill: true, lastAccent: true, logoF: '"Cormorant Garamond", Georgia, serif',
  panel: "radial-gradient(ellipse at 85% 110%, rgba(200,116,58,.45), transparent 55%), #171512",
};
const MENU = [
  ["I", "Oyster, frozen cucumber, dill oil", "Kumamoto, Washington"],
  ["II", "Celeriac cooked in its own skin, black truffle", "Nichols Farm, Marengo IL"],
  ["III", "Bread, cultured butter, smoked honey", "Baked here at 4 pm"],
  ["IV", "Lake trout, brown butter, sorrel", "Bodin Fisheries, Lake Superior"],
  ["V", "Agnolotti of aged squash, sage, pecorino", "Squash stored since October"],
  ["VI", "Duck, beetroot, juniper, its own jus", "Slagel Family Farm, Fairbury IL"],
  ["VII", "Prairie Breeze cheddar, quince", "Milton Creamery, Iowa"],
  ["VIII", "Burnt honey, sheep's yoghurt, pine", "Pastry: Ana Lucía Ortega"],
  ["IX", "Chocolate, coffee, a small glass of something", "To finish"],
];
const SHOTS = ["1551632436-cbf8dd35adfa", "1770319675767-9e97855ef639", "1579027989536-b7b1f875659b", "1414235077428-338989a2e8c0"];

function Menu() {
  const T = useT(); const [active, setActive] = useState(0);
  return (
    <Sec id="menu">
      <div className="mx-auto grid max-w-[1400px] gap-16 lg:grid-cols-12">
        <div className="lg:col-span-5"><div className="lg:sticky lg:top-24">
          <Heading center={false} kicker="Winter menu · from 2 December" a="Tonight," b="nine courses" sub="$185 a guest. Wine pairing $125, non-alcoholic pairing $70. Hover a course to see it." />
          <div className="relative mt-10 hidden aspect-[4/5] overflow-hidden lg:block" style={{ borderRadius: T.r }}>
            <AnimatePresence mode="popLayout"><motion.div key={active % 4} initial={{ opacity: 0, scale: 1.06 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.8, ease }} className="absolute inset-0"><Ph id={SHOTS[active % 4]} w={1000} className="h-full w-full" /></motion.div></AnimatePresence>
            <span className="absolute bottom-4 left-5 text-[96px] leading-none" style={heading(T, { color: T.ink })}>{MENU[active][0]}</span>
          </div>
        </div></div>
        <ol className="lg:col-span-7">
          {MENU.map(([n, d, src], i) => (
            <li key={n} onMouseEnter={() => setActive(i)} onClick={() => setActive(i)} className="grid cursor-default grid-cols-[56px_1fr] gap-4 border-t py-7" style={{ borderColor: T.line }}>
              <span className="pt-2 text-[15px]" style={{ fontFamily: T.hf, color: active === i ? T.a : T.mute }}>{n}</span>
              <span><span className="block text-[28px] font-light leading-tight transition-colors sm:text-[36px]" style={{ fontFamily: T.hf, color: active === i ? T.ink : "rgba(237,228,211,.75)" }}>{d}</span><span className="mt-2 block text-[12px] uppercase tracking-[0.18em]" style={{ color: T.mute }}>{src}</span></span>
            </li>
          ))}
          <li className="border-t pt-6 text-[14px] leading-relaxed" style={{ borderColor: T.line, color: T.mute }}>We cook for most allergies and for vegetarians with a week&rsquo;s notice. The menu changes a little every week and completely four times a year.</li>
        </ol>
      </div>
    </Sec>
  );
}

function Reserve() {
  const T = useT();
  const [days, setDays] = useState([]); const [day, setDay] = useState(0); const [seat, setSeat] = useState(null); const [size, setSize] = useState(2);
  useEffect(() => { const out = []; const d = new Date(); while (out.length < 12) { d.setDate(d.getDate() + 1); const w = d.getDay(); if (w >= 2 && w <= 6) out.push(new Date(d)); } setDays(out); }, []);
  const avail = useMemo(() => days.map((d) => { const k = d.getDate(); return { early: (k * 7) % 9, late: (k * 5) % 7 }; }), [days]);
  const a = avail[day];
  return (
    <section id="reserve" className="px-2 py-2 sm:px-3">
      <div className="px-5 py-20 sm:px-12" style={{ background: T.panel, borderRadius: T.r + 6 }}>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <Heading center={false} a="Reserve" b="a seat" sub="Two seatings, Tuesday to Saturday. Live seats left for your party." />
          <div className="flex flex-wrap items-center gap-2 text-[14px]"><span style={{ color: T.mute }}>Guests</span>{[1, 2, 3, 4, 5, 6].map((n) => <button key={n} type="button" onClick={() => setSize(n)} className="h-10 w-10 rounded-full border transition" style={size === n ? { background: T.ink, color: T.paper, borderColor: T.ink } : { borderColor: T.line }}>{n}</button>)}</div>
        </div>
        <div className="mt-12 flex gap-2 overflow-x-auto pb-2">
          {days.map((d, i) => (
            <button key={i} type="button" onClick={() => { setDay(i); setSeat(null); }} className="min-w-[88px] border px-4 py-4 text-left transition" style={day === i ? { borderColor: T.a, background: "rgba(200,116,58,.1)" } : { borderColor: T.line }}>
              <span className="block text-[12px] uppercase tracking-[0.2em]" style={{ color: T.mute }}>{d.toLocaleDateString("en-US", { weekday: "short" })}</span>
              <span className="mt-1 block text-[32px] font-light leading-none" style={{ fontFamily: T.hf }}>{d.getDate()}</span>
              <span className="mt-1 block text-[12px]" style={{ color: T.mute }}>{d.toLocaleDateString("en-US", { month: "short" })}</span>
            </button>
          ))}
        </div>
        {a && <div className="mt-6 grid gap-4 md:grid-cols-2">{[["early", "5:30 pm", a.early], ["late", "8:45 pm", a.late]].map(([k, t, left]) => { const full = left < size; return (
          <button key={k} type="button" disabled={full} onClick={() => setSeat(k)} className="flex items-center justify-between border p-6 text-left transition disabled:opacity-40" style={{ borderColor: seat === k ? T.ink : T.line }}>
            <span><span className="block text-[40px] font-light" style={{ fontFamily: T.hf }}>{t}</span><span className="text-[13px]" style={{ color: T.mute }}>{full ? "Fully booked for your party" : `${left} seats left`}</span></span>
            <span className="flex gap-1">{Array.from({ length: 8 }).map((_, j) => <span key={j} className="h-7 w-1.5 rounded-full" style={{ background: j < left ? T.a : T.line }} />)}</span>
          </button>); })}</div>}
        <AnimatePresence>{seat && (
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t pt-8" style={{ borderColor: T.line }}>
            <p className="text-[24px] font-light" style={{ fontFamily: T.hf }}>{size} {size === 1 ? "guest" : "guests"}, {days[day].toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" })} at {seat === "early" ? "5:30" : "8:45"}. A $50 deposit per guest holds the table.</p>
            <a href="#book" className="px-8 py-4 text-[13px] uppercase tracking-[0.2em]" style={{ background: T.a, color: "#0E0D0B" }}>Continue</a>
          </motion.div>
        )}</AnimatePresence>
      </div>
    </section>
  );
}

export default function Restaurant({ site }) {
  return (
    <Pro theme={T} site={site} brand="Maison Noir" nav={[["Menu", "#menu"], ["The room", "#room"], ["Reserve", "#reserve"], ["Visit", "#book"]]} cta="Reserve">
      <Hero v="editorial" title={["Maison Noir"]} img="1414235077428-338989a2e8c0" sub="Nine courses, one long table of Midwest winter. 817 W. Fulton Market, Chicago." stats={[["24", "seats"], ["2", "seatings a night"], ["IX", "courses"]]} />
      <Marquee items={["Nichols Farm", "Lake Superior trout", "Slagel Family Farm", "Milton Creamery", "Smoked honey", "Cellar squash", "Juniper", "Cultured butter"]} />
      <Menu />
      <Story h={{ a: "Cooked from", b: "the cellar", sub: "\u201CIn January there is almost nothing in an Illinois field. So we spend the summer pickling, drying and burying things in sand, and cook from the cellar until March.\u201D \u2014 Thomas Achterberg, chef & owner" }} img="1731156679850-e73fbc21564c" img2="1551632436-cbf8dd35adfa" stats={[["212", "jars put up this summer"], ["14", "farms we buy from"], ["9 yrs", "on Fulton Market"]]} />
      <Cards id="room" h={{ a: "Twenty-four", b: "seats, three rooms", sub: "Ten at the counter facing the hearth, fourteen at walnut tables in the old meat locker, and twelve in the cellar for private dinners." }} items={[
        { t: "The counter", s: "10 seats facing the hearth · best for two", id: "1579027989536-b7b1f875659b", tag: "Hearth" },
        { t: "The locker", s: "14 seats at walnut tables, candle-lit", id: "1414235077428-338989a2e8c0", tag: "Main room" },
        { t: "The cellar", s: "Private dinners for 8–12 · from $2,400", id: "1770319675767-9e97855ef639", tag: "Private" },
      ]} />
      <Reserve />
      <Plans h={{ a: "Ways to", b: "spend the evening" }} items={[
        { n: "The menu", p: "$185", per: "a guest", d: "Nine courses, about three hours.", f: ["Bread from the 4 pm bake", "Kitchen tour on request", "Tax included, service at your discretion"], cta: "Reserve" },
        { n: "With wine", p: "$310", per: "a guest", d: "Menu plus the full pairing.", f: ["Seven glasses, mostly Midwest and Loire", "Sommelier Jade Okafor at your table", "Half pairing available, $70"], hot: true, cta: "Reserve with wine" },
        { n: "Zero-proof", p: "$255", per: "a guest", d: "Menu plus our non-alcoholic pairing.", f: ["Ferments, shrubs and teas made here", "Not just juice", "Recipes to take home"], cta: "Reserve zero-proof" },
      ]} />
      <Team h={{ a: "The people", b: "behind the pass", cta: "Meet" }} items={[
        { n: "Thomas Achterberg", r: "Chef & owner", y: "since 2017", k: "Grew up on a dairy farm in Wisconsin. Cooked in Copenhagen and Montréal before coming home to the Midwest.", id: "1769955817432-641929f613f0" },
        { n: "Ana Lucía Ortega", r: "Pastry", y: "since 2019", k: "Course VIII is hers, and the bread. Burnt honey is the thing people write to us about.", id: "1651981038189-e71e557f5869" },
        { n: "Jade Okafor", r: "Sommelier", y: "since 2021", k: "Builds pairings around small Midwest growers and the Loire. Ask her about Michigan Cabernet Franc.", id: "1769955821416-9273532bb148" },
        { n: "Sam Reyes", r: "Chef de cuisine", y: "since 2018", k: "Runs the cellar: the pickles, the sand-buried roots, the 212 jars.", id: "1761095596591-a56b0296c190" },
      ]} />
      <Reviews h={{ a: "What people", b: "wrote after" }} items={[
        ["The most Midwestern meal I've had, in the best possible sense.", "Chicago Tribune", "2025"],
        ["Course II, the celeriac, will be the dish you tell people about.", "Eater Chicago", "Heatmap"],
        ["Quiet, candle-lit, unhurried. Three hours went in forty minutes.", "Laura M.", "Google review"],
        ["The non-alcoholic pairing was better than most wine pairings I've had.", "Dev P.", "Resy"],
        ["They remembered my partner's allergy from a booking a year before.", "Kim A.", "Google review"],
      ]} />
      <Faq h={{ a: "Before", b: "you come" }} items={[
        ["Is there a dress code?", "No. Most people dress for a nice evening out, but come as you are."],
        ["What's the deposit policy?", "$50 a guest holds the table. It comes off your bill. Cancel 48 hours ahead for a full refund."],
        ["Can you cook for dietary needs?", "Vegetarian, pescatarian and most allergies with a week's notice. We can't do a fully vegan menu."],
        ["Can I just come for a drink?", "Yes. The bar opens at 5 pm, no booking needed, with a short snack menu."],
      ]} />
      <Contact title={["Find us on", "Fulton Market"]} places={[["Find us", "817 W. Fulton Market\nChicago, IL 60607\nGreen & Pink lines, Morgan"], ["Hours", "Tuesday – Saturday\nSeatings 5:30 & 8:45\nBar from 5 pm"]]} fields={[["Name"], ["Email", "email"]]} select={["Private dining enquiry", "Gift card", "Press", "Something else"]} button="Send enquiry" done="Jade or Thomas will reply within a day." legal="© 2026 Maison Noir · (312) 683-2201" socials={["IG", "RE", "G"]} />
    </Pro>
  );
}
