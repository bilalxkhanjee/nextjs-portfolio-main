"use client";
import { useState } from "react";
import "@fontsource/gloock/400.css";
import "@fontsource/karla/400.css";
import "@fontsource/karla/500.css";
import { img } from "../../work/data/photos";
import { In, Unmask, BackPill, ease } from "./kit";
import { motion, AnimatePresence } from "framer-motion";

const C = { lime: "#EFE7DB", chalk: "#F8F4EE", ink: "#23201C", mute: "#7A7066", blue: "#2C4F86", terra: "#B5603F", line: "rgba(35,32,28,.15)" };
const serif = { fontFamily: '"Gloock", Georgia, serif' };

const FLOORS = [
  { n: "Rooftop", rooms: [["Terrace & honesty bar", "—", "Open 8 am – midnight", "Views to the Tagus", null]] },
  { n: "Third", rooms: [["Quarto 31 · Miradouro", "34 m²", "River view, freestanding bath", "€390", "1662385930165-49ebaa03b152"], ["Quarto 32 · Sótão", "26 m²", "Under the eaves, skylight", "€310", "1557122764-dc9f8447fafb"]] },
  { n: "Second", rooms: [["Quarto 21", "24 m²", "Juliet balcony onto the garden", "€280", "1776763018821-8feeaeeee0a5"], ["Quarto 22", "24 m²", "Original 1870s tiles", "€280", "1662385930165-49ebaa03b152"], ["Quarto 23", "19 m²", "Cosy, quiet, street side", "€240", "1557122764-dc9f8447fafb"]] },
  { n: "First", rooms: [["Suite Alma", "48 m²", "Two rooms, fireplace, garden terrace", "€520", "1776763018821-8feeaeeee0a5"], ["Quarto 12", "22 m²", "Step-free, walk-in shower", "€260", "1557122764-dc9f8447fafb"]] },
  { n: "Ground", rooms: [["Breakfast room & garden", "—", "Breakfast 7:30 – 11:00, until 12 on Sundays", "Included", null]] },
];

const GUIDE = [
  ["Miradouro de São Pedro de Alcântara", "6 min", "Go at 7 pm, take a beer from the kiosk."],
  ["Jardim do Príncipe Real", "2 min", "Saturday organic market. The cedar tree is 150 years old."],
  ["Tasca do Chico", "11 min", "Fado most nights after 9. Cash only, small, loud, perfect."],
  ["Embaixada", "3 min", "Concept store in a neo-Moorish palace. Good for presents."],
  ["Tram 24", "4 min", "Quieter than the 28, same yellow."],
];

