"use client";
import { useEffect, useState } from "react";
import "@fontsource-variable/outfit";
import { img } from "../../work/data/photos";
import { In, ease } from "./kit";
import { glass, Float } from "./fx";
import { motion } from "framer-motion";
import { Pro, Marquee, Sec, Heading, Services, Story, Steps, Team, Plans, Prices, Bento, Cards, Gallery, Reviews, Faq, Contact } from "./pro";

const C = { olive: "#6F6A3E", olive2: "#8A8453", cream: "#F3EEE2", ink: "#26241A", mustard: "#D9A93B" };
const BAKES = [["Croissant", 7, "$4.50"], ["Pain au chocolat", 7.5, "$5"], ["Sourdough country loaf", 9, "$11"], ["Cardamom buns", 10.5, "$5.50"], ["Focaccia", 12, "$7"], ["Rye & seeds", 14, "$10"], ["Cookies, second batch", 15.5, "$3.75"]];

const T = { r: 22, frame: false, page: "#E9E2D0", paper: "#F3EEE2", ink: "#26241A", mute: "#77735E", soft: "#FFFCF4", line: "rgba(38,36,26,.13)", a: "#6F6A3E", a2: "#D9A93B", dark: "#26241A", hf: '"Outfit Variable", system-ui, sans-serif', hw: 700, up: false, ls: "-0.04em", lh: 0.95, bf: '"Outfit Variable", system-ui, sans-serif', navDark: true, panel: "radial-gradient(ellipse at 85% 0%, rgba(217,169,59,.35), transparent 55%), #6F6A3E" };

