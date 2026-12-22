"use client";
import { useState } from "react";
import "@fontsource/anton/400.css";
import "@fontsource-variable/dm-sans";
import { motion, AnimatePresence } from "framer-motion";
import { img } from "../../work/data/photos";
import { In } from "./kit";
import { glass } from "./fx";
import { Pro, Marquee, Cards, Story, Steps, Team, Gallery, Reviews, Faq, Contact } from "./pro";

const C = { brown: "#2A1609", cream: "#FFF4E2", orange: "#FF6B1A", mute: "rgba(255,244,226,.65)" };
const display = { fontFamily: '"Anton", Impact, sans-serif', textTransform: "uppercase" };

const LAYERS = {
  patty: { n: "Smashed patty", p: 3.5, kcal: 290, col: "#5A2E17", h: 22, shape: "patty" },
  cheese: { n: "American cheese", p: 1, kcal: 80, col: "#FFC22E", h: 8, shape: "cheese" },
  bacon: { n: "Thick bacon", p: 2.5, kcal: 120, col: "#B5412A", h: 10, shape: "bacon" },
  pickles: { n: "Dill pickles", p: 0, kcal: 5, col: "#7FA23A", h: 8, shape: "pickle" },
  onion: { n: "Grilled onion", p: 0.5, kcal: 30, col: "#E7C48A", h: 8, shape: "onion" },
  lettuce: { n: "Shredded lettuce", p: 0, kcal: 5, col: "#6DBE45", h: 9, shape: "lettuce" },
  jalapeno: { n: "Pickled jalapeños", p: 0.5, kcal: 5, col: "#3F8F3A", h: 7, shape: "pickle" },
};

function Layer({ k, w = 260 }) {
  const L = LAYERS[k]; const x0 = (300 - w) / 2;
  if (L.shape === "cheese") return <svg viewBox={`0 0 300 ${L.h + 10}`} className="block w-full"><path d={`M${x0} 2 H${x0 + w} L${x0 + w - 20} ${L.h + 8} L${x0 + w / 2} ${L.h} L${x0 + 30} ${L.h + 8}Z`} fill={L.col} /></svg>;
  if (L.shape === "lettuce") return <svg viewBox={`0 0 300 ${L.h + 6}`} className="block w-full"><path d={`M${x0 - 8} 6 ${Array.from({ length: 14 }).map((_, i) => `Q ${x0 + i * (w / 13)} ${i % 2 ? 0 : 14} ${x0 + (i + 0.5) * (w / 13)} 6`).join(" ")} L${x0 + w + 8} 10 L${x0 - 8} 10Z`} fill={L.col} /></svg>;
  if (L.shape === "pickle" || L.shape === "onion") return <svg viewBox={`0 0 300 ${L.h + 4}`} className="block w-full">{[0.2, 0.4, 0.6, 0.8].map((f) => <ellipse key={f} cx={x0 + w * f} cy={(L.h + 4) / 2} rx={L.shape === "onion" ? 30 : 22} ry={L.h / 2} fill={L.col} stroke={L.shape === "onion" ? "#C9A46A" : "#5E7F2A"} strokeWidth="2" />)}</svg>;
  if (L.shape === "bacon") return <svg viewBox={`0 0 300 ${L.h + 6}`} className="block w-full"><path d={`M${x0} 6 Q ${x0 + w * 0.25} 0 ${x0 + w * 0.5} 6 T ${x0 + w} 6 V ${L.h + 2} Q ${x0 + w * 0.75} ${L.h + 8} ${x0 + w * 0.5} ${L.h + 2} T ${x0} ${L.h + 2}Z`} fill={L.col} /><path d={`M${x0} 9 Q ${x0 + w * 0.25} 3 ${x0 + w * 0.5} 9 T ${x0 + w} 9`} stroke="#F2B49A" strokeWidth="2" fill="none" /></svg>;
  return <svg viewBox={`0 0 300 ${L.h + 4}`} className="block w-full"><rect x={x0 - 6} y="2" width={w + 12} height={L.h} rx={L.h / 2} fill={L.col} /><rect x={x0 + 10} y="6" width={w - 20} height="3" rx="1.5" fill="#7A4326" /></svg>;
}

const T = {
  page: "linear-gradient(135deg,#FF7A1A,#FFB02E)", paper: "#2A1609", ink: "#FFF4E2", mute: "rgba(255,244,226,.65)", soft: "#3A2012", line: "rgba(255,244,226,.12)",
  a: "#FF6B1A", a2: "#FFB02E", dark: "#1C0E05", on: "#2A1609", hf: '"Anton", Impact, sans-serif', hw: 400, ls: "0", lh: 0.86,
  bf: '"DM Sans Variable", system-ui, sans-serif', r: 26, darkPill: true, btnDark: true, star: "✸",
  panel: "radial-gradient(ellipse at 50% 0%, #5A2E17, #1C0E05 70%)",
};