export default function Hotel({ site }) {
  const [floor, setFloor] = useState(2);
  const [room, setRoom] = useState(0);
  const f = FLOORS[floor];
  const r = f.rooms[Math.min(room, f.rooms.length - 1)];
  return (
    <div className="relative min-h-screen overflow-x-clip" style={{ background: C.lime, color: C.ink, fontFamily: '"Karla", system-ui, sans-serif' }}>
      <Tiles />
      <header className="relative z-10 mx-auto flex max-w-[1340px] items-center justify-between px-5 py-6 sm:px-10">
        <nav className="hidden gap-7 text-[14px] md:flex"><a href="#house">The house</a><a href="#rooms">Rooms</a><a href="#bairro">Bairro</a></nav>
        <a href="#top" className="text-center leading-none" aria-label="Casa Alma"><span className="block text-[30px]" style={serif}>Casa Alma</span><span className="mt-1 block text-[10px] uppercase tracking-[0.35em]" style={{ color: C.mute }}>Príncipe Real · Lisboa</span></a>
        <a href="#book" className="rounded-full border px-5 py-2.5 text-[14px]" style={{ borderColor: C.ink }}>Book direct · 10% less</a>
      </header>

      {/* hero */}
      <section id="top" className="relative z-10 mx-auto max-w-[1340px] px-5 pb-24 pt-6 sm:px-10">
        <div className="grid items-end gap-8 lg:grid-cols-12">
          <In className="lg:col-span-7"><h1 className="text-[15vw] leading-[0.9] tracking-[-0.02em] sm:text-[110px] lg:text-[128px]" style={serif}>Fourteen rooms in an old Lisbon house.</h1></In>
          <In d={0.12} className="lg:col-span-4 lg:col-start-9"><p className="text-[17px] leading-relaxed" style={{ color: C.mute }}>Built in 1870 for a spice merchant, restored slowly over four years. Original tiles, new plumbing. Breakfast in the garden under a lemon tree that came with the house.</p></In>
        </div>
        <div className="mt-14 grid gap-4 md:grid-cols-12">
          <Unmask src={img("1776763018821-8feeaeeee0a5", 1800)} alt="Suite Alma with its fireplace" className="aspect-[16/10] rounded-t-[999px] md:col-span-8" />
          <div className="grid gap-4 md:col-span-4">
            <Unmask src={img("1662385930165-49ebaa03b152", 900)} alt="Quarto 31 bathroom" className="aspect-square md:aspect-auto md:h-full" from="top" d={0.15} />
            <div className="flex items-center justify-between rounded-[2px] p-5 text-[14px]" style={{ background: C.blue, color: C.chalk }}>
              <span>Lisbon in December<br /><span className="text-[28px]" style={serif}>15° and bright</span></span>
              <span className="text-right opacity-80">Sunset around 17:20<br />Airport 25 min by taxi</span>
            </div>
          </div>
        </div>
      </section>

      {/* house — signature cross-section */}
      <section id="rooms" className="relative z-10 py-24" style={{ background: C.chalk }}>
        <div className="mx-auto max-w-[1340px] px-5 sm:px-10">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <In><h2 className="text-[56px] leading-none sm:text-[76px]" style={serif}>Choose a floor</h2></In>
            <p className="max-w-sm text-[15px]" style={{ color: C.mute }}>Every room is different. The higher you go, the better the view and the more stairs. There is a small lift.</p>
          </div>
          <div className="mt-14 grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <svg viewBox="0 0 360 420" className="w-full max-w-[440px]" role="img" aria-label="Cross-section of the house">
                <path d="M30 100 L160 30 L290 100" fill="none" stroke={C.ink} strokeWidth="2" />
                {FLOORS.map((fl, i) => {
                  const y = 100 + i * 62; const on = floor === i;
                  return (
                    <g key={fl.n} onClick={() => { setFloor(i); setRoom(0); }} className="cursor-pointer">
                      <motion.rect x="40" y={y} width="240" height="62" animate={{ fill: on ? C.blue : "rgba(0,0,0,0)" }} stroke={C.ink} strokeWidth="1.5" />
                      {[0, 1, 2].map((w) => <rect key={w} x={70 + w * 70} y={y + 18} width="28" height="30" rx="14" ry="14" fill={on ? C.chalk : "none"} stroke={on ? C.chalk : C.ink} strokeWidth="1.2" />)}
                      <text x="300" y={y + 36} fontSize="12" fill={on ? C.blue : C.mute} fontFamily="Karla">{fl.n}</text>
                    </g>
                  );
                })}
                <rect x="150" y="378" width="20" height="32" fill={C.terra} />
                <line x1="10" y1="410" x2="310" y2="410" stroke={C.ink} strokeWidth="2" />
              </svg>
              <div className="mt-6 flex flex-wrap gap-2">{FLOORS.map((fl, i) => <button key={fl.n} type="button" onClick={() => { setFloor(i); setRoom(0); }} className="rounded-full border px-4 py-2 text-[13px]" style={floor === i ? { background: C.ink, color: C.chalk, borderColor: C.ink } : { borderColor: C.line }}>{fl.n}</button>)}</div>
            </div>
            <div className="lg:col-span-7">
              <ul className="border-b" style={{ borderColor: C.line }}>
                {f.rooms.map((x, i) => (
                  <li key={x[0]}><button type="button" onClick={() => setRoom(i)} className="grid w-full grid-cols-[1fr_auto] gap-4 border-t py-5 text-left" style={{ borderColor: C.line }}>
                    <span><span className="block text-[26px]" style={{ ...serif, color: room === i ? C.blue : C.ink }}>{x[0]}</span><span className="text-[14px]" style={{ color: C.mute }}>{x[1] !== "—" ? `${x[1]} · ` : ""}{x[2]}</span></span>
                    <span className="text-[20px]" style={serif}>{x[3]}{x[3]?.startsWith("€") ? <span className="text-[13px]" style={{ fontFamily: "Karla", color: C.mute }}> /night</span> : null}</span>
                  </button></li>
                ))}
              </ul>
              <div className="relative mt-6 aspect-[16/10] overflow-hidden rounded-[2px]" style={{ background: C.lime }}>
                <AnimatePresence mode="popLayout">
                  {r[4] ? <motion.img key={r[0]} src={img(r[4], 1400)} alt={r[0]} className="absolute inset-0 h-full w-full object-cover" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} transition={{ duration: 0.6, ease }} /> : <motion.p key={r[0]} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="absolute inset-0 grid place-items-center p-10 text-center text-[28px]" style={{ ...serif, color: C.blue }}>{r[2]}</motion.p>}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* house story */}
      <section id="house" className="relative z-10 mx-auto grid max-w-[1340px] items-center gap-14 px-5 py-28 sm:px-10 lg:grid-cols-2">
        <In><p className="text-[34px] leading-[1.2] sm:text-[44px]" style={serif}>&ldquo;We kept every tile we could save and had the missing ones made by hand in Sacavém, by the same family workshop that restores the ones in the metro.&rdquo;</p><p className="mt-6 text-[14px]" style={{ color: C.mute }}>— Inês & Rafael Barata, owners</p></In>
        <div className="grid grid-cols-2 gap-4">
          <Unmask src={img("1557122764-dc9f8447fafb", 800)} alt="Staircase" className="aspect-[3/4]" />
          <Unmask src={img("1662385930165-49ebaa03b152", 800)} alt="Tiles in Quarto 22" className="mt-16 aspect-[3/4]" d={0.15} />
        </div>
      </section>

      {/* bairro */}
      <section id="bairro" className="relative z-10 py-24" style={{ background: C.blue, color: C.chalk }}>
        <div className="mx-auto max-w-[1340px] px-5 sm:px-10">
          <In><h2 className="text-[56px] leading-none sm:text-[76px]" style={serif}>The bairro, by our front desk</h2></In>
          <ol className="mt-12">
            {GUIDE.map(([p, m, n], i) => (
              <In key={p} d={i * 0.05}><li className="grid gap-2 border-t py-6 sm:grid-cols-[1fr_100px_1.2fr]" style={{ borderColor: "rgba(248,244,238,.2)" }}>
                <span className="text-[24px]" style={serif}>{p}</span><span className="text-[14px] opacity-70">{m} walk</span><span className="text-[15px] opacity-85">{n}</span>
              </li></In>
            ))}
          </ol>
        </div>
      </section>

      {/* book */}
      <section id="book" className="relative z-10 mx-auto max-w-[1340px] px-5 py-24 sm:px-10">
        <Book />
      </section>
      <footer className="relative z-10 border-t" style={{ borderColor: C.line }}>
        <div className="mx-auto flex max-w-[1340px] flex-wrap justify-between gap-6 px-5 py-10 text-[13px] sm:px-10" style={{ color: C.mute }}>
          <span>Rua da Escola Politécnica 112, 1250-102 Lisboa · +351 213 470 912 · ola@casaalma.pt</span>
          <span>Concept project · Muhammad Bilal</span>
        </div>
      </footer>
      <BackPill slug={site.slug} />
    </div>
  );
}

