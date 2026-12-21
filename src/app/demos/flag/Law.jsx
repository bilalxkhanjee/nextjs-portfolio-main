"use client";
import { useState } from "react";
import "@fontsource/ibm-plex-serif/300.css";
import "@fontsource/ibm-plex-serif/400.css";
import "@fontsource/ibm-plex-serif/300-italic.css";
import "@fontsource/ibm-plex-sans/400.css";
import "@fontsource/ibm-plex-sans/500.css";
import { motion, AnimatePresence } from "framer-motion";
import { img } from "../../work/data/photos";
import { Halftone } from "./fx";
import { Pro, Marquee, Sec, Heading, Services, Steps, Team, Plans, Reviews, Faq, Contact, Btn, Reveal, useT, heading } from "./pro";
import { ease } from "./kit";

const T = {
  page: "#E2E0DA", paper: "#FAFAF7", ink: "#111111", mute: "#666660", soft: "#F1EFE9", line: "rgba(17,17,17,.13)",
  a: "#7A1F2B", a2: "#C9A8AD", a3: "#5A1520", dark: "#0A0A0A", hl: "#7A1F2B", em: true,
  hf: '"IBM Plex Serif", Georgia, serif', hw: 300, up: false, ls: "-0.025em", lh: 1, bf: '"IBM Plex Sans", system-ui, sans-serif',
  r: 8, pill: false, star: "§",
  panel: "radial-gradient(ellipse at 90% 100%, rgba(122,31,43,.6), transparent 55%), #0A0A0A",
};
const RESULTS = [
  ["2026", "Employment", "Wrongful termination, biotech research lead", "$1.4M settlement"],
  ["2025", "Business", "Breach of shareholder agreement, restaurant group", "$2.1M jury verdict"],
  ["2025", "Employment", "Unpaid overtime, class of 112 warehouse workers", "$860K settlement"],
  ["2024", "Real estate", "Construction defect, 40-unit condominium", "$3.2M settlement"],
  ["2024", "Appeals", "Reversal of summary judgment, non-compete", "Reversed (Mass. App. Ct.)"],
  ["2023", "Employment", "Pregnancy discrimination, financial services", "Confidential"],
];
const QS = [
  ["Who is this about?", ["Me, as an employee", "My business", "A property I own or rent", "A case that already went to trial"]],
  ["When did it happen?", ["In the last 6 months", "6 months to 3 years ago", "More than 3 years ago", "It's still happening"]],
];
const ROUTE = ["Sofia Reyes", "James Whitmore", "Aaron Feld", "James Whitmore"];

