"use client";
import { useState } from "react";
import "@fontsource/gloock/400.css";
import "@fontsource/karla/400.css";
import "@fontsource/karla/500.css";
import { motion, AnimatePresence } from "framer-motion";
import { Pro, Hero, Marquee, Sec, Heading, Story, Services, Serve, Team, Reviews, Faq, Contact, Ph, glassBar, useT, heading } from "./pro";
import { ease } from "./kit";

const T = {
  page: "#DCD3C4", paper: "#F8F4EE", ink: "#23201C", mute: "#7A7066", soft: "#EFE7DB", line: "rgba(35,32,28,.14)",
  a: "#2C4F86", a2: "#E7B07A", a3: "#1E3A66", dark: "#23201C", hl: "#B5603F",
  hf: '"Gloock", Georgia, serif', hw: 400, up: false, ls: "-0.02em", lh: 0.95, bf: '"Karla", system-ui, sans-serif',
  r: 22, star: "✻", logoF: '"Gloock", Georgia, serif',
  panel: "radial-gradient(ellipse at 90% 100%, rgba(231,176,122,.35), transparent 55%), #2C4F86",
};
const FLOORS = [
  { n: "Rooftop", rooms: [["Terrace & honesty bar", "—", "Open 8 am – midnight · views to the Tagus", null, null]] },
  { n: "Third", rooms: [["Quarto 31 · Miradouro", "34 m²", "River view, freestanding bath", "€390", "1662385930165-49ebaa03b152"], ["Quarto 32 · Sótão", "26 m²", "Under the eaves, skylight", "€310", "1557122764-dc9f8447fafb"]] },
  { n: "Second", rooms: [["Quarto 21", "24 m²", "Juliet balcony onto the garden", "€280", "1776763018821-8feeaeeee0a5"], ["Quarto 22", "24 m²", "Original 1870s tiles", "€280", "1662385930165-49ebaa03b152"], ["Quarto 23", "19 m²", "Cosy, quiet, street side", "€240", "1557122764-dc9f8447fafb"]] },
  { n: "First", rooms: [["Suite Alma", "48 m²", "Two rooms, fireplace, garden terrace", "€520", "1776763018821-8feeaeeee0a5"], ["Quarto 12", "22 m²", "Step-free, walk-in shower", "€260", "1557122764-dc9f8447fafb"]] },
  { n: "Ground", rooms: [["Breakfast room & garden", "—", "Breakfast 7:30 – 11:00, until 12 on Sundays", "Included", null]] },
];

