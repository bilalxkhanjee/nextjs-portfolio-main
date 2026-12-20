"use client";
import { useState } from "react";
import "@fontsource/eb-garamond/400.css";
import "@fontsource/eb-garamond/400-italic.css";
import "@fontsource/public-sans/400.css";
import "@fontsource/public-sans/500.css";
import { img } from "../../work/data/photos";
import { In, Unmask, BackPill, ease } from "./kit";
import { motion, AnimatePresence } from "framer-motion";

const C = { paper: "#EEF0E6", card: "#F7F8F2", loam: "#2C2A22", mute: "#6F7264", moss: "#46603D", clay: "#B0673E", line: "rgba(44,42,34,.15)" };
const serif = { fontFamily: '"EB Garamond", Georgia, serif' };

const SEASONS = {
  Spring: { bed: ["#C9D98B", "#E7A9C1", "#F4E08A"], tree: "#9DBB6A", grass: "#A9C46C", note: "Redbuds and serviceberry first, then the native azaleas. Mulch goes down before the weeds wake up.", tasks: ["Cut back grasses and perennials", "Fresh hardwood mulch, 2 in", "First mow, high"] },
  Summer: { bed: ["#7FA35A", "#D96B8F", "#F2B53A"], tree: "#56813F", grass: "#6E9A47", note: "Coneflower, bee balm and black-eyed Susan carry the beds through the heat. Drip irrigation does the rest.", tasks: ["Deep water weekly, not daily", "Deadhead for a second flush", "Mow at 3.5 in"] },
  Autumn: { bed: ["#B98A4A", "#C2543B", "#E3A33A"], tree: "#C46A2D", grass: "#9FA65A", note: "Switchgrass turns copper, the oakleaf hydrangea goes wine-red. Best time of year to plant in the Piedmont.", tasks: ["Plant trees and shrubs", "Aerate and overseed fescue", "Leave seed heads for the birds"] },
  Winter: { bed: ["#8E8A6A", "#A88E79", "#B7B08E"], tree: "#7A7C66", grass: "#A7A98C", note: "Structure season: evergreen hollies, the bark of the river birch, grasses standing in the frost.", tasks: ["Prune summer-flowering shrubs", "Plan next year's changes", "Rest. So do we, mostly"] },
};

const PROJECTS = [
  { n: "Five Points rain garden", y: "2026", d: "Turned a soggy front yard into a rain garden that takes the runoff from the whole roof.", plants: ["Iris virginica", "Chelone glabra", "Panicum virgatum", "Itea virginica"], img: "1558904541-efa843a96f01" },
  { n: "Cameron Park terraces", y: "2025", d: "Three dry-stone terraces on a steep 1920s lot, using granite from the site itself.", plants: ["Amsonia hubrichtii", "Echinacea purpurea", "Schizachyrium scoparium"], img: "1734079692079-aae7e24a7035" },
  { n: "Hayes Barton courtyard", y: "2025", d: "A shady brick courtyard with ferns, a small fountain and lighting that doesn't light up the neighbours.", plants: ["Polystichum acrostichoides", "Hydrangea quercifolia", "Carex pensylvanica"], img: "1641570599342-36953beede98" },
];

