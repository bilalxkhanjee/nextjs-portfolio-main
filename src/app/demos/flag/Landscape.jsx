"use client";
import { useState } from "react";
import "@fontsource/eb-garamond/400.css";
import "@fontsource/eb-garamond/400-italic.css";
import "@fontsource/public-sans/400.css";
import "@fontsource/public-sans/500.css";
import { motion, AnimatePresence } from "framer-motion";
import { Pro, Hero, Marquee, Sec, Heading, Steps, Plans, Team, Reviews, Faq, Contact, Ph, Reveal, useT, heading } from "./pro";
import { ease } from "./kit";

const T = {
  page: "#DADDCF", paper: "#EEF0E6", ink: "#2C2A22", mute: "#6F7264", soft: "#F7F8F2", line: "rgba(44,42,34,.14)",
  a: "#46603D", a2: "#C9D98B", a3: "#2F4529", dark: "#2C2A22", hl: "#46603D", em: true,
  hf: '"EB Garamond", Georgia, serif', hw: 400, up: false, ls: "-0.02em", lh: 0.94, bf: '"Public Sans", system-ui, sans-serif',
  r: 20, star: "❦", logoF: '"EB Garamond", Georgia, serif', lastAccent: true,
  panel: "radial-gradient(ellipse at 90% 100%, rgba(176,103,62,.45), transparent 55%), #2F4529",
};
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

