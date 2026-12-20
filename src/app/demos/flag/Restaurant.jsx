"use client";
import { useEffect, useMemo, useState } from "react";
import "@fontsource/cormorant-garamond/300.css";
import "@fontsource/cormorant-garamond/300-italic.css";
import "@fontsource/cormorant-garamond/500.css";
import "@fontsource/jost/400.css";
import "@fontsource/jost/500.css";
import { img } from "../../work/data/photos";
import { In, Unmask, BackPill, ease } from "./kit";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";

const C = { night: "#0E0D0B", coal: "#171512", cream: "#EDE4D3", mute: "rgba(237,228,211,.55)", line: "rgba(237,228,211,.14)", ember: "#C8743A" };
const serif = { fontFamily: '"Cormorant Garamond", Georgia, serif' };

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

export default function Restaurant({ site }) {
  const { scrollY } = useScroll();
  const heroY = useTransform(scrollY, [0, 800], [0, 160]);
  const [active, setActive] = useState(0);
  return (
    <div className="min-h-screen" style={{ background: C.night, color: C.cream, fontFamily: '"Jost", system-ui, sans-serif' }}>
      <header className="fixed inset-x-0 top-0 z-40 mix-blend-difference">
        <div className="mx-auto flex h-20 max-w-[1400px] items-center justify-between px-5 text-[13px] uppercase tracking-[0.2em] sm:px-10" style={{ color: "#fff" }}>
          <nav className="hidden gap-8 md:flex"><a href="#menu">Menu</a><a href="#room">The room</a><a href="#visit">Visit</a></nav>
          <a href="#top" className="text-[26px] normal-case tracking-[0.02em]" style={serif}>Maison Noir</a>
          <a href="#reserve">Reserve</a>
        </div>
      </header>

      {/* hero */}
      <section id="top" className="relative h-[100svh] min-h-[640px] overflow-hidden">
        <motion.img style={{ y: heroY }} src={img("1414235077428-338989a2e8c0", 2200)} alt="The dining room at Maison Noir" className="absolute inset-0 h-[115%] w-full object-cover opacity-70" />
        <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, rgba(14,13,11,.5), rgba(14,13,11,.1) 40%, rgba(14,13,11,.95))" }} />
        <div className="absolute inset-x-0 bottom-0 mx-auto max-w-[1400px] px-5 pb-14 sm:px-10">
          <In><p className="text-[13px] uppercase tracking-[0.25em]" style={{ color: C.mute }}>817 W. Fulton Market · Chicago</p></In>
          <In d={0.1}><h1 className="mt-5 max-w-[1100px] text-[15vw] font-light leading-[0.86] tracking-[-0.02em] sm:text-[120px] lg:text-[150px]" style={serif}>Nine courses, <em className="italic">one long table</em> of Midwest winter.</h1></In>
          <In d={0.2} className="mt-10 flex flex-wrap items-end justify-between gap-6">
            <p className="max-w-md text-[16px] leading-relaxed" style={{ color: C.mute }}>Tuesday to Saturday. Two seatings, 5:30 and 8:45. $185 a guest, wine pairing $125, a non-alcoholic pairing $70.</p>
            <a href="#reserve" className="border-b pb-1 text-[14px] uppercase tracking-[0.2em]" style={{ borderColor: C.ember, color: C.cream }}>Find a table</a>
          </In>
        </div>
      </section>

      {/* menu — signature */}
      <section id="menu" className="mx-auto max-w-[1400px] px-5 py-28 sm:px-10">
        <div className="grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <In><p className="text-[13px] uppercase tracking-[0.25em]" style={{ color: C.ember }}>Winter menu · from 2 December</p></In>
              <In d={0.06}><h2 className="mt-5 text-[64px] font-light leading-[0.9] sm:text-[88px]" style={serif}>Tonight</h2></In>
              <div className="relative mt-10 hidden aspect-[4/5] overflow-hidden lg:block">
                <AnimatePresence mode="popLayout">
                  <motion.img key={active % 4} src={img(["1551632436-cbf8dd35adfa", "1770319675767-9e97855ef639", "1579027989536-b7b1f875659b", "1414235077428-338989a2e8c0"][active % 4], 1000)} alt="" className="absolute inset-0 h-full w-full object-cover" initial={{ opacity: 0, scale: 1.06 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.8, ease }} />
                </AnimatePresence>
                <span className="absolute bottom-4 left-4 text-[90px] font-light leading-none" style={{ ...serif, color: C.cream }}>{MENU[active][0]}</span>
              </div>
            </div>
          </div>
          <ol className="lg:col-span-7">
            {MENU.map(([n, d, src], i) => (
              <li key={n} onMouseEnter={() => setActive(i)} className="group grid cursor-default grid-cols-[56px_1fr] gap-4 border-t py-7 transition-colors" style={{ borderColor: C.line }}>
                <span className="pt-2 text-[14px]" style={{ ...serif, color: active === i ? C.ember : C.mute }}>{n}</span>
                <span>
                  <span className="block text-[28px] font-light leading-tight transition-colors sm:text-[34px]" style={{ ...serif, color: active === i ? C.cream : "rgba(237,228,211,.8)" }}>{d}</span>
                  <span className="mt-2 block text-[13px] uppercase tracking-[0.18em]" style={{ color: C.mute }}>{src}</span>
                </span>
              </li>
            ))}
            <li className="border-t pt-6 text-[14px] leading-relaxed" style={{ borderColor: C.line, color: C.mute }}>We cook for most allergies and for vegetarians with a week&rsquo;s notice. The menu changes a little every week and completely four times a year.</li>
          </ol>
        </div>
      </section>

      {/* chef note */}
      <section className="py-28" style={{ background: C.cream, color: C.night }}>
        <div className="mx-auto grid max-w-[1400px] items-center gap-14 px-5 sm:px-10 lg:grid-cols-12">
          <Unmask src={img("1551632436-cbf8dd35adfa", 1200)} alt="Chef plating a course" className="aspect-[3/4] lg:col-span-5" from="left" />
          <div className="lg:col-span-6 lg:col-start-7">
            <In><p className="text-[38px] font-light leading-[1.15] sm:text-[48px]" style={serif}>&ldquo;In January there is almost nothing in an Illinois field. So we spend the summer pickling, drying and burying things in sand, and cook from the cellar until March.&rdquo;</p></In>
            <In d={0.1}><p className="mt-8 text-[14px] uppercase tracking-[0.2em]">Thomas Achterberg — chef & owner</p></In>
          </div>
        </div>
      </section>

      {/* room */}
      <section id="room" className="mx-auto max-w-[1400px] px-5 py-28 sm:px-10">
        <div className="grid gap-6 md:grid-cols-12">
          <Unmask src={img("1579027989536-b7b1f875659b", 1400)} alt="The counter seats facing the kitchen" className="aspect-[16/10] md:col-span-8" />
          <div className="flex flex-col justify-end md:col-span-4">
            <In><h3 className="text-[44px] font-light leading-none" style={serif}>The room</h3></In>
            <In d={0.06}><p className="mt-5 text-[16px] leading-relaxed" style={{ color: C.mute }}>Twenty-four seats. Ten at the counter facing the hearth, fourteen at walnut tables in the old meat locker. Private dining for up to 12 in the cellar.</p></In>
          </div>
          <div className="md:col-span-4 md:col-start-2"><Unmask src={img("1770319675767-9e97855ef639", 900)} alt="A course of trout" className="aspect-square" from="top" d={0.1} /></div>
          <div className="md:col-span-5 md:col-start-7 md:mt-24"><Unmask src={img("1414235077428-338989a2e8c0", 1000)} alt="Candles on the walnut tables" className="aspect-[4/3]" d={0.2} /></div>
        </div>
      </section>

      <Reserve />

      {/* visit */}
      <section id="visit" className="border-t" style={{ borderColor: C.line }}>
        <div className="mx-auto grid max-w-[1400px] gap-12 px-5 py-20 sm:px-10 md:grid-cols-3">
          {[["Find us", "817 W. Fulton Market\nChicago, IL 60607\nGreen & Pink lines, Morgan stop"], ["Hours", "Tuesday – Saturday\nSeatings 5:30 pm & 8:45 pm\nBar from 5 pm, no booking needed"], ["Contact", "reservations@maisonnoir.co\n(312) 683-2201\nPress & events: hello@maisonnoir.co"]].map(([t, d]) => (
            <div key={t}><p className="text-[13px] uppercase tracking-[0.25em]" style={{ color: C.ember }}>{t}</p><p className="mt-4 whitespace-pre-line text-[17px] leading-relaxed">{d}</p></div>
          ))}
        </div>
        <div className="mx-auto max-w-[1400px] px-5 pb-10 sm:px-10">
          <p className="text-[20vw] font-light italic leading-[0.8] sm:text-[220px]" style={serif}>Maison Noir</p>
          <p className="mt-8 flex flex-wrap justify-between gap-3 text-[12px] uppercase tracking-[0.2em]" style={{ color: C.mute }}><span>© 2026 · Gift cards · Careers</span><span>Concept project · Muhammad Bilal</span></p>
        </div>
      </section>
      <BackPill slug={site.slug} dark />
    </div>
  );
}

