"use client";
import { useEffect, useState } from "react";
import "@fontsource/jost/400.css";
import "@fontsource/jost/500.css";
import "@fontsource/jetbrains-mono/400.css";
import { motion } from "framer-motion";
import { Scene3D } from "../three";
import { glass } from "./fx";
import { Pro, Marquee, Sec, Heading, Plans, Steps, Team, Story, Reviews, Faq, Contact, Reveal, useT } from "./pro";
import { ease } from "./kit";

const T = {
  page: "#E6E6E4", paper: "#FAFAF8", ink: "#161616", mute: "#666", soft: "#EFEFEC", line: "rgba(22,22,22,.12)",
  a: "#161616", a2: "#D8F36A", dark: "#161616", hl: "#7E9A20", hf: '"Jost", system-ui, sans-serif', hw: 500, up: false, ls: "-0.03em", lh: 1,
  bf: '"Jost", system-ui, sans-serif', r: 20, star: "</>", btnDark: false,
  panel: "radial-gradient(ellipse at 90% 100%, rgba(216,243,106,.22), transparent 55%), #161616",
};
const mono = { fontFamily: '"JetBrains Mono", ui-monospace, monospace' };
const DEADLINES = [
  ["2027-01-31", "Self Assessment return & payment", "Online return for 2025/26, plus first payment on account. £100 penalty the day after."],
  ["2027-04-05", "End of the tax year", "Last day to use your ISA, pension and dividend allowances for 2026/27."],
  ["2027-04-06", "Making Tax Digital starts", "Quarterly updates for sole traders and landlords earning over £30,000."],
  ["2027-07-31", "Second payment on account", "Half of last year's bill, if you pay on account."],
];
function useNext() {
  const [now, setNow] = useState(null);
  useEffect(() => { setNow(Date.now()); const i = setInterval(() => setNow(Date.now()), 60000); return () => clearInterval(i); }, []);
  const next = DEADLINES.find(([d]) => new Date(d + "T23:59:00Z").getTime() > (now || 0)) || DEADLINES[0];
  const ms = now ? new Date(next[0] + "T23:59:00Z").getTime() - now : 0;
  return { now, next, days: Math.floor(ms / 864e5), hrs: Math.floor((ms % 864e5) / 36e5) };
}
function RibbonHero() {
  const T = useT(); const { now, next, days, hrs } = useNext();
  return (
    <section id="top" className="relative h-[100svh] min-h-[660px] overflow-hidden" style={{ background: "#8E8F8D" }}>
      <Scene3D kind="ribbons" colors={["#9C9D9B", "#C9CAC6"]} className="absolute inset-0" />
      <div className="absolute inset-0" style={{ background: "linear-gradient(90deg, rgba(60,60,60,.5), transparent 60%)" }} />
      <div className="relative flex h-full flex-col justify-center px-6 text-white sm:px-14">
        <motion.h1 initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, ease }} className="max-w-[860px] text-[13vw] font-medium leading-[1] tracking-[-0.03em] sm:text-[80px] lg:text-[96px]">Numbers meet calm.</motion.h1>
        <p className="mt-6 max-w-md text-[15px] leading-relaxed opacity-90" style={mono}>Fixed-fee accounting for freelancers, landlords and small companies. One accountant, by name, who answers within a day.</p>
        <a href="#book" className="mt-8 inline-flex items-center gap-3 self-start rounded-full py-1.5 pl-5 pr-1.5 text-[14px]" style={{ ...glass(true), ...mono }}>Get a fixed quote <span className="grid h-9 w-9 place-items-center rounded-full bg-white text-black">↗</span></a>
      </div>
      <div className="absolute bottom-0 right-0 px-5 py-4 sm:px-6" style={{ background: T.page, borderTopLeftRadius: 18 }}>
        <p className="text-[11px] uppercase tracking-[0.15em]" style={{ ...mono, color: T.mute }}>Next deadline</p>
        <p className="mt-1 text-[28px] font-medium leading-none">{now ? `${days}d ${hrs}h` : "—"}</p>
        <p className="mt-1 max-w-[220px] text-[13px]" style={{ color: T.mute }}>{next[1]}</p>
      </div>
    </section>
  );
}
function Dates() {
  const T = useT(); const { now, next, days } = useNext();
  return (
    <Sec id="dates" className="grid gap-12 lg:grid-cols-[1fr_1.4fr]">
      <Heading center={false} a="The dates" b="that matter" sub="We file early. Clients don't pay HMRC penalties — if one ever lands because of us, we pay it." />
      <ol>{DEADLINES.map(([d, t, x], i) => { const past = now && new Date(d + "T23:59:00Z").getTime() < now; const isNext = next[0] === d; return (
        <Reveal key={d} d={i * 0.05}><li className="grid grid-cols-[110px_1fr] gap-4 border-t py-6 sm:grid-cols-[150px_1fr_auto]" style={{ borderColor: T.line, opacity: past ? 0.4 : 1 }}>
          <span className="text-[14px]" style={mono}>{new Date(d).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}</span>
          <span><span className="block text-[20px] font-medium">{t}</span><span className="mt-1 block text-[15px]" style={{ color: T.mute }}>{x}</span></span>
          {isNext && <span className="col-start-2 self-start justify-self-start rounded-full px-3 py-1 text-[12px] sm:col-start-auto" style={{ background: T.a2, ...mono }}>{days} days left</span>}
        </li></Reveal>); })}</ol>
    </Sec>
  );
}
function TaxEstimate() {
  const T = useT(); const [profit, setProfit] = useState(48000);
  const pa = 12570, basic = Math.max(0, Math.min(profit, 50270) - pa), higher = Math.max(0, profit - 50270);
  const it = basic * 0.2 + higher * 0.4; const ni = Math.max(0, Math.min(profit, 50270) - pa) * 0.06 + higher * 0.02; const total = Math.round(it + ni);
  return (
    <section id="estimate" className="px-2 py-2 sm:px-3">
      <div className="grid gap-10 px-5 py-20 text-[#FAFAF8] sm:px-12 lg:grid-cols-2" style={{ background: T.panel, borderRadius: T.r + 10 }}>
        <div><Heading light center={false} a="Roughly what" b="you'll owe" sub="For sole traders in England, 2026/27. Move the slider to your expected profit." />
          <label className="mt-10 block text-[14px]" style={mono}>Profit after expenses: £{profit.toLocaleString()}<input type="range" min={10000} max={150000} step={1000} value={profit} onChange={(e) => setProfit(+e.target.value)} className="mt-3 w-full accent-[#D8F36A]" /></label>
          <p className="mt-6 text-[13px] opacity-60">An estimate only. Personal allowance tapers above £100k; we work out the real figure in your return.</p>
        </div>
        <div className="grid content-end gap-2">{[["Income tax", it], ["Class 4 National Insurance", ni]].map(([l, v]) => <div key={l} className="flex justify-between border-b py-4" style={{ borderColor: "rgba(250,250,248,.15)" }}><span className="opacity-75">{l}</span><span style={mono}>£{Math.round(v).toLocaleString()}</span></div>)}
          <p className="mt-6"><span className="text-[13px] opacity-60" style={mono}>Set aside about</span><br /><span className="text-[80px] font-medium leading-none tracking-[-0.04em]" style={{ color: T.a2 }}>£{total.toLocaleString()}</span></p>
          <p className="text-[14px] opacity-70">That&rsquo;s £{Math.round(total / 12).toLocaleString()} a month into a separate account.</p>
        </div>
      </div>
    </section>
  );
}