function Seasons() {
  const T = useT(); const [season, setSeason] = useState("Autumn"); const s = SEASONS[season];
  return (
    <Sec id="seasons">
      <div className="mx-auto grid max-w-[1300px] gap-12 p-6 sm:p-10 lg:grid-cols-12" style={{ background: T.soft, borderRadius: T.r + 8 }}>
        <div className="lg:col-span-5">
          <Heading center={false} kicker="The signature of every plan" a="One garden," b="four seasons" sub="We design for the whole year, not the photo. Here's the plan for a typical Raleigh front yard." />
          <div className="mt-8 grid grid-cols-4 gap-1 p-1" style={{ background: T.paper, borderRadius: 999 }}>{Object.keys(SEASONS).map((k) => <button key={k} type="button" onClick={() => setSeason(k)} className="relative py-2.5 text-[14px]" style={{ borderRadius: 999 }}>{season === k && <motion.span layoutId="season" className="absolute inset-0" style={{ background: T.ink, borderRadius: 999 }} />}<span className="relative" style={{ color: season === k ? T.soft : T.ink }}>{k}</span></button>)}</div>
          <AnimatePresence mode="wait"><motion.div key={season} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.4, ease }}>
            <p className="mt-8 text-[24px] leading-snug" style={{ fontFamily: T.hf }}>{s.note}</p>
            <p className="mt-8 text-[12px] uppercase tracking-[0.18em]" style={{ color: T.mute }}>Jobs this season</p>
            <ul className="mt-3">{s.tasks.map((t) => <li key={t} className="border-t py-3 text-[15px]" style={{ borderColor: T.line }}>{t}</li>)}</ul>
          </motion.div></AnimatePresence>
        </div>
        <div className="lg:col-span-7">
          <svg viewBox="0 0 600 460" className="w-full overflow-hidden rounded-[16px]" role="img" aria-label={`Garden plan in ${season.toLowerCase()}`}>
            <rect width="600" height="460" fill="#F2F1E8" />
            <motion.rect x="40" y="40" width="520" height="300" animate={{ fill: s.grass }} transition={{ duration: 0.8 }} rx="4" />
            <rect x="210" y="360" width="180" height="70" fill="#D7D2C2" /><text x="300" y="402" textAnchor="middle" fontSize="13" fill={T.mute}>HOUSE</text>
            <path d="M300 360 L300 330 C 300 260, 360 240, 380 180 L 400 40" fill="none" stroke="#D8CFB8" strokeWidth="26" />
            {[[110, 120, 0], [150, 250, 1], [480, 270, 2], [470, 120, 0], [90, 300, 2]].map(([x, y, k], i) => <motion.ellipse key={i} cx={x} cy={y} rx="62" ry="38" animate={{ fill: s.bed[k] }} transition={{ duration: 0.8, delay: i * 0.05 }} />)}
            {[[200, 90], [520, 200], [70, 200]].map(([x, y], i) => <g key={i}><motion.circle cx={x} cy={y} r="34" animate={{ fill: s.tree, r: season === "Winter" ? 26 : 34 }} transition={{ duration: 0.8 }} opacity=".9" /><circle cx={x} cy={y} r="4" fill={T.ink} /></g>)}
            {Array.from({ length: 14 }).map((_, i) => <motion.circle key={i} cx={260 + (i % 7) * 12} cy={200 + Math.floor(i / 7) * 14} r="5" animate={{ fill: s.bed[1], opacity: season === "Winter" ? 0.3 : 1 }} />)}
            <text x="48" y="60" fontSize="12" fill={T.ink}>N ↑</text><text x="552" y="356" textAnchor="end" fontSize="11" fill={T.mute}>1 : 200</text>
          </svg>
          <div className="mt-4 grid grid-cols-3 gap-4 text-[13px]" style={{ color: T.mute }}>{["Native perennial beds", "Canopy: red maple, river birch, dogwood", "Path: crushed granite"].map((l, i) => <p key={l} className="flex items-center gap-2"><span className="h-3 w-3 shrink-0 rounded-full" style={{ background: i === 1 ? s.tree : i ? "#D8CFB8" : s.bed[0] }} />{l}</p>)}</div>
        </div>
      </div>
    </Sec>
  );
}
function Projects() {
  const T = useT();
  return (
    <Sec id="work">
      <Heading a="Gardens, with" b="their plant lists" sub="Every project lists what we planted, by Latin name, so you can see what thrives in Piedmont clay." />
      <div className="mx-auto mt-14 max-w-[1300px] space-y-4">{PROJECTS.map((p, i) => (
        <Reveal key={p.n} d={i * 0.05}><div className={`grid items-center gap-6 overflow-hidden p-3 md:grid-cols-2 ${i % 2 ? "md:[&>*:first-child]:order-2" : ""}`} style={{ background: T.soft, borderRadius: T.r + 6 }}>
          <Ph id={p.img} w={1300} className="aspect-[16/11]" style={{ borderRadius: T.r }} />
          <div className="p-5 sm:p-8"><p className="text-[13px] uppercase tracking-[0.16em]" style={{ color: T.a }}>{p.y}</p><p className="mt-2 text-[40px]" style={heading(T)}>{p.n}</p><p className="mt-4 text-[16px] leading-relaxed" style={{ color: T.mute }}>{p.d}</p><div className="mt-6 flex flex-wrap gap-2">{p.plants.map((pl) => <span key={pl} className="px-3 py-1.5 text-[14px] italic" style={{ fontFamily: T.hf, background: T.paper, borderRadius: 999 }}>{pl}</span>)}</div></div>
        </div></Reveal>))}</div>
    </Sec>
  );
}

