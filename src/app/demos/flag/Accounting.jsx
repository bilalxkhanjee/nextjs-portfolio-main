"use client";
import { useEffect, useState } from "react";
import "@fontsource/jost/400.css";
import "@fontsource/jost/500.css";
import "@fontsource/jetbrains-mono/400.css";
import { In, BackPill, ease } from "./kit";
import { Scene3D } from "../three";
import { glass } from "./fx";
import { motion, AnimatePresence } from "framer-motion";

const C = { bg: "#E6E6E4", panel: "#8E8F8D", ink: "#161616", mute: "#666", white: "#FAFAF8", lime: "#D8F36A", line: "rgba(22,22,22,.12)" };
const mono = { fontFamily: '"JetBrains Mono", ui-monospace, monospace' };

const DEADLINES = [
  ["2027-01-31", "Self Assessment return & payment", "Online return for 2025/26, plus first payment on account. £100 penalty the day after."],
  ["2027-04-05", "End of the tax year", "Last day to use your ISA, pension and dividend allowances for 2026/27."],
  ["2027-04-06", "Making Tax Digital starts", "Quarterly updates for sole traders and landlords earning over £30,000."],
  ["2027-07-31", "Second payment on account", "Half of last year's bill, if you pay on account."],
];
const PLANS = [["Sole trader", "£45", "Self Assessment, bookkeeping app, MTD quarterly updates"], ["Limited company", "£145", "Accounts, corporation tax, payroll for 2, VAT, director's tax return"], ["Landlord", "£35", "Rental accounts, Self Assessment, MTD for property income"]];