function BuilderHero() {
  const [stack, setStack] = useState(["patty", "cheese", "patty", "cheese", "pickles", "onion"]);
  const price = 6 + stack.reduce((s, k) => s + LAYERS[k].p, 0);
  const kcal = 330 + stack.reduce((s, k) => s + LAYERS[k].kcal, 0);
  const add = (k) => stack.length < 10 && setStack([...stack, k]);
  return (
    <div id="top" className="pt-24" style={{ background: "radial-gradient(ellipse at 50% 20%, #5A2E17, #2A1609 70%)", color: C.cream }}>
      <section id="build" className="grid items-center gap-8 px-5 pb-16 pt-4 sm:px-10 lg:grid-cols-[1fr_1.1fr_.9fr]">
          <div>
            <In><h1 className="text-[16vw] leading-[0.86] sm:text-[96px] lg:text-[104px]" style={display}>Stack it<br />how you<br /><span style={{ color: C.orange }}>like it.</span></h1></In>
            <p className="mt-5 max-w-sm text-[16px]" style={{ color: C.mute }}>Two ounces of brisket-and-chuck, smashed on a 550° flat-top until the edges go lacy. Potato bun from Slow Dough down the road.</p>
          </div>
          <div className="relative mx-auto flex w-full max-w-[380px] flex-col items-stretch justify-end" style={{ minHeight: 420 }}>
            <svg viewBox="0 0 300 70" className="block w-full"><path d="M30 68 Q30 6 150 6 Q270 6 270 68Z" fill="#E7A24A" /><path d="M30 68 Q30 6 150 6 Q270 6 270 68Z" fill="url(#shine)" /><defs><radialGradient id="shine" cx=".35" cy=".3" r=".6"><stop offset="0" stopColor="#fff" stopOpacity=".35" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient></defs>{[[110, 26], [150, 18], [190, 28], [130, 40], [170, 38]].map(([x, y]) => <ellipse key={x} cx={x} cy={y} rx="4" ry="2" fill="#FFF2D6" />)}</svg>
            <AnimatePresence initial={false}>
              {[...stack].reverse().map((k, i) => (
                <motion.button key={stack.length - 1 - i + k} type="button" layout onClick={() => setStack(stack.filter((_, j) => j !== stack.length - 1 - i))} initial={{ y: -200, opacity: 0, rotate: -6 }} animate={{ y: 0, opacity: 1, rotate: 0 }} exit={{ x: 200, opacity: 0, rotate: 12 }} transition={{ type: "spring", stiffness: 300, damping: 22 }} className="-mt-1 block" aria-label={`Remove ${LAYERS[k].n}`}><Layer k={k} /></motion.button>
              ))}
            </AnimatePresence>
            <svg viewBox="0 0 300 34" className="-mt-1 block w-full"><path d="M34 2 H266 Q266 32 150 32 Q34 32 34 2Z" fill="#D88E3A" /></svg>
            <p className="mt-3 text-center text-[12px]" style={{ color: C.mute }}>Tap a layer to remove it</p>
          </div>
          <div>
            <div className="grid grid-cols-2 gap-2">{Object.entries(LAYERS).map(([k, L]) => <button key={k} type="button" onClick={() => add(k)} className="flex items-center gap-2 rounded-[14px] px-3 py-3 text-left text-[13px]" style={glass(true)}><span className="h-3 w-3 shrink-0 rounded-full" style={{ background: L.col }} />{L.n}</button>)}</div>
            <div className="mt-6 rounded-[20px] p-5" style={glass(true)}>
              <AnimatePresence mode="wait"><motion.p key={price} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="text-[64px] leading-none" style={display}>${price.toFixed(2)}</motion.p></AnimatePresence>
              <p className="mt-1 text-[14px]" style={{ color: C.mute }}>{stack.length} layers · about {kcal} kcal</p>
              <button type="button" className="mt-5 w-full rounded-full py-3.5 text-[15px] font-semibold" style={{ background: C.orange, color: C.brown }}>Add to pickup · ready in 12 min</button>
            </div>
          </div>
        </section>
    </div>
  );
}

