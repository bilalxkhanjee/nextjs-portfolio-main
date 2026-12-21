"use client";
import { useMemo, useState } from "react";
import "@fontsource/dm-serif-display/400.css";
import "@fontsource/dm-serif-display/400-italic.css";
import "@fontsource/work-sans/400.css";
import "@fontsource/work-sans/500.css";
import { motion } from "framer-motion";
import { Pro, Hero, Marquee, Sec, Heading, Prices, Steps, Story, Team, Gallery, Reviews, Faq, Contact, useT, heading } from "./pro";

const T = {
  page: "#E9DCC6", paper: "#F6EFE3", ink: "#231B17", mute: "#7E6E63", soft: "#EFE4D2", line: "rgba(35,27,23,.14)",
  a: "#C7372A", a2: "#E2B272", a3: "#9E2A22", dark: "#231B17", hl: "#C7372A", em: true,
  hf: '"DM Serif Display", Georgia, serif', hw: 400, up: false, ls: "-0.02em", lh: 0.92, bf: '"Work Sans", system-ui, sans-serif',
  r: 26, navDark: true, kicker: "North Park, San Diego · wood-fired since 2017", star: "●", logoF: '"DM Serif Display", Georgia, serif',
  panel: "radial-gradient(ellipse at 85% 110%, rgba(199,55,42,.55), transparent 55%), #231B17",
};
const TOPS = [
  { k: "basil", t: "Basil", p: 0, col: "#3E7A47", shape: "leaf" }, { k: "mozz", t: "Fior di latte", p: 0, col: "#FBF7EE", shape: "blob" },
  { k: "pep", t: "Calabrian salami", p: 4, col: "#9E2A22", shape: "disc" }, { k: "mush", t: "Wild mushrooms", p: 3, col: "#9A7A5A", shape: "blob" },
  { k: "olive", t: "Castelvetrano olives", p: 2, col: "#6E7D3A", shape: "dot" }, { k: "honey", t: "Hot honey", p: 2, col: "#E3A23A", shape: "drizzle" },
];
const spots = (seed, n, half) => Array.from({ length: n }).map((_, i) => {
  const a = ((seed * 37 + i * 97) % 360) * (Math.PI / 180); const r = 18 + ((seed * 13 + i * 53) % 62);
  let x = 100 + Math.cos(a) * r, y = 100 + Math.sin(a) * r; if (half === "L" && x > 100) x = 200 - x; if (half === "R" && x < 100) x = 200 - x;
  return [x, y, (i * 47) % 360];
});