export default function Accounting({ site }) {
  const [now, setNow] = useState(null);
  const [plan, setPlan] = useState(1);
  useEffect(() => { setNow(Date.now()); const i = setInterval(() => setNow(Date.now()), 60000); return () => clearInterval(i); }, []);
  const next = DEADLINES.find(([d]) => new Date(d + "T23:59:00Z").getTime() > (now || 0)) || DEADLINES[0];
  const ms = now ? new Date(next[0] + "T23:59:00Z").getTime() - now : 0;
  const days = Math.floor(ms / 864e5), hrs = Math.floor((ms % 864e5) / 36e5);
  return (
    <div className="min-h-screen p-2 sm:p-3" style={{ background: C.bg, color: C.ink, fontFamily: '"Jost", system-ui, sans-serif' }}>
      {/* hero panel */}
      <section id="top" className="relative h-[94svh] min-h-[620px] overflow-hidden rounded-[20px]" style={{ background: C.panel }}>
        <Scene3D kind="ribbons" colors={["#9C9D9B", "#C9CAC6"]} className="absolute inset-0" />
        <div className="absolute inset-0" style={{ background: "linear-gradient(90deg, rgba(60,60,60,.45), transparent 60%)" }} />
        <div className="absolute left-0 top-0 flex items-center gap-6 rounded-br-[18px] px-5 py-3 text-[14px]" style={{ background: C.bg, ...mono }}>
          <a href="#top" className="text-[18px] font-bold">&lt;/L&gt;</a><a href="#plans">Plans</a><a href="#dates">Dates</a><a href="#talk">Contact</a>
        </div>
        <div className="relative flex h-full flex-col justify-center px-6 text-white sm:px-14">
          <In><h1 className="max-w-[820px] text-[12vw] font-medium leading-[1] tracking-[-0.03em] sm:text-[72px] lg:text-[88px]">Numbers meet calm.</h1></In>
          <In d={0.1}><p className="mt-6 max-w-md text-[15px] leading-relaxed opacity-90" style={mono}>Fixed-fee accounting for freelancers, landlords and small companies.<br />One accountant, by name, who answers within a day.</p></In>
          <In d={0.18}><a href="#talk" className="mt-8 inline-flex items-center gap-3 self-start rounded-full py-1.5 pl-5 pr-1.5 text-[14px]" style={{ ...glass(true), ...mono }}>Contact <span className="grid h-9 w-9 place-items-center rounded-full bg-white text-black">↗</span></a></In>
        </div>
        <div className="absolute bottom-0 right-0 rounded-tl-[18px] px-5 py-4 sm:px-6" style={{ background: C.bg }}>
          <p className="text-[11px] uppercase tracking-[0.15em]" style={{ ...mono, color: C.mute }}>Next deadline</p>
          <p className="mt-1 text-[26px] font-medium leading-none">{now ? `${days}d ${hrs}h` : "—"}</p>
          <p className="mt-1 max-w-[220px] text-[13px]" style={{ color: C.mute }}>{next[1]}</p>
        </div>
      </section>

      {/* dates — signature */}
      <section id="dates" className="mx-auto max-w-[1300px] px-3 py-24 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <In><h2 className="text-[44px] font-medium leading-[1] tracking-[-0.02em] sm:text-[60px]">The dates that matter</h2></In>
            <p className="mt-5 max-w-sm text-[16px]" style={{ color: C.mute }}>We file early. Clients don&rsquo;t pay HMRC penalties — if one ever lands because of us, we pay it.</p>
          </div>
          <ol>
            {DEADLINES.map(([d, t, x], i) => {
              const past = now && new Date(d + "T23:59:00Z").getTime() < now; const isNext = next[0] === d;
              return (
                <In key={d} d={i * 0.05}><li className="grid grid-cols-[110px_1fr] gap-4 border-t py-6 sm:grid-cols-[150px_1fr_auto]" style={{ borderColor: C.line, opacity: past ? 0.4 : 1 }}>
                  <span className="text-[14px]" style={mono}>{new Date(d).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}</span>
                  <span><span className="block text-[20px] font-medium">{t}</span><span className="mt-1 block text-[15px]" style={{ color: C.mute }}>{x}</span></span>
                  {isNext && <span className="col-start-2 self-start justify-self-start rounded-full px-3 py-1 text-[12px] sm:col-start-auto" style={{ background: C.lime, ...mono }}>{days} days left</span>}
                </li></In>
              );
            })}
          </ol>
        </div>
      </section>

      {/* plans */}
      <section id="plans" className="rounded-[20px] px-5 py-20 sm:px-12" style={{ background: C.ink, color: C.white }}>
        <div className="mx-auto max-w-[1200px]">
          <In><h2 className="text-[44px] font-medium leading-[1] tracking-[-0.02em] sm:text-[60px]">One fee, every month. No surprises.</h2></In>
          <div className="mt-10 flex flex-wrap gap-2">{PLANS.map(([n], i) => <button key={n} type="button" onClick={() => setPlan(i)} className="rounded-full border px-5 py-2.5 text-[14px]" style={plan === i ? { background: C.lime, color: C.ink, borderColor: C.lime } : { borderColor: "rgba(250,250,248,.2)" }}>{n}</button>)}</div>
          <AnimatePresence mode="wait">
            <motion.div key={plan} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.35, ease }} className="mt-10 grid gap-8 md:grid-cols-[auto_1fr] md:items-end">
              <p className="text-[96px] font-medium leading-[0.85] tracking-[-0.04em] sm:text-[140px]">{PLANS[plan][1]}<span className="text-[20px] tracking-normal opacity-60">/mo + VAT</span></p>
              <p className="max-w-md pb-3 text-[17px] leading-relaxed opacity-80">{PLANS[plan][2]}. Cancel with a month&rsquo;s notice; we hand over everything, tidied.</p>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      <section className="mx-auto grid max-w-[1300px] gap-6 px-3 py-24 sm:px-8 md:grid-cols-3">
        {[["Your accountant", "Priya Shah ACA looks after 60 clients, not 600. You'll have her mobile."], ["Your app", "We set you up on FreeAgent and teach you the ten minutes a month it needs."], ["Your office", "Studio 4, 21 Hackney Road, London E2 7NX. Biscuits, not boardrooms."]].map(([t, d]) => <In key={t}><div className="h-full rounded-[18px] p-7" style={{ background: C.white }}><p className="text-[13px] uppercase tracking-[0.15em]" style={{ ...mono, color: C.mute }}>{t}</p><p className="mt-4 text-[19px] leading-relaxed">{d}</p></div></In>)}
      </section>

      <section id="talk" className="mx-auto max-w-[1300px] px-3 pb-20 sm:px-8">
        <div className="grid gap-10 rounded-[20px] p-8 sm:p-12 lg:grid-cols-2" style={{ background: C.lime }}>
          <h2 className="text-[44px] font-medium leading-[1] tracking-[-0.02em] sm:text-[60px]">Switching is easier than it sounds.</h2>
          <form onSubmit={(e) => e.preventDefault()} className="grid content-end gap-4">
            {["Name", "Email", "What kind of business?"].map((l) => <input key={l} placeholder={l} className="rounded-[12px] bg-white/70 px-4 py-3.5 text-[16px] outline-none" />)}
            <button className="rounded-full py-4 text-[15px] text-white" style={{ background: C.ink }}>We&rsquo;ll call you back</button>
          </form>
        </div>
        <p className="mt-8 flex flex-wrap justify-between gap-3 text-[12px]" style={{ ...mono, color: C.mute }}><span>Ledgerly Accounting Ltd · ICAEW registered firm C009284 · 020 7729 4410</span><span>Concept project · Muhammad Bilal</span></p>
      </section>
      <BackPill slug={site.slug} />
    </div>
  );
}