export default function Burger({ site }) {
  return (
    <Pro theme={T} site={site} brand={<span style={display}>Stack<span style={{ color: "#FF6B1A" }}>&amp;</span>Smash</span>} nav={[["Build", "#build"], ["Menu", "#menu"], ["How we smash", "#process"], ["Find us", "#book"]]} cta="Order pickup">
      <BuilderHero />
      <Marquee items={["Smash burgers", "Brisket & chuck", "550° flat-top", "Slow Dough buns", "Hand-cut fries", "Shakes", "Open till 2 am"]} dark />
      <Cards id="menu" h={{ a: "The", b: "regulars", sub: "Or build your own above. Every burger can go double." }} items={[
        { t: "The Double", s: "Two patties, American, pickles, onion, smash sauce · $11", id: "1568901346375-23c9450c58cd", tag: "Bestseller" },
        { t: "Hot Mess", s: "Pepper jack, jalapeños, chipotle mayo, crispy shallots · $13", id: "1572802419224-296b0aeee0d9", tag: "Spicy" },
        { t: "The Gardener", s: "Smashed mushroom & black bean patty, vegan cheese · $12", id: "1757834787931-ddd70f3379a5", tag: "Vegan" },
      ]} />
      <Steps id="process" h={{ a: "Ninety seconds", b: "a side" }} items={[["6 am", "Grind", "Brisket and chuck, 70/30, ground fresh every morning."], ["Order in", "Smash", "A 2 oz ball, smashed flat with a steel press on a 550° griddle."], ["90 sec", "Flip", "Edges lacy and crisp. American cheese goes on, lid goes over."], ["12 min", "Out", "On a toasted Slow Dough potato bun. In a box, with fries."]]} />
      <Story h={{ a: "Two brothers,", b: "one flat-top", sub: "Marcus and Dre Wallace started Stack & Smash from a food truck outside the Menil in 2019. The truck is retired; the flat-top came with them." }} img="1571091718767-18b5b1457add" img2="1568901346375-23c9450c58cd" stats={[["2019", "food truck"], ["550°", "flat-top"], [{ to: 1400 }, "burgers on a Saturday"]]} />
      <Team h={{ a: "Behind", b: "the griddle", cta: "Say hi to" }} items={[
        { n: "Marcus Wallace", r: "Co-founder · grill", y: "since 2019", k: "Smashes every burger on Friday nights. Will tell you about the beef blend.", id: "1771594836586-837aa05be563", x: ["On the grill", "Thu–Sat nights"] },
        { n: "Dre Wallace", r: "Co-founder · front", y: "since 2019", k: "Runs the counter and the late-night crowd.", id: "1747832512459-5566e6d0ee5a", x: ["Ask him about", "Hot Mess"] },
        { n: "Lupe Garza", r: "Kitchen manager", y: "since 2021", k: "Hand-cuts 200 lb of fries a day. Makes the smash sauce.", id: "1609371497456-3a55a205d5eb", x: ["Secret", "Smash sauce"] },
      ]} />
      <Gallery h={{ a: "Fresh off", b: "the flat-top" }} handle="@stackandsmash" ids={["1568901346375-23c9450c58cd", "1572802419224-296b0aeee0d9", "1757834787931-ddd70f3379a5", "1571091718767-18b5b1457add", "1568901346375-23c9450c58cd", "1572802419224-296b0aeee0d9", "1757834787931-ddd70f3379a5", "1571091718767-18b5b1457add"]} />
      <Reviews h={{ a: "Houston", b: "says" }} items={[
        ["The edges on the Double are like lace. Best smash burger in Houston.", "Houston Chronicle", "2025"],
        ["Built a 9-layer monster at 1 am. No regrets.", "Jordan T.", "Montrose"],
        ["The Gardener is the first veggie burger my husband finished.", "Ana P.", "Heights"],
        ["Ready in 12 minutes like it said. Every time.", "Kev R.", "Midtown"],
      ]} />
      <Faq h={{ a: "Quick", b: "answers" }} items={[
        ["Do you deliver?", "Through Uber Eats within 3 miles. Pickup is cheaper and hotter."],
        ["Is the beef halal?", "Not currently. The Gardener is vegan and cooked on a separate griddle."],
        ["Gluten-free?", "Lettuce wrap on any burger. Fries are fried in a dedicated fryer."],
        ["Can we book for a party?", "Groups of 10+ can reserve the back patio. Message us."],
      ]} />
      <Contact title={["Hungry?", "Come through."]} places={[["Find us", "1919 Westheimer Rd\nHouston, TX 77098"], ["Open", "Daily 11 am – 11 pm\nFri & Sat till 2 am"]]} fields={[["Name"], ["Phone", "tel"]]} select={["Pickup order", "Patio for 10+", "Catering"]} button="Send" done="We'll text when it's ready." legal="Stack & Smash LLC · (713) 529-0420" socials={["IG", "TT", "G"]} />
    </Pro>
  );
}