export default function Landscape({ site }) {
  const [season, setSeason] = useState("Autumn");
  const s = SEASONS[season];
  return (
    <div className="min-h-screen" style={{ background: C.paper, color: C.loam, fontFamily: '"Public Sans", system-ui, sans-serif' }}>
      <header className="mx-auto flex max-w-[1300px] items-center justify-between px-5 py-6 sm:px-10">
        <a href="#top" className="text-[26px] italic" style={serif}>Greenline</a>
        <nav className="hidden gap-8 text-[14px] md:flex"><a href="#seasons">Seasons</a><a href="#work">Gardens</a><a href="#how">How we work</a><a href="#care">Care plans</a></nav>
        <a href="#contact" className="border-b pb-0.5 text-[14px]" style={{ borderColor: C.loam }}>Book a garden visit</a>
      </header>

      <section id="top" className="mx-auto max-w-[1300px] px-5 pb-20 pt-10 sm:px-10">
        <div className="grid items-end gap-10 lg:grid-cols-12">
          <In className="lg:col-span-8"><h1 className="text-[14vw] leading-[0.92] tracking-[-0.02em] sm:text-[104px] lg:text-[124px]" style={serif}>Gardens that look <em style={{ color: C.moss }}>better in year five</em> than on day one.</h1></In>
          <In d={0.1} className="lg:col-span-4"><p className="text-[17px] leading-relaxed" style={{ color: C.mute }}>Garden design and building in Raleigh and Durham since 2012. Mostly native plants, always clay-soil realistic, and no lawn where a lawn doesn&rsquo;t want to be.</p></In>
        </div>
        <Unmask src={img("1558904541-efa843a96f01", 2200)} alt="Five Points rain garden in September" className="mt-14 aspect-[21/9]" />
        <p className="mt-3 text-[13px]" style={{ color: C.mute }}>Five Points rain garden, eighteen months after planting.</p>
      </section>

      {/* seasons — signature */}
      <section id="seasons" className="py-24" style={{ background: C.card }}>
        <div className="mx-auto grid max-w-[1300px] gap-12 px-5 sm:px-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <In><h2 className="text-[52px] leading-none sm:text-[68px]" style={serif}>One garden, four seasons</h2></In>
            <p className="mt-5 text-[16px]" style={{ color: C.mute }}>We design for the whole year, not the photo. Here&rsquo;s the plan for a typical Raleigh front yard.</p>
            <div className="mt-8 grid grid-cols-4 border" style={{ borderColor: C.loam }}>
              {Object.keys(SEASONS).map((k) => <button key={k} type="button" onClick={() => setSeason(k)} className="border-r py-3 text-[14px] last:border-r-0" style={{ borderColor: C.loam, ...(season === k ? { background: C.loam, color: C.card } : {}) }}>{k}</button>)}
            </div>
            <AnimatePresence mode="wait">
              <motion.div key={season} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.4, ease }}>
                <p className="mt-8 text-[24px] leading-snug" style={serif}>{s.note}</p>
                <p className="mt-8 text-[12px] uppercase tracking-[0.18em]" style={{ color: C.mute }}>Jobs this season</p>
                <ul className="mt-3">{s.tasks.map((t2) => <li key={t2} className="border-t py-3 text-[15px]" style={{ borderColor: C.line }}>{t2}</li>)}</ul>
              </motion.div>
            </AnimatePresence>
          </div>
          <div className="lg:col-span-7">
            <svg viewBox="0 0 600 460" className="w-full" role="img" aria-label={`Garden plan in ${season.toLowerCase()}`}>
              <rect width="600" height="460" fill="#F2F1E8" />
              <motion.rect x="40" y="40" width="520" height="300" animate={{ fill: s.grass }} transition={{ duration: 0.8 }} rx="2" />
              <rect x="210" y="360" width="180" height="70" fill="#D7D2C2" /><text x="300" y="402" textAnchor="middle" fontSize="13" fill={C.mute}>HOUSE</text>
              <path d="M300 360 L300 330 C 300 260, 360 240, 380 180 L 400 40" fill="none" stroke="#D8CFB8" strokeWidth="26" />
              {[[110, 120, 0], [150, 250, 1], [480, 270, 2], [470, 120, 0], [90, 300, 2]].map(([x, y, k], i) => (
                <motion.ellipse key={i} cx={x} cy={y} rx="62" ry="38" animate={{ fill: s.bed[k] }} transition={{ duration: 0.8, delay: i * 0.05 }} />
              ))}
              {[[200, 90], [520, 200], [70, 200]].map(([x, y], i) => (
                <g key={i}><motion.circle cx={x} cy={y} r="34" animate={{ fill: s.tree, r: season === "Winter" ? 26 : 34 }} transition={{ duration: 0.8 }} opacity=".9" /><circle cx={x} cy={y} r="4" fill={C.loam} /></g>
              ))}
              {Array.from({ length: 14 }).map((_, i) => <motion.circle key={i} cx={260 + (i % 7) * 12} cy={200 + Math.floor(i / 7) * 14} r="5" animate={{ fill: s.bed[1], opacity: season === "Winter" ? 0.3 : 1 }} />)}
              <text x="48" y="60" fontSize="12" fill={C.loam} fontFamily="Public Sans">N ↑</text>
              <text x="552" y="356" textAnchor="end" fontSize="11" fill={C.mute}>1 : 200</text>
            </svg>
            <div className="mt-4 grid grid-cols-3 gap-4 text-[13px]" style={{ color: C.mute }}>
              {["Native perennial beds", "Canopy trees: red maple, river birch, dogwood", "Path: crushed granite"].map((l, i) => <p key={l} className="flex items-center gap-2"><span className="h-3 w-3 rounded-full" style={{ background: i === 1 ? s.tree : i ? "#D8CFB8" : s.bed[0] }} />{l}</p>)}
            </div>
          </div>
        </div>
      </section>

      {/* projects */}
      <section id="work" className="mx-auto max-w-[1300px] px-5 py-24 sm:px-10">
        <In><h2 className="text-[52px] leading-none sm:text-[68px]" style={serif}>Recent gardens</h2></In>
        <div className="mt-14 space-y-20">
          {PROJECTS.map((p, i) => (
            <div key={p.n} className={`grid items-center gap-10 lg:grid-cols-12 ${i % 2 ? "lg:[&>*:first-child]:order-2" : ""}`}>
              <Unmask src={img(p.img, 1400)} alt={p.n} className="aspect-[4/3] lg:col-span-7" from={i % 2 ? "right" : "left"} />
              <div className="lg:col-span-5">
                <p className="text-[13px]" style={{ color: C.clay }}>{p.y}</p>
                <h3 className="mt-2 text-[40px] leading-none" style={serif}>{p.n}</h3>
                <p className="mt-4 text-[16px] leading-relaxed" style={{ color: C.mute }}>{p.d}</p>
                <p className="mt-6 text-[12px] uppercase tracking-[0.18em]" style={{ color: C.mute }}>Planted</p>
                <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1">{p.plants.map((x) => <li key={x} className="text-[18px] italic" style={serif}>{x}</li>)}</ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* how */}
      <section id="how" className="border-t" style={{ borderColor: C.line }}>
        <div className="mx-auto grid max-w-[1300px] px-5 py-20 sm:px-10 md:grid-cols-4">
          {[["Visit", "Free, 1 hour", "We walk the garden with you, test the soil and talk about how you actually use it."], ["Design", "$650–$2,400", "A scaled plan, plant list and fixed quote. The fee comes off the build if you go ahead."], ["Build", "2–6 weeks", "Our own crew of eight, never subcontracted. We plant in autumn whenever we can."], ["Grow", "First year included", "Three visits in the first year to fix anything that didn't take."]].map(([t, m, d], i) => (
            <In key={t} d={i * 0.06} className={`border-t py-6 md:border-t-0 md:py-0 ${i ? "md:border-l md:pl-6" : ""} md:pr-6`} ><p className="text-[13px]" style={{ color: C.clay }}>0{i + 1}</p><p className="mt-2 text-[32px] leading-none" style={serif}>{t}</p><p className="mt-1 text-[14px] font-medium">{m}</p><p className="mt-3 text-[15px] leading-relaxed" style={{ color: C.mute }}>{d}</p></In>
          ))}
        </div>
      </section>

      {/* care */}
      <section id="care" className="py-24" style={{ background: C.moss, color: C.card }}>
        <div className="mx-auto grid max-w-[1300px] gap-10 px-5 sm:px-10 lg:grid-cols-2">
          <div><h2 className="text-[52px] leading-none sm:text-[68px]" style={serif}>Care plans</h2><p className="mt-5 max-w-md text-[16px] opacity-80">For gardens we built and gardens we didn&rsquo;t. Same gardener every visit, so they get to know your plants.</p></div>
          <div>
            {[["Seasonal", "4 visits a year", "$120 / month"], ["Monthly", "12 visits, plus irrigation checks", "$260 / month"], ["Fortnightly", "For big or high-maintenance gardens", "from $480 / month"]].map(([n, d, p]) => (
              <div key={n} className="grid grid-cols-[1fr_auto] items-baseline gap-4 border-t py-5" style={{ borderColor: "rgba(247,248,242,.25)" }}><span><span className="block text-[26px]" style={serif}>{n}</span><span className="text-[14px] opacity-75">{d}</span></span><span className="text-[20px]" style={serif}>{p}</span></div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="mx-auto grid max-w-[1300px] gap-12 px-5 py-24 sm:px-10 lg:grid-cols-2">
        <In><h2 className="text-[52px] leading-none sm:text-[68px]" style={serif}>Autumn is planting season. <em style={{ color: C.moss }}>We book up by October.</em></h2></In>
        <form onSubmit={(e) => e.preventDefault()} className="grid content-end gap-6">
          {["Name", "Address of the garden", "Email or phone", "What's bothering you about it?"].map((l) => <label key={l} className="text-[13px]" style={{ color: C.mute }}>{l}<input className="mt-2 w-full border-b bg-transparent py-2 text-[18px] outline-none" style={{ borderColor: C.loam, color: C.loam }} /></label>)}
          <button className="justify-self-start px-8 py-4 text-[14px]" style={{ background: C.loam, color: C.card }}>Book a garden visit</button>
        </form>
      </section>
      <footer className="border-t" style={{ borderColor: C.line }}>
        <div className="mx-auto flex max-w-[1300px] flex-wrap justify-between gap-4 px-5 py-8 text-[13px] sm:px-10" style={{ color: C.mute }}>
          <span>Greenline Landscapes · 1015 Wake Forest Rd, Raleigh NC 27604 · NC Landscape Contractor #2841 · (919) 833-4127</span><span>Concept project · Muhammad Bilal</span>
        </div>
      </footer>
      <BackPill slug={site.slug} />
    </div>
  );
}