function Book() {
  const [n, setN] = useState(2);
  const [nights, setNights] = useState(3);
  return (
    <div className="grid items-end gap-10 lg:grid-cols-12">
      <div className="lg:col-span-5"><h2 className="text-[56px] leading-none sm:text-[76px]" style={serif}>Stay with us</h2><p className="mt-5 text-[15px]" style={{ color: C.mute }}>Booking direct is 10% cheaper than anywhere else, and you can cancel free up to 7 days before.</p></div>
      <div className="grid gap-px overflow-hidden rounded-[2px] sm:grid-cols-4 lg:col-span-7" style={{ background: C.line }}>
        <label className="p-5" style={{ background: C.chalk }}><span className="text-[12px] uppercase tracking-[0.2em]" style={{ color: C.mute }}>Arrive</span><input type="date" className="mt-2 block w-full bg-transparent text-[16px] outline-none" /></label>
        {[["Nights", nights, setNights, 1, 14], ["Guests", n, setN, 1, 4]].map(([l, v, set, min, max]) => (
          <div key={l} className="p-5" style={{ background: C.chalk }}><span className="text-[12px] uppercase tracking-[0.2em]" style={{ color: C.mute }}>{l}</span><div className="mt-2 flex items-center justify-between"><button type="button" onClick={() => set(Math.max(min, v - 1))} aria-label={`Fewer ${l}`}>−</button><span className="text-[22px]" style={serif}>{v}</span><button type="button" onClick={() => set(Math.min(max, v + 1))} aria-label={`More ${l}`}>+</button></div></div>
        ))}
        <button type="button" className="p-5 text-left text-[15px]" style={{ background: C.terra, color: C.chalk }}>See rooms<br /><span className="text-[13px] opacity-80">from €{240 * nights}</span></button>
      </div>
    </div>
  );
}

function Tiles() {
  return (
    <svg className="pointer-events-none absolute right-0 top-0 h-[520px] w-[520px] opacity-[0.07]" aria-hidden="true">
      <defs><pattern id="az" width="52" height="52" patternUnits="userSpaceOnUse"><path d="M26 0 C30 14 38 22 52 26 C38 30 30 38 26 52 C22 38 14 30 0 26 C14 22 22 14 26 0Z" fill="#2C4F86" /><circle cx="26" cy="26" r="4" fill="#EFE7DB" /></pattern></defs>
      <rect width="520" height="520" fill="url(#az)" />
    </svg>
  );
}