function BookBar() {
  const T = useT(); const [n, setN] = useState(2); const [nights, setNights] = useState(3);
  return (
    <div className="grid gap-px overflow-hidden text-white sm:grid-cols-4" style={glassBar(T)}>
      <label className="p-5"><span className="text-[11px] uppercase tracking-[0.2em] opacity-75">Arrive</span><input type="date" className="mt-2 block w-full bg-transparent text-[16px] outline-none [color-scheme:dark]" /></label>
      {[["Nights", nights, setNights, 1, 14], ["Guests", n, setN, 1, 4]].map(([l, v, set, min, max]) => (
        <div key={l} className="p-5"><span className="text-[11px] uppercase tracking-[0.2em] opacity-75">{l}</span><div className="mt-2 flex items-center justify-between"><button type="button" onClick={() => set(Math.max(min, v - 1))} className="grid h-8 w-8 place-items-center rounded-full bg-white/15" aria-label={`Fewer ${l}`}>−</button><span className="text-[24px]" style={{ fontFamily: T.hf }}>{v}</span><button type="button" onClick={() => set(Math.min(max, v + 1))} className="grid h-8 w-8 place-items-center rounded-full bg-white/15" aria-label={`More ${l}`}>+</button></div></div>
      ))}
      <a href="#rooms" className="flex flex-col justify-center p-5 text-[15px] font-medium" style={{ background: T.hl }}>See rooms →<span className="text-[13px] font-normal opacity-85">from €{240 * nights} · book direct, 10% less</span></a>
    </div>
  );
}
function Floors() {
  const T = useT(); const [floor, setFloor] = useState(2); const [room, setRoom] = useState(0);
  const f = FLOORS[floor]; const r = f.rooms[Math.min(room, f.rooms.length - 1)];
  return (
    <Sec id="rooms">
      <Heading kicker="The signature of the house" a="Choose" b="a floor" sub="Every room is different. Higher means better views and more stairs. There is a small lift." />
      <div className="mx-auto mt-14 grid max-w-[1300px] gap-10 lg:grid-cols-12">
        <div className="p-6 lg:col-span-5" style={{ background: T.soft, borderRadius: T.r + 6 }}>
          <svg viewBox="0 0 360 420" className="mx-auto w-full max-w-[420px]" role="img" aria-label="Cross-section of the house">
            <path d="M30 100 L160 30 L290 100" fill="none" stroke={T.ink} strokeWidth="2" />
            {FLOORS.map((fl, i) => { const y = 100 + i * 62; const on = floor === i; return (
              <g key={fl.n} onClick={() => { setFloor(i); setRoom(0); }} className="cursor-pointer">
                <motion.rect x="40" y={y} width="240" height="62" animate={{ fill: on ? T.a : "rgba(0,0,0,0)" }} stroke={T.ink} strokeWidth="1.5" />
                {[0, 1, 2].map((w) => <rect key={w} x={70 + w * 70} y={y + 18} width="28" height="30" rx="14" fill={on ? T.paper : "none"} stroke={on ? T.paper : T.ink} strokeWidth="1.2" />)}
                <text x="292" y={y + 36} fontSize="12" fill={on ? T.a : T.mute} fontFamily="Karla">{fl.n}</text>
              </g>); })}
            <rect x="150" y="378" width="20" height="32" fill={T.hl} /><line x1="10" y1="410" x2="310" y2="410" stroke={T.ink} strokeWidth="2" />
          </svg>
          <div className="mt-6 flex flex-wrap justify-center gap-2">{FLOORS.map((fl, i) => <button key={fl.n} type="button" onClick={() => { setFloor(i); setRoom(0); }} className="rounded-full px-4 py-2 text-[13px]" style={floor === i ? { background: T.ink, color: T.paper } : { background: T.paper }}>{fl.n}</button>)}</div>
        </div>
        <div className="lg:col-span-7">
          <ul>{f.rooms.map((x, i) => (
            <li key={x[0]}><button type="button" onClick={() => setRoom(i)} className="grid w-full grid-cols-[1fr_auto] gap-4 border-t py-5 text-left" style={{ borderColor: T.line }}>
              <span><span className="block text-[26px]" style={{ fontFamily: T.hf, color: room === i ? T.a : T.ink }}>{x[0]}</span><span className="text-[14px]" style={{ color: T.mute }}>{x[1] !== "—" ? `${x[1]} · ` : ""}{x[2]}</span></span>
              <span className="text-[22px]" style={{ fontFamily: T.hf }}>{x[3]}{x[3]?.startsWith("€") && <span className="text-[13px]" style={{ fontFamily: T.bf, color: T.mute }}> /night</span>}</span>
            </button></li>))}</ul>
          <div className="relative mt-6 aspect-[16/10] overflow-hidden" style={{ background: T.soft, borderRadius: T.r }}>
            <AnimatePresence mode="popLayout">
              {r[4] ? <motion.div key={r[0]} initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} transition={{ duration: 0.6, ease }} className="absolute inset-0"><Ph id={r[4]} w={1400} className="h-full w-full" /></motion.div>
                : <motion.p key={r[0]} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="absolute inset-0 grid place-items-center p-10 text-center text-[30px]" style={{ fontFamily: T.hf, color: T.a }}>{r[2]}</motion.p>}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </Sec>
  );
}