function Builder() {
  const T = useT(); const [left, setLeft] = useState(["mozz", "basil"]); const [right, setRight] = useState(["mozz", "pep", "honey"]); const [side, setSide] = useState("R");
  const cur = side === "L" ? left : right; const set = side === "L" ? setLeft : setRight;
  const price = 16 + [...new Set([...left, ...right])].reduce((s, k) => s + TOPS.find((t) => t.k === k).p, 0);
  const layers = useMemo(() => ({ L: left, R: right }), [left, right]);
  return (
    <section id="build" className="px-2 py-2 sm:px-3">
      <div className="grid items-center gap-12 px-5 py-20 text-[#F6EFE3] sm:px-12 lg:grid-cols-2" style={{ background: T.panel, borderRadius: T.r + 10 }}>
        <div className="relative mx-auto w-full max-w-[480px]">
          <motion.svg viewBox="0 0 200 200" className="w-full drop-shadow-[0_30px_40px_rgba(0,0,0,.5)]" role="img" aria-label="Your pizza" animate={{ rotate: side === "L" ? -6 : 6 }} transition={{ type: "spring", stiffness: 80 }}>
            <circle cx="100" cy="100" r="96" fill="#E2B272" /><circle cx="100" cy="100" r="96" fill="none" stroke="#B9813F" strokeWidth="3" strokeDasharray="2 7" /><circle cx="100" cy="100" r="84" fill="#C9432F" />
            <line x1="100" y1="10" x2="100" y2="190" stroke="#231B17" strokeOpacity=".25" strokeDasharray="3 4" />
            {["L", "R"].map((h) => layers[h].map((k, li) => { const tp = TOPS.find((t) => t.k === k); return spots(li + (h === "L" ? 3 : 7) + k.length, tp.shape === "drizzle" ? 4 : tp.shape === "blob" ? 7 : 9, h).map(([x, y, rot], i) => (
              <motion.g key={`${h}${k}${i}`} initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: "spring", stiffness: 260, damping: 16, delay: i * 0.02 }} style={{ originX: `${x}px`, originY: `${y}px` }}>
                {tp.shape === "disc" && <circle cx={x} cy={y} r="8" fill={tp.col} />}
                {tp.shape === "blob" && <ellipse cx={x} cy={y} rx="9" ry="7" fill={tp.col} transform={`rotate(${rot} ${x} ${y})`} />}
                {tp.shape === "dot" && <circle cx={x} cy={y} r="3.5" fill={tp.col} />}
                {tp.shape === "leaf" && <path d={`M${x - 6} ${y} Q ${x} ${y - 7} ${x + 6} ${y} Q ${x} ${y + 7} ${x - 6} ${y}Z`} fill={tp.col} transform={`rotate(${rot} ${x} ${y})`} />}
                {tp.shape === "drizzle" && <path d={`M${x - 16} ${y} q 8 -8 16 0 t 16 0`} fill="none" stroke={tp.col} strokeWidth="2.5" strokeLinecap="round" />}
              </motion.g>)); }))}
          </motion.svg>
        </div>
        <div>
          <Heading light center={false} kicker="Build a pie" a="Half and half?" b="Of course." sub="Pick a side, add toppings, watch them land. Price updates as you go." />
          <div className="mt-8 inline-flex p-1" style={{ background: "rgba(255,255,255,.08)", borderRadius: 999 }}>{[["L", "Left half"], ["R", "Right half"]].map(([k, l]) => <button key={k} type="button" onClick={() => setSide(k)} className="px-5 py-2 text-[14px]" style={{ borderRadius: 999, ...(side === k ? { background: "#F6EFE3", color: T.ink } : {}) }}>{l}</button>)}</div>
          <div className="mt-6 grid grid-cols-2 gap-2">{TOPS.map((t) => { const on = cur.includes(t.k); return (
            <button key={t.k} type="button" onClick={() => set(on ? cur.filter((x) => x !== t.k) : [...cur, t.k])} className="flex items-center justify-between px-4 py-3 text-left text-[15px] transition" style={{ borderRadius: 14, ...(on ? { background: "#F6EFE3", color: T.ink } : { background: "rgba(255,255,255,.07)", border: "1px solid rgba(255,255,255,.12)" }) }}>
              <span className="flex items-center gap-2"><span className="h-3 w-3 rounded-full" style={{ background: t.col }} />{t.t}</span><span className="text-[13px] opacity-70">{t.p ? `+$${t.p}` : "free"}</span>
            </button>); })}</div>
          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t pt-6" style={{ borderColor: "rgba(246,239,227,.2)" }}>
            <p><span className="text-[52px] leading-none" style={{ fontFamily: T.hf }}>${price}</span><span className="ml-2 text-[14px] opacity-70">12-inch, ready in 15 min</span></p>
            <a href="#book" className="px-7 py-3.5 text-[15px] font-medium text-white" style={{ background: T.a, borderRadius: 999 }}>Add to pickup order</a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Pizza({ site }) {
  return (
    <Pro theme={T} site={site} brand={<span style={{ color: "#C7372A" }}>Forno Rosso</span>} nav={[["Build a pie", "#build"], ["Menu", "#prices"], ["The dough", "#process"], ["Visit", "#book"]]} cta="Order pickup">
      <Hero v="split" title={["48 hours of dough,", "90 seconds", "of fire."]} img="1513104890138-7c749659a591" img2="1604382354936-07c5d9983bd3"
        sub="Neapolitan-ish pizza from an oven we drove down from Naples in pieces. Caputo flour, Fallbrook tomatoes, mozzarella pulled every morning."
        ctas={[["Build a pie", "#build"], ["See the menu", "#prices"]]}
        stats={[["48 hr", "cold-fermented dough"], ["905 °F", "oak-fired oven"], [{ to: 90, s: " s" }, "in the fire"]]}
        chips={[["🔥", "Oven at 905 °F", "right now"], ["⏱", "Pickup in 15 min", "order online"]]} />
      <Marquee items={["Margherita", "Diavola", "Funghi Bianca", "Hot Honey", "Marinara", "Delicata squash", "Caputo 00"]} />
      <Builder />
      <Prices h={{ a: "The usual", b: "suspects", sub: "12-inch pies. Every one can go half and half." }} note="Vegan cheese +$2 · gluten-free base isn't possible in a wood oven, sorry" tabs={{
        Red: [["Margherita", "$16", "San Marzano-style tomato, fior di latte, basil, olive oil"], ["Diavola", "$19", "Calabrian salami, chilli, smoked mozzarella"], ["The Hot Honey", "$21", "Salami, mozzarella, Mike's hot honey, pecorino"], ["Marinara", "$13", "Tomato, garlic, oregano. Vegan, and our favourite"]],
        White: [["Funghi Bianca", "$20", "Wild mushrooms, garlic cream, thyme"], ["Seasonal", "$22", "December: delicata squash, sage, brown butter"], ["Quattro", "$21", "Four cheeses, walnuts, honey"]],
        Small: [["Garlic knots", "$7"], ["Little gem salad", "$11", "anchovy dressing"], ["Soft serve", "$6", "olive oil & sea salt"]],
      }} />
      <Steps id="process" h={{ a: "Why the dough", b: "takes two days" }} items={[["Day 1, 6 am", "Mix", "Caputo 00, water, sea salt and a pinch of yeast. That's it."], ["Day 1–2", "Cold rest", "48 hours at 38 °F. Slow fermentation is where the flavour comes from."], ["Day 2, 4 pm", "Ball", "Hand-balled, 260 g each, rested again before service."], ["90 seconds", "Fire", "Into the oak-fired oven at 905 °F. Leopard spots on the crust."]]} />
      <Story h={{ a: "An oven from", b: "Naples, in pieces", sub: "Marco and Giulia shipped a Stefano Ferrara oven in 14 crates and rebuilt it brick by brick on 30th Street." }} img="1769521140317-5c6dcd1266e7" img2="1604382354936-07c5d9983bd3" points={[["Mozzarella pulled daily", "Every morning at 9, from Sonoma curd."], ["Tomatoes from Fallbrook", "One farm, 45 minutes north. Canned by us in August."], ["Oak, not gas", "Seasoned almond and oak from Ramona."]]} stats={[["14", "crates"], ["2017", "first fire"], [{ to: 310 }, "pies a night"]]} />
      <Team h={{ a: "At the", b: "oven", cta: "Say hi to" }} items={[
        { n: "Marco Bellini", r: "Pizzaiolo, owner", y: "from Naples", k: "Third-generation pizzaiolo. Shapes every pie on Friday nights himself.", id: "1769955821416-9273532bb148", x: ["On the oven", "Thu–Sun"] },
        { n: "Giulia Bellini", r: "Owner, front of house", y: "ex-sommelier", k: "Picked the natural wines. Ask her what goes with hot honey.", id: "1494790108377-be9c29b29330", x: ["Ask about", "Orange wine"] },
        { n: "Andrés Soto", r: "Dough", y: "since 2018", k: "Mixes 310 dough balls a day, at 6 am, every day.", id: "1761095596591-a56b0296c190", x: ["Shift", "6 am – 2 pm"] },
      ]} />
      <Gallery h={{ a: "Out of the", b: "oven" }} handle="@fornorosso" ids={["1513104890138-7c749659a591", "1604382354936-07c5d9983bd3", "1769521140317-5c6dcd1266e7", "1513104890138-7c749659a591", "1604382354936-07c5d9983bd3", "1769521140317-5c6dcd1266e7", "1414235077428-338989a2e8c0", "1579027989536-b7b1f875659b"]} />
      <Reviews h={{ a: "North Park", b: "says" }} items={[
        ["The crust is the best I've had outside Naples. I've been to Naples.", "Elena R.", "Hillcrest"],
        ["Half Margherita, half hot honey. Every Friday since 2019.", "Josh & Mia", "North Park"],
        ["The Marinara is vegan and somehow the best thing on the menu.", "Priya V.", "South Park"],
        ["Ordered at 6:02, picked up at 6:17. Exactly.", "Tom B.", "University Heights"],
      ]} />
      <Faq h={{ a: "Quick", b: "answers" }} items={[
        ["Do you take reservations?", "For 6 or more, yes. Otherwise walk in, or order pickup online."],
        ["Is there a gluten-free option?", "Sadly no — flour is everywhere in a wood-fired kitchen, so we can't promise it's safe."],
        ["Can I get delivery?", "Pickup only. Pizza this thin goes soggy in a delivery bag."],
        ["Do you have vegan pies?", "The Marinara is vegan as it is. Any pie can have vegan cheese for $2."],
      ]} />
      <Contact title={["Come hungry,", "leave happy"]} places={[["Find us", "3016 30th Street\nNorth Park, San Diego 92104"], ["Open", "Tue–Sun 4–10 pm\nFri & Sat till 11"]]} fields={[["Name"], ["Mobile", "tel"]]} select={["Pickup order", "Table for 6+", "Private party"]} button="Send" done="We'll text you when it's out of the oven." legal="Forno Rosso LLC © 2026" socials={["IG", "YP", "G"]} />
    </Pro>
  );
}
