"use client";
import { useMemo, useState } from "react";
import "@fontsource/instrument-sans/400.css";
import "@fontsource/instrument-sans/500.css";
import "@fontsource/instrument-sans/600.css";
import "@fontsource/geist-mono/400.css";
import { motion, AnimatePresence } from "framer-motion";
import { LightBeam } from "./fx";
import { Pro, Hero, Logos, Sec, Heading, Bento, Steps, Plans, Story, Reviews, Faq, Contact, Reveal, useT } from "./pro";
import { ease } from "./kit";

const T = {
  page: "#E6E3DC", paper: "#F5F3EE", ink: "#16150F", mute: "#77746A", soft: "#ECE9E2", line: "rgba(22,21,15,.11)",
  a: "#FF5A36", a2: "#FF9B6A", dark: "#07070A", hf: '"Instrument Sans", system-ui, sans-serif', hw: 600, up: false, ls: "-0.045em", lh: 0.98,
  bf: '"Instrument Sans", system-ui, sans-serif', r: 18, kicker: "New: late fees, Dec 18", star: "+", hl: "#FF5A36",
  panel: "radial-gradient(ellipse at 85% 110%, rgba(255,90,54,.45), transparent 55%), #07070A",
};
const mono = { fontFamily: '"Geist Mono", ui-monospace, monospace' };
const LOG = [
  ["Dec 18", "Late fees", "Add a fee automatically after 14, 30 or 60 days. Off by default, because it's awkward."],
  ["Dec 04", "Stripe & bank transfer on one invoice", "Clients choose. You get paid either way."],
  ["Nov 21", "Recurring invoices", "Retainers go out on the 1st without you thinking about it."],
  ["Nov 07", "UK & EU VAT", "Reverse charge, VAT numbers on the PDF, the boring stuff done right."],
];