function Reserve() {
  const [days, setDays] = useState([]);
  const [day, setDay] = useState(0);
  const [seat, setSeat] = useState(null);
  const [size, setSize] = useState(2);
  useEffect(() => {
    const out = []; const d = new Date();
    while (out.length < 12) { d.setDate(d.getDate() + 1); const w = d.getDay(); if (w >= 2 && w <= 6) out.push(new Date(d)); }
    setDays(out);
  }, []);
  // Deterministic availability per day so it looks lived-in
  const avail = useMemo(() => days.map((d) => { const k = d.getDate(); return { early: (k * 7) % 9, late: (k * 5) % 7 }; }), [days]);
  const a = avail[day];
  return (
    <section id="reserve" className="py-28" style={{ background: C.coal }}>
      <div className="mx-auto max-w-[1400px] px-5 sm:px-10">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <In><h2 className="text-[64px] font-light leading-[0.9] sm:text-[88px]" style={serif}>Reserve</h2></In>
          <div className="flex flex-wrap items-center gap-2 text-[14px] sm:gap-4"><span style={{ color: C.mute }}>Guests</span>{[1, 2, 3, 4, 5, 6].map((n) => <button key={n} type="button" onClick={() => setSize(n)} className="h-9 w-9 rounded-full sm:h-10 sm:w-10 border transition" style={size === n ? { background: C.cream, color: C.night, borderColor: C.cream } : { borderColor: C.line }}>{n}</button>)}</div>
        </div>
        <div className="mt-12 flex gap-2 overflow-x-auto pb-2">
          {days.map((d, i) => (
            <button key={i} type="button" onClick={() => { setDay(i); setSeat(null); }} className="min-w-[88px] border px-4 py-4 text-left transition" style={day === i ? { borderColor: C.ember, background: "rgba(200,116,58,.08)" } : { borderColor: C.line }}>
              <span className="block text-[12px] uppercase tracking-[0.2em]" style={{ color: C.mute }}>{d.toLocaleDateString("en-US", { weekday: "short" })}</span>
              <span className="mt-1 block text-[30px] font-light leading-none" style={serif}>{d.getDate()}</span>
              <span className="mt-1 block text-[12px]" style={{ color: C.mute }}>{d.toLocaleDateString("en-US", { month: "short" })}</span>
            </button>
          ))}
        </div>
        {a && (
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {[["early", "5:30 pm", a.early], ["late", "8:45 pm", a.late]].map(([k, t, left]) => {
              const full = left < size;
              return (
                <button key={k} type="button" disabled={full} onClick={() => setSeat(k)} className="flex items-center justify-between border p-6 text-left transition disabled:opacity-40" style={seat === k ? { borderColor: C.cream } : { borderColor: C.line }}>
                  <span><span className="block text-[36px] font-light" style={serif}>{t}</span><span className="text-[13px]" style={{ color: C.mute }}>{full ? "Fully booked for your party" : `${left} seats left`}</span></span>
                  <span className="flex gap-1">{Array.from({ length: 8 }).map((_, j) => <span key={j} className="h-6 w-1.5 rounded-full" style={{ background: j < left ? C.ember : C.line }} />)}</span>
                </button>
              );
            })}
          </div>
        )}
        <AnimatePresence>
          {seat && (
            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t pt-8" style={{ borderColor: C.line }}>
              <p className="text-[22px] font-light" style={serif}>{size} {size === 1 ? "guest" : "guests"}, {days[day].toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" })} at {seat === "early" ? "5:30" : "8:45"}. A $50 deposit per guest holds the table.</p>
              <button type="button" className="px-8 py-4 text-[13px] uppercase tracking-[0.2em]" style={{ background: C.ember, color: C.night }}>Continue</button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