function Top() {
  const [h, setH] = useState(null);
  useEffect(() => { const f = () => { const d = new Date(new Date().toLocaleString("en-US", { timeZone: "America/New_York" })); setH(d.getHours() + d.getMinutes() / 60); }; f(); const i = setInterval(f, 60000); return () => clearInterval(i); }, []);
  const fmt = (x) => `${Math.floor(x) > 12 ? Math.floor(x) - 12 : Math.floor(x)}:${x % 1 ? "30" : "00"} ${x >= 12 ? "pm" : "am"}`;
return (
<> (
    <div className=" p-3 sm:p-6" style={{ background: C.mustard, fontFamily: '"Outfit Variable", system-ui, sans-serif', color: C.ink }}>
      <div className="mx-auto max-w-[1300px] overflow-hidden rounded-[28px]" style={{ background: C.cream }}>
        <header className="flex items-center justify-between px-5 py-4 text-[14px] sm:px-8"><nav className="flex gap-2"><a href="#top" className="rounded-full px-4 py-1.5 text-white" style={{ background: C.ink }}>Home</a><a href="#oven" className="hidden px-3 py-1.5 sm:inline">Today</a></nav><a href="#top" className="text-[22px] font-semibold tracking-tight">crumb & co.</a><a href="#visit" className="rounded-full px-4 py-1.5 shadow-sm" style={{ background: "#fff" }}>Pre-order</a></header>
        <section id="top" className="relative mx-3 mb-3 overflow-hidden rounded-[24px] px-5 pb-8 pt-10 text-white sm:mx-5 sm:px-10" style={{ background: `radial-gradient(ellipse at 50% 40%, ${C.olive2}, ${C.olive} 70%)` }}>
          <div className="relative grid min-h-[520px] items-center lg:grid-cols-[1fr_1.2fr_1fr]">
            <div className="relative z-10 order-2 lg:order-1">
              <motion.p initial={{ x: -60, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ duration: 1, ease }} className="text-[34vw] font-extrabold leading-[0.8] tracking-[-0.06em] lg:text-[200px]">cr</motion.p>
              <p className="mt-6 max-w-xs text-[15px] opacity-90">Viennoiserie and slow sourdough from a 1920s storefront in Carroll Gardens. Butter from Vermont, flour milled upstate.</p>
              <a href="#oven" className="mt-6 inline-flex items-center gap-3 rounded-full bg-white px-5 py-3 text-[14px]" style={{ color: C.ink }}>What&rsquo;s out of the oven →</a>
            </div>
            <div className="relative order-1 mx-auto w-[80%] lg:order-2 lg:w-full">
              <p className="absolute -top-2 left-1/2 z-10 -translate-x-1/2 text-[22px]">bakery.</p>
              <Float amp={10} dur={7}><img src={img("1683771419613-0a608d8f5cf6", 1000)} alt="Croissants on the cooling rack" className="mx-auto aspect-square w-full rounded-full object-cover shadow-[0_50px_60px_-30px_rgba(0,0,0,.6)]" /></Float>
              <span className="absolute left-[18%] top-[38%] grid h-7 w-7 place-items-center rounded-full text-[16px]" style={glass(true)}>+</span>
              <span className="absolute right-[20%] top-[58%] rounded-[12px] px-3 py-2 text-[12px]" style={glass(true)}>81 layers of butter</span>
              <p className="mt-3 text-center text-[13px] opacity-80">Since 2014</p>
            </div>
            <div className="relative z-10 order-3 text-right">
              <motion.p initial={{ x: 60, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ duration: 1, ease }} className="text-[34vw] font-extrabold leading-[0.8] tracking-[-0.06em] lg:text-[200px]">umb</motion.p>
              <div className="ml-auto mt-8 max-w-[260px] rounded-[20px] p-5 text-left" style={{ background: "#fff", color: C.ink }}><p className="font-semibold">Ordering for an office?</p><p className="mt-1 text-[13px] opacity-70">Boxes of 12 from $48, delivered by 8 am in Brooklyn and Lower Manhattan.</p><a href="#visit" className="mt-4 flex items-center justify-between rounded-full px-4 py-2.5 text-[14px] shadow" style={{ background: C.cream }}>Plan an order <span>→</span></a></div>
            </div>
          </div>
        </section>

        {/* oven board — signature */}
        <section id="oven" className="px-5 py-20 sm:px-10">
          <In><h2 className="text-[44px] font-semibold tracking-[-0.03em] sm:text-[60px]">Out of the oven today</h2></In>
          <p className="mt-2 text-[15px] opacity-70">Times are Brooklyn time. The board updates itself.</p>
          <ol className="mt-10">{BAKES.map(([n, t, p]) => { const out = h !== null && h >= t; const soon = h !== null && !out && t - h <= 1; return (
            <li key={n} className="grid grid-cols-[90px_1fr_auto] items-center gap-4 border-t py-5 sm:grid-cols-[120px_1fr_140px_auto]" style={{ borderColor: "rgba(38,36,26,.12)" }}>
              <span className="text-[15px] tabular-nums opacity-70">{fmt(t)}</span><span className="text-[22px] font-medium sm:text-[28px]">{n}</span>
              <span className="hidden text-[14px] sm:block">{p}</span>
              <span className="rounded-full px-3 py-1 text-[12px] font-medium" style={out ? { background: C.olive, color: "#fff" } : soon ? { background: C.mustard } : { background: "rgba(38,36,26,.08)" }}>{out ? "Warm now" : soon ? "Soon" : "Later"}</span>
            </li>); })}</ol>
        </section>
</div>
</div></>
  );
}

export default function Bakery({ site }) {
  return (
    <Pro theme={T} site={site} nav={false}>
      <Top />

      <Marquee items={["Sourdough", "Cardamom buns", "Croissants", "Rye", "Seasonal tarts", "Coffee from Ember"]} />
      <Prices h={{ a: "On the", b: "counter" }} note="Sourdough sells out by 11 on Saturdays — pre-order the night before." tabs={{
        Bread: [["Country sourdough", "$9"], ["Seeded rye", "$10"], ["Baguette", "$4.50"], ["Focaccia slab", "$7"]],
        Pastry: [["Butter croissant", "$4.75"], ["Cardamom bun", "$5"], ["Pain au chocolat", "$5.25"], ["Seasonal tart", "$6.50"]],
        Coffee: [["Espresso", "$3.50"], ["Flat white", "$5"], ["Drip, refills free", "$3.75"]],
      }} />
      <Story h={{ a: "Flour, water,", b: "salt, time", sub: "Our sourdough ferments for 36 hours. The starter is from 2014 and has a name: Gus." }} img="1683771419613-0a608d8f5cf6" img2="1579005007697-75b2fe2c88e7" points={[["Organic flour from upstate", "Farmer Ground, Trumansburg NY."], ["Baked twice a day", "6 am and 1 pm. Warm loaves after lunch."], ["Nothing goes in the bin", "Day-olds go to the Greenpoint pantry at 7 pm."]]} stats={[["36 h", "ferment"], ["2014", "Gus the starter"], [{ to: 400 }, "loaves a day"]]} />
      <Steps h={{ a: "A day", b: "at the bakery" }} items={[["3:30 am", "Shape", "Loaves out of the fridge, shaped, onto the peel."], ["6:00 am", "First bake", "Doors open at 7 with everything still warm."], ["1:00 pm", "Second bake", "Afternoon loaves and a second batch of buns."], ["7:00 pm", "Give away", "What's left goes to the pantry on Nassau Ave."]]} />
      <Team h={{ a: "The", b: "bakers", cta: "Say hi to" }} items={[
        { n: "Elsa Lindgren", r: "Founder · baker", y: "Swedish", k: "Brought her grandmother's cardamom bun recipe from Gothenburg.", id: "1780733058439-b8952315e59c", x: ["Bakes", "3:30 am"] },
        { n: "Marco Diaz", r: "Head of bread", y: "since 2016", k: "Gus's caretaker. Feeds the starter twice a day.", id: "1761095596591-a56b0296c190", x: ["Ask about", "Rye"] },
        { n: "June Park", r: "Pastry", y: "since 2020", k: "Laminates 40 kg of croissant dough a day.", id: "1764971591006-b6eb67a8f0cb", x: ["Seasonal", "Plum tart"] },
      ]} />
      <Gallery h={{ a: "This", b: "morning" }} handle="@crumbandco" ids={["1683771419613-0a608d8f5cf6", "1579005007697-75b2fe2c88e7", "1675005881989-9455fd3780c6", "1683771419613-0a608d8f5cf6", "1579005007697-75b2fe2c88e7", "1675005881989-9455fd3780c6", "1511537190424-bbbab87ac5eb", "1561986810-4f3ba2f46ceb"]} />
      <Reviews h={{ a: "Greenpoint", b: "regulars" }} items={[
        ["The cardamom bun is the best thing in Brooklyn under $5.", "Eater NY", "2025"],
        ["I pre-order the sourdough every Friday night. Worth planning around.", "Dana R.", "Greenpoint"],
        ["They give the day-olds to the pantry. Love this place.", "Matt S.", "Williamsburg"],
        ["Warm loaves at 1 pm. Dangerous knowledge.", "Ines L.", "Greenpoint"],
      ]} />
      <Faq h={{ a: "Bakery", b: "questions" }} items={[
        ["Can I pre-order?", "Yes, until 8 pm the night before. Pick up any time before noon."],
        ["Do you have gluten-free?", "Not safely — there's flour in the air. We do a flourless chocolate cake."],
        ["Do you do wholesale?", "For six cafés in Brooklyn. Message us about the waitlist."],
        ["Dogs allowed?", "On the bench outside, with a water bowl."],
      ]} />
      <Contact title={["Pre-order", "tomorrow's loaf"]} places={[["Bakery", "180 Franklin St\nBrooklyn, NY 11222"], ["Open", "Wed–Sun 7–3"]]} fields={[["Name"], ["Phone", "tel"]]} select={["Country sourdough", "Seeded rye", "6 cardamom buns", "Croissant box"]} button="Pre-order" done="Your order will be on the shelf with your name." legal="Crumb & Co. Bakery LLC" socials={["IG", "G", "YP"]} />
    </Pro>
  );
}