function Builder() {
  const C = { white: "#fff", ink: "#16150F", mute: "#77746A", line: "rgba(22,21,15,.12)", tomato: "#FF5A36" };
  const [client, setClient] = useState("Northwind Studio");
  const [items, setItems] = useState([["Brand workshop (half day)", 1, 1200], ["Logo & identity system", 1, 3400], ["Revisions", 3, 150]]);
  const [tax, setTax] = useState(8.25); const [sent, setSent] = useState(false);
  const sub = useMemo(() => items.reduce((s, [, q, p]) => s + q * p, 0), [items]); const total = sub * (1 + tax / 100);
  const fmt = (n) => n.toLocaleString("en-US", { style: "currency", currency: "USD" });
  const upd = (i, k, v) => setItems(items.map((x, j) => (j === i ? x.map((y, z) => (z === k ? (k ? Math.max(0, +v || 0) : v) : y)) : x)));
  return (
    <div id="try" className="grid overflow-hidden rounded-[20px] border text-[#16150F] shadow-[0_40px_120px_-40px_rgba(255,90,54,.5)] lg:grid-cols-[1fr_1.05fr]" style={{ borderColor: "rgba(255,255,255,.1)", background: C.white }}>
      <div className="border-b p-6 sm:p-8 lg:border-b-0 lg:border-r" style={{ borderColor: C.line }}>
        <p className="text-[12px] uppercase tracking-[0.12em]" style={{ ...mono, color: C.mute }}>Try it — nothing is saved</p>
        <label className="mt-6 block text-[13px]" style={{ color: C.mute }}>Bill to<input value={client} onChange={(e) => setClient(e.target.value)} className="mt-1.5 w-full rounded-[10px] border px-3 py-2.5 text-[15px] outline-none focus:border-black" style={{ borderColor: C.line, color: C.ink }} /></label>
        <div className="mt-6 grid grid-cols-[1fr_56px_90px_24px] gap-2 text-[12px]" style={{ color: C.mute }}><span>Item</span><span>Qty</span><span>Rate</span><span /></div>
        <AnimatePresence initial={false}>{items.map(([d, q, p], i) => (
          <motion.div key={i} layout initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="mt-2 grid grid-cols-[1fr_56px_90px_24px] gap-2">
            <input value={d} onChange={(e) => upd(i, 0, e.target.value)} className="min-w-0 rounded-[10px] border px-2.5 py-2 text-[14px] outline-none focus:border-black" style={{ borderColor: C.line }} aria-label="Item" />
            <input value={q} onChange={(e) => upd(i, 1, e.target.value)} inputMode="numeric" className="rounded-[10px] border px-2.5 py-2 text-[14px] outline-none focus:border-black" style={{ borderColor: C.line, ...mono }} aria-label="Quantity" />
            <input value={p} onChange={(e) => upd(i, 2, e.target.value)} inputMode="numeric" className="rounded-[10px] border px-2.5 py-2 text-[14px] outline-none focus:border-black" style={{ borderColor: C.line, ...mono }} aria-label="Rate" />
            <button type="button" onClick={() => setItems(items.filter((_, j) => j !== i))} className="text-[18px]" style={{ color: C.mute }} aria-label="Remove line">×</button>
          </motion.div>))}</AnimatePresence>
        <button type="button" onClick={() => setItems([...items, ["New line", 1, 100]])} className="mt-3 text-[14px] font-medium" style={{ color: C.tomato }}>+ Add a line</button>
        <div className="mt-6 flex items-center gap-3 text-[13px]" style={{ color: C.mute }}>Sales tax {[0, 8.25, 20].map((t) => <button key={t} type="button" onClick={() => setTax(t)} className="rounded-full border px-3 py-1" style={tax === t ? { background: C.ink, color: C.white, borderColor: C.ink } : { borderColor: C.line }}>{t}%</button>)}</div>
        <div className="mt-8 flex items-center gap-3"><button type="button" onClick={() => setSent(true)} className="rounded-full px-6 py-3 text-[14px] font-medium text-white" style={{ background: C.ink }}>Send invoice</button><span className="text-[13px]" style={{ color: C.mute }}>or press <kbd className="rounded border px-1.5 py-0.5 text-[12px]" style={{ ...mono, borderColor: C.line }}>⌘ ↵</kbd></span></div>
      </div>
      <div className="relative p-6 sm:p-10" style={{ background: "#FBFAF7" }}>
        <motion.div animate={sent ? { y: -30, rotate: -3, opacity: 0 } : { y: 0, rotate: 0, opacity: 1 }} transition={{ duration: 0.7, ease }} className="rounded-[6px] p-8 shadow-[0_30px_60px_-30px_rgba(0,0,0,.35)]" style={{ background: C.white }}>
          <div className="flex items-start justify-between"><div><p className="text-[22px] font-semibold tracking-tight">Invoice</p><p className="text-[12px]" style={{ ...mono, color: C.mute }}>INV-0142 · due in 14 days</p></div><p className="text-right text-[12px] leading-relaxed" style={{ color: C.mute }}>Mara Lindqvist Design<br />Portland, OR</p></div>
          <p className="mt-8 text-[12px]" style={{ color: C.mute }}>Billed to</p><p className="text-[15px] font-medium">{client || "—"}</p>
          <table className="mt-6 w-full text-[13px]"><tbody>{items.map(([d, q, p], i) => <tr key={i} className="border-t" style={{ borderColor: C.line }}><td className="py-2.5 pr-2">{d}</td><td className="py-2.5 text-right" style={{ ...mono, color: C.mute }}>{q} × {fmt(p)}</td><td className="py-2.5 pl-3 text-right" style={mono}>{fmt(q * p)}</td></tr>)}</tbody></table>
          <div className="mt-4 space-y-1 border-t pt-4 text-[13px]" style={{ borderColor: C.line }}>
            <p className="flex justify-between" style={{ color: C.mute }}><span>Subtotal</span><span style={mono}>{fmt(sub)}</span></p>
            <p className="flex justify-between" style={{ color: C.mute }}><span>Tax {tax}%</span><span style={mono}>{fmt(sub * tax / 100)}</span></p>
            <p className="flex justify-between pt-2 text-[18px] font-semibold"><span>Total</span><span style={mono}>{fmt(total)}</span></p>
          </div>
        </motion.div>
        <AnimatePresence>{sent && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ delay: 0.4 }} className="absolute inset-0 grid place-items-center p-10 text-center"><div>
            <p className="text-[28px] font-semibold tracking-tight">Sent to {client || "your client"}.</p>
            <ul className="mx-auto mt-6 max-w-xs space-y-2 text-left text-[14px]" style={{ color: C.mute }}>{["Delivered · just now", "Opened · we'll tell you", "Paid · usually within 9 days"].map((x, i) => <motion.li key={x} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.7 + i * 0.25 }} className="flex items-center gap-2"><span className="h-2 w-2 rounded-full" style={{ background: i ? C.line : C.tomato }} />{x}</motion.li>)}</ul>
            <button type="button" onClick={() => setSent(false)} className="mt-6 text-[14px] underline" style={{ color: C.mute }}>Make another</button>
          </div></motion.div>)}</AnimatePresence>
      </div>
    </div>
  );
}
function Changelog() {
  const T = useT();
  return (
    <section id="changelog" className="px-2 py-2 sm:px-3">
      <div className="grid gap-10 px-5 py-20 text-[#F5F3EE] sm:px-12 md:grid-cols-[1fr_2fr]" style={{ background: T.panel, borderRadius: T.r + 10 }}>
        <Heading light center={false} a="Shipped" b="every two weeks" sub="The last two months, dated. No roadmap theatre." />
        <ol>{LOG.map(([d, t, x], i) => <Reveal key={t} d={i * 0.05}><li className="grid gap-2 border-t py-6 sm:grid-cols-[90px_1fr]" style={{ borderColor: "rgba(245,243,238,.15)" }}><span className="text-[13px] opacity-60" style={mono}>{d}</span><span><span className="block text-[19px] font-medium">{t}</span><span className="mt-1 block text-[15px] opacity-70">{x}</span></span></li></Reveal>)}</ol>
      </div>
    </section>
  );
}