function HalftoneHero() {
  const T = useT();
  return (
    <section id="top" className="relative overflow-hidden" style={{ background: T.dark, color: "#F5F5F0" }}>
      <Halftone src={img("1568992687947-868a62a9f521", 1200)} cols={120} color="#E9E6DC" className="absolute right-0 top-0 h-[82vh] w-full opacity-80 md:w-[62%]" />
      <div className="absolute inset-0" style={{ background: "linear-gradient(90deg,#0A0A0A 25%, transparent 70%), linear-gradient(0deg,#0A0A0A 8%, transparent 40%)" }} />
      <div className="relative px-4 pb-20 pt-[32vh] sm:px-8 lg:px-12">
        <motion.h1 initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.1, ease }} className="max-w-[960px] text-[11vw] sm:text-[76px] lg:text-[96px]" style={heading(T)}>We take fewer cases.<br /><em style={{ color: T.a2 }}>And take them to the end.</em></motion.h1>
        <div className="mt-10 flex flex-wrap gap-3"><Btn href="#consult">Free 30-min consultation</Btn><Btn href="#results" solid={false} light>See results</Btn></div>
        <div className="mt-16 grid gap-8 border-t pt-8 text-[14px] md:grid-cols-4" style={{ borderColor: "rgba(245,245,240,.15)", color: "rgba(245,245,240,.6)" }}>
          <p className="text-[12px] uppercase tracking-[0.2em]">Trial lawyers<br />Boston, since 2009</p>
          <p>Nine lawyers, one office on State Street. About 60 active matters, so a partner reads every file.</p>
          <p>We go to trial about four times a year. Most firms our size go once every few years. The other side knows it.</p>
          <p>75 State Street, Suite 1400<br />Boston, MA 02109<br />(617) 742-3380</p>
        </div>
      </div>
    </section>
  );
}
function Results() {
  const T = useT(); const [f, setF] = useState("All"); const rows = RESULTS.filter((r) => f === "All" || r[1] === f);
  return (
    <Sec id="results">
      <div className="mx-auto max-w-[1300px]">
        <div className="flex flex-wrap items-end justify-between gap-6"><Heading center={false} a="Results," b="with outcomes" sub="A sample of recent matters. Names withheld." /><div className="flex flex-wrap gap-2">{["All", "Employment", "Business", "Real estate", "Appeals"].map((x) => <button key={x} type="button" onClick={() => setF(x)} className="px-4 py-2 text-[13px]" style={{ borderRadius: 999, ...(f === x ? { background: T.ink, color: T.paper } : { background: T.soft }) }}>{x}</button>)}</div></div>
        <div className="mt-12">
          <AnimatePresence initial={false}>{rows.map(([y, a, d, o]) => (
            <motion.div key={d} layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="grid grid-cols-[60px_1fr] gap-x-6 gap-y-1 border-t py-6 sm:grid-cols-[80px_140px_1fr_auto]" style={{ borderColor: T.line }}>
              <span className="text-[14px]" style={{ color: T.mute }}>{y}</span><span className="text-[13px] uppercase tracking-[0.1em]" style={{ color: T.a }}>{a}</span><span className="col-span-2 text-[18px] sm:col-span-1">{d}</span><span className="col-span-2 text-[26px] sm:col-span-1 sm:text-right" style={heading(T)}>{o}</span>
            </motion.div>))}</AnimatePresence>
          <p className="border-t pt-5 text-[12px]" style={{ borderColor: T.line, color: T.mute }}>Prior results do not guarantee a similar outcome. Attorney advertising.</p>
        </div>
      </div>
    </Sec>
  );
}
function Intake() {
  const T = useT(); const [ans, setAns] = useState([]); const done = ans.length === QS.length;
  return (
    <section id="consult" className="px-2 py-2 sm:px-3">
      <div className="grid gap-10 px-5 py-20 text-white sm:px-12 lg:grid-cols-[.7fr_1.3fr]" style={{ background: T.panel, borderRadius: T.r + 10 }}>
        <Heading light center={false} kicker="Free consultation" a="Two questions," b="the right lawyer" sub="Everything you tell us is confidential, even if we don't take the case." />
        <AnimatePresence mode="wait">
          {!done ? (
            <motion.div key={ans.length} initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} transition={{ duration: 0.4, ease }}>
              <p className="text-[13px] opacity-60">Question {ans.length + 1} of {QS.length}</p>
              <h3 className="mt-3 text-[40px] sm:text-[56px]" style={heading(T)}>{QS[ans.length][0]}</h3>
              <div className="mt-8 grid gap-2 sm:grid-cols-2">{QS[ans.length][1].map((o, k) => <button key={o} type="button" onClick={() => setAns([...ans, k])} className="p-6 text-left text-[17px] transition hover:bg-white hover:text-black" style={{ borderRadius: T.r, background: "rgba(255,255,255,.07)", border: "1px solid rgba(255,255,255,.14)" }}>{o}</button>)}</div>
            </motion.div>
          ) : (
            <motion.div key="done" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <h3 className="text-[40px] sm:text-[56px]" style={heading(T)}>You&rsquo;d speak with <em style={{ color: T.a2 }}>{ROUTE[ans[0]]}</em>.</h3>
              {ans[1] === 2 && <p className="mt-4 max-w-xl text-[15px]" style={{ color: T.a2 }}>Some claims have a three-year limit in Massachusetts. Call us today rather than filling in the form.</p>}
              <form onSubmit={(e) => e.preventDefault()} className="mt-8 grid max-w-2xl gap-6 sm:grid-cols-2">
                {["Name", "Phone or email"].map((l) => <input key={l} placeholder={l} className="border-b bg-transparent py-3 text-[17px] outline-none placeholder:text-white/40" style={{ borderColor: "rgba(255,255,255,.3)" }} />)}
                <textarea rows={2} placeholder="In a sentence or two, what happened?" className="border-b bg-transparent py-3 text-[17px] outline-none placeholder:text-white/40 sm:col-span-2" style={{ borderColor: "rgba(255,255,255,.3)" }} />
                <div className="flex items-center gap-6 sm:col-span-2"><button className="px-8 py-4 text-[14px]" style={{ background: "#fff", color: T.ink, borderRadius: T.r }}>Request a call back</button><button type="button" onClick={() => setAns([])} className="text-[13px] underline opacity-70">Start again</button></div>
              </form>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}

export default function Law({ site }) {
  return (
    <Pro theme={T} site={site} brand={<>Whitmore <span style={{ color: "#C9A8AD" }}>&</span> Reyes</>} nav={[["Practice", "#practice"], ["Results", "#results"], ["People", "#team"], ["Fees", "#pricing"]]} cta="Consultation">
      <HalftoneHero />
      <Marquee items={["Employment", "Business disputes", "Real estate", "Appeals", "Trial-ready", "Boston since 2009"]} />
      <Services id="practice" v="light" h={{ a: "Four practice", b: "areas, no more", sub: "We stay narrow so we stay good. Each area is led by the partner who'll actually handle your case." }} items={[
        { t: "Employment", d: "Wrongful termination, unpaid wages, discrimination, non-competes. We represent employees, not companies.", p: "Sofia Reyes", href: "#consult" },
        { t: "Business disputes", d: "Partnership break-ups, breach of contract and shareholder claims for companies of 5 to 500.", p: "James Whitmore", href: "#consult" },
        { t: "Real estate", d: "Commercial leases, landlord–tenant litigation, construction defects and title disputes.", p: "Aaron Feld", href: "#consult" },
        { t: "Appeals", d: "Massachusetts Appeals Court and the SJC. Often brought in by other firms after trial.", p: "James Whitmore", href: "#consult" },
      ]} />
      <Results />
      <Team h={{ a: "Partners who", b: "read every file", cta: "Speak with" }} items={[
        { n: "James Whitmore", r: "Founding partner", y: "Harvard Law '01", k: "Former Assistant AG. Has tried 70 cases to verdict.", id: "1568992687947-868a62a9f521", x: ["Bar", "Mass. BBO 651204"] },
        { n: "Sofia Reyes", r: "Partner", y: "BU Law '08", k: "Chairs the MBA employment section. Speaks Spanish and Portuguese.", id: "1505664194779-8beaceb93744", x: ["Bar", "Mass. BBO 671930"] },
        { n: "Aaron Feld", r: "Partner", y: "Suffolk Law '10", k: "Was a construction project manager before law school. Reads blueprints for fun.", id: "1497366754035-f200968a6e72", x: ["Bar", "Mass. BBO 680455"] },
      ]} />
      <Plans h={{ a: "Fees,", b: "in numbers", sub: "Agreed in writing before we start. No surprises on the invoice." }} items={[
        { n: "Contingency", p: "33%", per: "of recovery", d: "Employment cases.", f: ["You pay nothing unless we recover money", "Costs come out of the recovery", "Not your pocket"], cta: "Check my case" },
        { n: "Hourly", p: "$425–650", per: "/ hour", d: "Business and real estate matters.", f: ["Six-minute increments", "Itemised every month", "Budget agreed up front"], hot: true, cta: "Book a consult" },
        { n: "Flat fee", p: "$4,500+", per: "fixed", d: "Reviews, letters and opinions.", f: ["Contract reviews", "Demand letters", "Non-compete opinions"], cta: "Ask for a quote" },
      ]} />
      <Intake />
      <Steps h={{ a: "How a case", b: "actually runs" }} items={[
        ["Week 1", "Consultation", "30 minutes, free, with the partner. We tell you honestly if you have a case."],
        ["Weeks 2–6", "Investigation", "Documents, witnesses, demand letter. Most employment cases settle here."],
        ["Months 2–12", "Litigation", "Filing, discovery, depositions. A partner at every deposition."],
        ["When needed", "Trial", "About four a year. We prepare every case as if it's going."],
      ]} />
      <Reviews h={{ a: "Clients,", b: "in their words" }} items={[
        ["Sofia returned every call the same day for 14 months. I've never had that from a lawyer.", "Former biotech lead", "employment"],
        ["They told us not to sue. Saved us $200,000 we'd have lost.", "Restaurant owner", "business"],
        ["The other side settled the week James announced trial dates.", "Condo association", "real estate"],
        ["Clear fee letter, clear updates, clear result.", "Warehouse worker", "class action"],
      ]} />
      <Faq h={{ a: "Before you", b: "call us" }} items={[
        ["Is the first consultation really free?", "Yes. 30 minutes with a partner, no obligation, confidential either way."],
        ["Do you represent employers?", "No. In employment matters we only represent employees. That's how we avoid conflicts."],
        ["How long do I have to bring a claim?", "It depends. Many Massachusetts claims have a three-year limit; some are as short as 300 days. Call us sooner rather than later."],
        ["Do you work outside Massachusetts?", "Our lawyers are admitted in MA, and two are also admitted in RI and NH."],
      ]} />
      <Contact title={["Talk to a", "partner"]} places={[["Office", "75 State Street, Suite 1400\nBoston, MA 02109"], ["Phone", "(617) 742-3380\nMon–Fri 8:30–6:00"]]} fields={[["Name"], ["Phone or email"]]} select={["Employment", "Business dispute", "Real estate", "Appeal"]} button="Request a call back" done="A partner will call you within one business day." legal="Whitmore & Reyes LLP · Attorney advertising" socials={["in", "X", "G"]} />
    </Pro>
  );
}