export default function Landscape({ site }) {
  return (
    <Pro theme={T} site={site} brand={<em>Greenline</em>} nav={[["Seasons", "#seasons"], ["Gardens", "#work"], ["How we work", "#process"], ["Care plans", "#pricing"]]} cta="Garden visit">
      <Hero v="photo" title={["Gardens that look", "better in year five", "than on day one."]} img="1558904541-efa843a96f01" sub="Garden design and building in Raleigh and Durham since 2012. Mostly native plants, always clay-soil realistic." stats={[[{ to: 214 }, "gardens since 2012"], [{ to: 87, s: "%" }, "native plants, on average"]]} end="Raleigh · Durham" card={{ img: "1734079692079-aae7e24a7035", t: "Free garden visit — we walk it with you", cta: "Book a visit" }} />
      <Marquee items={["Rain gardens", "Dry-stone terraces", "Native meadows", "Shade courtyards", "Drip irrigation", "No-lawn lawns"]} />
      <Seasons />
      <Projects />
      <Steps h={{ a: "How we", b: "work" }} items={[["Free · 1 hr", "Garden visit", "We walk it with you, test the soil and listen. No sales pitch."], ["$650 · 3 wks", "Design", "A scaled plan, plant list and a fixed build price. The fee is credited if we build."], ["2–6 wks", "Build", "Our own crew of eight. No subcontractors, ever."], ["Year one", "Establish", "Two free visits to check plants and adjust irrigation."]]} />
      <Plans h={{ a: "Care", b: "plans", sub: "Optional. Most gardens need us four or six times a year, not every week." }} items={[
        { n: "Seasonal", p: "$180", per: "/ visit", d: "Four visits a year.", f: ["Cut back, mulch, divide", "Pest and disease check", "Written notes each visit"], cta: "Choose seasonal" },
        { n: "Full care", p: "$1,640", per: "/ year", d: "Six visits plus irrigation.", f: ["Everything in Seasonal", "Irrigation tune-up spring & fall", "Replacement plants included"], hot: true, cta: "Choose full care" },
        { n: "Teach me", p: "$120", per: "/ 2 hrs", d: "For people who want to do it themselves.", f: ["A walk-through with a gardener", "Your own care calendar", "Text us questions all year"], cta: "Book a session" },
      ]} />
      <Team h={{ a: "Gardeners,", b: "not salespeople", cta: "Ask" }} items={[
        { n: "Hannah Moss", r: "Founder, designer", y: "NC State horticulture", k: "Designed every one of the 214 gardens. Still walks every site visit herself.", id: "1685760259914-ee8d2c92d2e0", x: ["Speciality", "Rain gardens"] },
        { n: "Luis Herrera", r: "Build lead", y: "12 years", k: "Lays dry stone like it's furniture. Runs the crew of eight.", id: "1600878459138-e1123b37cb30", x: ["Speciality", "Stone & terracing"] },
        { n: "Grace Kim", r: "Care team", y: "6 years", k: "Knows which perennials to divide and which to leave alone.", id: "1609371497456-3a55a205d5eb", x: ["Speciality", "Native perennials"] },
      ]} />
      <Reviews h={{ a: "Gardens,", b: "five years on" }} items={[
        ["The rain garden fixed a drainage problem two contractors couldn't.", "The Okafors", "Five Points"],
        ["Year five and it genuinely looks better than the photos.", "Jean M.", "Cameron Park"],
        ["They talked us out of half the lawn. Best decision we made.", "Ravi & Kate", "Durham"],
        ["Plant list with Latin names. Hannah even labelled the beds.", "Ellen B.", "Hayes Barton"],
      ]} />
      <Faq h={{ a: "Common", b: "questions" }} items={[
        ["What does a garden cost to build?", "Most front yards are $18,000–$45,000. You get a fixed price with the design, before anything is dug."],
        ["Do you only use native plants?", "Mostly — about 87% on average. We use proven non-natives where they earn their place."],
        ["When's the best time to plant?", "Autumn, in the Piedmont. Roots grow all winter and plants are ready for summer."],
        ["Do you remove lawns?", "Often. Sheet-mulching takes about eight weeks and doesn't need chemicals."],
      ]} />
      <Contact title={["Book a free", "garden visit"]} places={[["Studio", "1100 Wake Forest Rd\nRaleigh, NC 27604"], ["Visits", "Mon–Sat\nRaleigh, Durham, Cary"]]} fields={[["Name"], ["Email or phone"], ["Address of the garden"]]} select={["Front yard", "Back garden", "Whole property", "Care plan only"]} button="Book a visit" done="Hannah will call to find a time." legal="Greenline Landscapes LLC · NC Landscape Contractor #2219" socials={["IG", "HZ", "G"]} />
    </Pro>
  );
}