export default function Saas({ site }) {
  return (
    <Pro theme={T} site={site} logo={<span className="grid h-6 w-6 place-items-center rounded-[7px] text-[12px] text-white" style={{ background: "#FF5A36" }}>i</span>} brand="Invoicely" nav={[["Try it", "#try"], ["Features", "#features"], ["Changelog", "#changelog"], ["Pricing", "#pricing"]]} cta="Start free">
      <Hero bg={<LightBeam color="#FF6A3D" />} v="dark" title={["Invoices for people who'd", "rather be doing the work."]} sub="Make one in a minute, send it, get a ping when it's opened and when it's paid. 18,000 freelancers and small studios. Built by three people in Portland." ctas={[["Try it below — no signup", "#try"], ["See pricing", "#pricing"]]}>
          <Builder />
        </Hero>
      <Logos label="Sending invoices for 18,000 studios, including" items={["Northwind", "Halcyon", "Fieldwork", "Paper & Pine", "Oddity Co.", "Mono Press"]} />
      <Bento id="features" h={{ a: "Small features,", b: "done properly" }} items={[
        { t: "Know when it's opened", d: "Not a pixel tracker. Your client clicks “View invoice”, you get one quiet notification.", img: "1517048676732-d65bc937f952" },
        { t: "average days to get paid", v: { to: 9 } },
        { t: "Polite reminders", d: "Day 3 after due, then day 10. Read and edit every word first." },
        { t: "Your logo, not ours", d: "No “Sent with Invoicely” at the bottom, even on the free plan.", img: "1606836591695-4d58a73eba1e" },
        { t: "invoices sent last month", v: { to: 214000, s: "+" } },
      ]} />
      <Steps h={{ a: "From blank to", b: "paid in four steps" }} items={[
        ["40 sec", "Make it", "Client, lines, tax. Templates remember the rest."],
        ["1 click", "Send it", "Email or link. PDF looks the same everywhere."],
        ["Live", "See it opened", "One notification. No read-receipt creepiness."],
        ["~9 days", "Get paid", "Card, Apple Pay or bank transfer on the same invoice."],
      ]} />
      <Changelog />
      <Plans h={{ a: "One honest", b: "price", sub: "No per-seat, no “contact sales”, no card to start." }} items={[
        { n: "Free", p: "$0", per: "forever", d: "For your first 3 clients.", f: ["Unlimited invoices", "Your logo", "Card & bank payments"], cta: "Start free" },
        { n: "Invoicely", p: "$12", per: "/ month", d: "Once you have a 4th client.", f: ["Everything in Free", "Recurring invoices & late fees", "UK & EU VAT", "Priority support from the founders"], hot: true, cta: "Start free, upgrade later" },
      ]} />
      <Story id="letter" h={{ a: "A note from", b: "the three of us", sub: "We were freelancers who lost two days a month chasing invoices. Invoicely is the tool we wanted: small, quiet and paid for by the people who use it. No investors, so no pressure to add things you don't need." }} img="1573164574572-cb89e39749b4" points={[["Mara Lindqvist", "Design, ex-freelance brand designer"], ["Theo Brandt", "Engineering, payments nerd"], ["Ines Duarte", "Support — you'll talk to her"]]} />
      <Reviews h={{ a: "Freelancers", b: "who switched" }} items={[
        ["Got paid on day 4. My old tool averaged three weeks.", "Priya N.", "illustrator"],
        ["The changelog is genuinely the best marketing they have.", "Jonas W.", "dev studio"],
        ["$12 a month and I'll never think about invoices again.", "Ama O.", "copywriter"],
        ["Ines answered my VAT question in 11 minutes. On a Sunday.", "Liam F.", "London"],
        ["No ‘Sent with…’ footer. Finally looks like mine.", "Clara S.", "photographer"],
      ]} />
      <Faq h={{ a: "Questions,", b: "answered" }} items={[
        ["Do I need a card to start?", "No. Free for your first 3 clients, no card. When you add a 4th, we'll ask."],
        ["Which payment methods can clients use?", "Card, Apple Pay, Google Pay and bank transfer (ACH, SEPA, BACS), on the same invoice."],
        ["Can I import from my old tool?", "Yes — CSV from FreshBooks, Wave, QuickBooks and Harvest. Clients, items and history."],
        ["What happens if I cancel?", "Delete your account and we delete your data within 30 days. Export everything first in one click."],
      ]} />
      <Contact title={["Send your first", "invoice today"]} places={[["Made in", "Portland, Oregon\nThree people, no investors"], ["Support", "hi@invoicely.app\nReplies in about an hour"]]} fields={[["Work email", "email"]]} select={["I'm a freelancer", "We're a studio (2–10)", "We're bigger than that"]} button="Start free" done="Check your inbox — your account is ready." legal="Invoicely Inc. © 2026" socials={["X", "GH", "in"]} />
    </Pro>
  );
}