export default function Accounting({ site }) {
  return (
    <Pro theme={T} site={site} brand="Ledgerly" logo={<span style={mono} className="font-bold">&lt;/L&gt;</span>} nav={[["Dates", "#dates"], ["Tax estimate", "#estimate"], ["Plans", "#pricing"], ["People", "#team"]]} cta="Contact">
      <RibbonHero />
      <Marquee items={["Self Assessment", "Making Tax Digital", "Corporation tax", "VAT", "Payroll", "Landlords", "Freelancers"]} />
      <Dates />
      <TaxEstimate />
      <Plans h={{ a: "One fee, every month.", b: "No surprises.", sub: "Cancel with a month's notice; we hand over everything, tidied." }} items={[
        { n: "Sole trader", p: "£45", per: "/mo + VAT", d: "Freelancers and the self-employed.", f: ["Self Assessment", "Bookkeeping app included", "MTD quarterly updates"], cta: "Choose sole trader" },
        { n: "Limited company", p: "£145", per: "/mo + VAT", d: "Directors of small companies.", f: ["Accounts & corporation tax", "Payroll for 2, VAT returns", "Your director's tax return"], hot: true, cta: "Choose limited company" },
        { n: "Landlord", p: "£35", per: "/mo + VAT", d: "One to five properties.", f: ["Rental accounts", "Self Assessment", "MTD for property income"], cta: "Choose landlord" },
      ]} />
      <Steps h={{ a: "Switching takes", b: "a fortnight" }} items={[["Day 1", "Fixed quote", "Tell us what you do. The price is in writing the same day."], ["Week 1", "We collect", "We ask your old accountant for everything. No awkward call."], ["Week 2", "App set up", "Bank feeds connected, receipts by photo."], ["Ongoing", "One person", "Your accountant, by name, replies within a working day."]]} />
      <Team h={{ a: "Accountants", b: "with names", cta: "Ask" }} items={[
        { n: "Hannah Price", r: "Founder · ACA", y: "ex-PwC", k: "Limited companies and directors. Explains dividends in one sentence.", id: "1585240975858-7264fd020798", x: ["Clients", "86"] },
        { n: "Ravi Desai", r: "Chartered tax adviser", y: "CTA", k: "Landlords, property and the awkward HMRC letters.", id: "1600878459138-e1123b37cb30", x: ["Clients", "112"] },
        { n: "Sophie Clarke", r: "Accountant · ACCA", y: "7 years", k: "Freelancers and creatives. Making Tax Digital lead.", id: "1764971591006-b6eb67a8f0cb", x: ["Clients", "140"] },
      ]} />
      <Story h={{ a: "We pay the", b: "penalty, not you", sub: "In nine years we've filed 4,800 returns. Twice something was late because of us. Twice we paid the fine." }} img="1606836591695-4d58a73eba1e" img2="1517048676732-d65bc937f952" stats={[["4,800", "returns filed"], ["2", "late — our fault, our bill"], ["1 day", "reply time"]]} />
      <Reviews h={{ a: "Clients who", b: "sleep better" }} items={[
        ["Sophie answered a panicked January message within an hour.", "Lucy M.", "illustrator"],
        ["Fixed fee means I actually ask questions now.", "Jonah K.", "developer, Ltd"],
        ["Ravi got an HMRC enquiry closed in two letters.", "Amir S.", "landlord, 4 flats"],
        ["£145 a month and I haven't thought about tax since.", "Ellie R.", "design studio"],
      ]} />
      <Faq h={{ a: "Questions", b: "about tax" }} items={[
        ["Do you do Making Tax Digital?", "Yes. Every sole trader and landlord plan includes the quarterly updates and the software."],
        ["Can I switch mid-year?", "Any time. We pick up from wherever your old accountant left off."],
        ["What if HMRC writes to me?", "Forward it. We reply on your behalf, included in the fee."],
        ["Are you regulated?", "Yes — ICAEW-registered firm, with professional indemnity insurance."],
      ]} />
      <Contact title={["Get a fixed", "quote today"]} places={[["Office", "12 Hatton Garden\nLondon EC1N 8AN"], ["Write", "hello@ledgerly.co.uk\nReplies within a day"]]} fields={[["Name"], ["Email", "email"]]} select={["Sole trader", "Limited company", "Landlord", "Not sure"]} button="Get my quote" done="Your quote will be in your inbox today." legal="Ledgerly Accountants Ltd · ICAEW registered" socials={["in", "X", "G"]} />
    </Pro>
  );
}