export default function Hotel({ site }) {
  return (
    <Pro theme={T} site={site} brand="Casa Alma" nav={[["Rooms", "#rooms"], ["The house", "#house"], ["Bairro", "#bairro"], ["Stay", "#book"]]} cta="Book direct">
      <Hero v="center" title={["Fourteen rooms in", "an old Lisbon house."]} img="1776763018821-8feeaeeee0a5" sub="Built in 1870 for a spice merchant, restored slowly over four years. Breakfast in the garden under a lemon tree that came with the house.">
        <BookBar />
      </Hero>
      <Marquee items={["Príncipe Real", "Original 1870s tiles", "Lemon-tree garden", "Rooftop honesty bar", "Tram 24", "Fado nights", "Breakfast till 11"]} />
      <Floors />
      <Story id="house" h={{ a: "Every tile", b: "we could save", sub: "\u201CWe kept every tile we could and had the missing ones made by hand in Sacavém, by the family workshop that restores the ones in the metro.\u201D \u2014 Inês & Rafael Barata, owners" }} img="1557122764-dc9f8447fafb" img2="1662385930165-49ebaa03b152" stats={[["1870", "built"], ["4 yrs", "restoring"], [{ to: 14 }, "rooms"]]} />
      <Services v="light" h={{ a: "Included in", b: "every stay" }} items={[
        { t: "Breakfast", d: "Pastéis from Alcôa, eggs any way, fruit from the Saturday market. In the garden when it's warm.", p: "7:30–11:00" },
        { t: "Honesty bar", d: "Portuguese wine and gin on the rooftop. Write it in the book, settle when you leave.", p: "8 am – midnight" },
        { t: "City bikes", d: "Four electric bikes. Lisbon is hilly; trust us on the electric.", p: "Free, book at desk" },
        { t: "Airport car", d: "Mercedes from the airport, 25 minutes. We'll be holding a sign.", p: "€35 each way" },
      ]} />
      <Serve id="bairro" label={["The bairro,", "by our front desk"]} img="1559310589-2673bfe16970" items={[
        ["Miradouro", "6 min walk · go at 7 pm, take a beer from the kiosk"], ["Príncipe Real garden", "2 min · Saturday organic market"], ["Tasca do Chico", "11 min · fado after 9, cash only"], ["Embaixada", "3 min · concept store in a Moorish palace"], ["Tram 24", "4 min · quieter than the 28, same yellow"],
      ]} />
      <Team h={{ a: "The people", b: "at the desk", cta: "Write to" }} items={[
        { n: "Inês Barata", r: "Owner", y: "Lisbon born", k: "Spent four years restoring the house. Ask her about the tiles in Quarto 22.", id: "1672462478040-a5920e2c23d8", x: ["Speaks", "PT · EN · FR"] },
        { n: "Rafael Barata", r: "Owner", y: "ex-chef", k: "Makes the breakfast eggs on weekends and keeps the honesty bar honest.", id: "1771594836586-837aa05be563", x: ["Speaks", "PT · EN · ES"] },
        { n: "Carla Mendes", r: "Front desk", y: "since 2022", k: "Wrote the bairro guide. Knows which fado house is good on which night.", id: "1777125259057-67d1dae9caad", x: ["On shift", "8:00 – 16:00"] },
      ]} />
      <Reviews h={{ a: "Guests who", b: "stayed longer" }} items={[
        ["Quarto 31's bath faces the river. I didn't leave the room for a day.", "Charlotte B.", "London"],
        ["The bairro guide was better than any app. Tasca do Chico was the best night of the trip.", "Mark & Joe", "New York"],
        ["Breakfast under the lemon tree, every morning. We extended by two nights.", "Sofia R.", "Madrid"],
        ["Fourteen rooms means they know your name by day two.", "Hana K.", "Tokyo"],
        ["Booked direct, saved 10%, and they upgraded us to the Suite.", "Tom W.", "Amsterdam"],
      ]} />
      <Faq h={{ a: "Planning", b: "your stay" }} items={[
        ["Why book direct?", "It's 10% cheaper than any booking site, breakfast is included, and you can cancel free up to 7 days before."],
        ["Is there a lift?", "A small one, to every floor except the rooftop (one flight of stairs). Quarto 12 is fully step-free."],
        ["What time is check-in?", "From 3 pm. Arriving early? Leave your bags and have breakfast in the garden."],
        ["Is it noisy?", "Príncipe Real is quiet at night. Street-side rooms have double glazing; garden-side rooms are silent."],
      ]} />
      <Contact title={["Stay with", "us"]} places={[["Address", "Rua da Escola Politécnica 112\n1250-102 Lisboa"], ["Write", "ola@casaalma.pt\n+351 213 470 912"]]} fields={[["Name"], ["Email", "email"], ["Dates"]]} select={["Any room", ...FLOORS.flatMap((f) => f.rooms.filter((r) => r[3]?.startsWith("€")).map((r) => r[0]))]} button="Ask for availability" done="Carla will reply with availability within a few hours." legal="Casa Alma Lda · RNAL 118204/AL" />
    </Pro>
  );
}
