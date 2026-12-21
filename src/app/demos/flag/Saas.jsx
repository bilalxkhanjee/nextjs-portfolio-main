"use client";
import { useMemo, useState } from "react";
import "@fontsource/instrument-sans/400.css";
import "@fontsource/instrument-sans/500.css";
import "@fontsource/instrument-sans/600.css";
import "@fontsource/geist-mono/400.css";
import { LightBeam, Spotlight } from "./fx";
import { In, BackPill, ease } from "./kit";
import { motion, AnimatePresence } from "framer-motion";

const C = { paper: "#F5F3EE", white: "#FFFFFF", ink: "#16150F", mute: "#77746A", line: "rgba(22,21,15,.12)", tomato: "#FF5A36", mint: "#D6F0E0" };
const mono = { fontFamily: '"Geist Mono", ui-monospace, monospace' };

const LOG = [
  ["Dec 18", "Late fees", "Add a fee automatically after 14, 30 or 60 days. Off by default, because it's awkward."],
  ["Dec 04", "Stripe & bank transfer on one invoice", "Clients choose. You get paid either way."],
  ["Nov 21", "Recurring invoices", "Retainers go out on the 1st without you thinking about it."],
  ["Nov 07", "UK & EU VAT", "Reverse charge, VAT numbers on the PDF, the boring stuff done right."],
];

export default function Saas({ site }) {
  const [client, setClient] = useState("Northwind Studio");
  const [items, setItems] = useState([["Brand workshop (half day)", 1, 1200], ["Logo & identity system", 1, 3400], ["Revisions", 3, 150]]);
  const [tax, setTax] = useState(8.25);
  const [sent, setSent] = useState(false);
  const sub = useMemo(() => items.reduce((s, [, q, p]) => s + q * p, 0), [items]);
  const total = sub * (1 + tax / 100);
  const fmt = (n) => n.toLocaleString("en-US", { style: "currency", currency: "USD" });
  const upd = (i, k, v) => setItems(items.map((x, j) => (j === i ? x.map((y, z) => (z === k ? (k ? Math.max(0, +v || 0) : v) : y)) : x)));

  return (
    <div className="min-h-screen" style={{ background: `linear-gradient(#07070A 0 720px, ${C.paper} 720px)`, color: C.ink, fontFamily: '"Instrument Sans", system-ui, sans-serif' }}>
      <header className="relative z-20 mx-auto flex h-16 max-w-[1200px] items-center justify-between px-5 text-white sm:px-8">
        <a href="#top" className="flex items-center gap-2 text-[17px] font-semibold"><span className="grid h-6 w-6 place-items-center rounded-[6px] text-[12px] text-white" style={{ background: C.ink }}>i</span>Invoicely</a>
        <nav className="hidden gap-7 text-[14px] opacity-70 md:flex"><a href="#try">Try it</a><a href="#changelog">Changelog</a><a href="#pricing">Pricing</a><a href="#letter">Why</a></nav>
        <div className="flex items-center gap-4 text-[14px]"><a href="#pricing" className="hidden opacity-70 sm:inline">Log in</a><a href="#pricing" className="rounded-[8px] border border-white/20 px-4 py-2 font-medium">Start free</a></div>
      </header>

      <section id="top" className="relative -mt-16 overflow-hidden pb-44 pt-36 text-center" style={{ background: "#07070A", color: "#F5F3EE" }}>
        <LightBeam color="#FF6A3D" />
        <Spotlight color="rgba(255,106,61,.10)" />
        <div className="relative mx-auto max-w-[1000px] px-5">
          <In><p className="inline-flex items-center gap-2 rounded-full border border-white/15 px-3 py-1 text-[13px] text-white/70"><span className="h-1.5 w-1.5 rounded-full" style={{ background: C.tomato }} />New: late fees, Dec 18</p></In>
          <In d={0.06}><h1 className="mt-6 text-[12vw] font-semibold leading-[0.95] tracking-[-0.045em] sm:text-[76px] lg:text-[92px]">Invoices for people who&rsquo;d rather be doing the work.</h1></In>
          <In d={0.12}><p className="mx-auto mt-6 max-w-[560px] text-[18px] leading-relaxed text-white/60">Make one in a minute, send it, get a ping when it&rsquo;s opened and when it&rsquo;s paid. 18,000 freelancers and small studios. Built by three people in Portland.</p></In>
          <In d={0.18}><a href="#try" className="mt-9 inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-[15px] font-medium" style={{ background: "linear-gradient(180deg,#fff,#E9E4DA)", color: C.ink, boxShadow: "0 0 40px rgba(255,106,61,.55)" }}>Try it below — no signup →</a></In>
        </div>
      </section>

      {/* live builder — signature */}
      <section id="try" className="relative z-10 mx-auto -mt-32 max-w-[1200px] px-5 pb-24 sm:px-8">
        <div className="grid overflow-hidden rounded-[16px] border lg:grid-cols-[1fr_1.05fr]" style={{ borderColor: C.line, background: C.white }}>
          <div className="border-b p-6 sm:p-8 lg:border-b-0 lg:border-r" style={{ borderColor: C.line }}>
            <p className="text-[12px] uppercase tracking-[0.12em]" style={{ ...mono, color: C.mute }}>Try it — nothing is saved</p>
            <label className="mt-6 block text-[13px]" style={{ color: C.mute }}>Bill to<input value={client} onChange={(e) => setClient(e.target.value)} className="mt-1.5 w-full rounded-[8px] border px-3 py-2.5 text-[15px] outline-none focus:border-black" style={{ borderColor: C.line, color: C.ink }} /></label>
            <div className="mt-6 grid grid-cols-[1fr_56px_90px_24px] gap-2 text-[12px]" style={{ color: C.mute }}><span>Item</span><span>Qty</span><span>Rate</span><span /></div>
            <AnimatePresence initial={false}>
              {items.map(([d, q, p], i) => (
                <motion.div key={i} layout initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="mt-2 grid grid-cols-[1fr_56px_90px_24px] gap-2">
                  <input value={d} onChange={(e) => upd(i, 0, e.target.value)} className="min-w-0 rounded-[8px] border px-2.5 py-2 text-[14px] outline-none focus:border-black" style={{ borderColor: C.line }} aria-label="Item" />
                  <input value={q} onChange={(e) => upd(i, 1, e.target.value)} inputMode="numeric" className="rounded-[8px] border px-2.5 py-2 text-[14px] outline-none focus:border-black" style={{ borderColor: C.line, ...mono }} aria-label="Quantity" />
                  <input value={p} onChange={(e) => upd(i, 2, e.target.value)} inputMode="numeric" className="rounded-[8px] border px-2.5 py-2 text-[14px] outline-none focus:border-black" style={{ borderColor: C.line, ...mono }} aria-label="Rate" />
                  <button type="button" onClick={() => setItems(items.filter((_, j) => j !== i))} className="text-[18px]" style={{ color: C.mute }} aria-label="Remove line">×</button>
                </motion.div>
              ))}
            </AnimatePresence>
            <button type="button" onClick={() => setItems([...items, ["New line", 1, 100]])} className="mt-3 text-[14px] font-medium" style={{ color: C.tomato }}>+ Add a line</button>
            <div className="mt-6 flex items-center gap-3 text-[13px]" style={{ color: C.mute }}>Sales tax
              {[0, 8.25, 20].map((t) => <button key={t} type="button" onClick={() => setTax(t)} className="rounded-full border px-3 py-1" style={tax === t ? { background: C.ink, color: C.white, borderColor: C.ink } : { borderColor: C.line }}>{t}%</button>)}
            </div>
            <div className="mt-8 flex items-center gap-3">
              <button type="button" onClick={() => setSent(true)} className="rounded-[8px] px-5 py-3 text-[14px] font-medium text-white" style={{ background: C.ink }}>Send invoice</button>
              <span className="text-[13px]" style={{ color: C.mute }}>or press <kbd className="rounded border px-1.5 py-0.5 text-[12px]" style={{ ...mono, borderColor: C.line }}>⌘</kbd> <kbd className="rounded border px-1.5 py-0.5 text-[12px]" style={{ ...mono, borderColor: C.line }}>↵</kbd></span>
            </div>
          </div>
          <div className="relative p-6 sm:p-10" style={{ background: "#FBFAF7" }}>
            <motion.div animate={sent ? { y: -30, rotate: -3, opacity: 0 } : { y: 0, rotate: 0, opacity: 1 }} transition={{ duration: 0.7, ease }} className="rounded-[4px] p-8 shadow-[0_30px_60px_-30px_rgba(0,0,0,.35)]" style={{ background: C.white }}>
              <div className="flex items-start justify-between"><div><p className="text-[22px] font-semibold tracking-tight">Invoice</p><p className="text-[12px]" style={{ ...mono, color: C.mute }}>INV-0142 · due in 14 days</p></div><p className="text-right text-[12px] leading-relaxed" style={{ color: C.mute }}>Mara Lindqvist Design<br />Portland, OR</p></div>
              <p className="mt-8 text-[12px]" style={{ color: C.mute }}>Billed to</p><p className="text-[15px] font-medium">{client || "—"}</p>
              <table className="mt-6 w-full text-[13px]"><tbody>
                {items.map(([d, q, p], i) => <tr key={i} className="border-t" style={{ borderColor: C.line }}><td className="py-2.5 pr-2">{d}</td><td className="py-2.5 text-right" style={{ ...mono, color: C.mute }}>{q} × {fmt(p)}</td><td className="py-2.5 pl-3 text-right" style={mono}>{fmt(q * p)}</td></tr>)}
              </tbody></table>
              <div className="mt-4 space-y-1 border-t pt-4 text-[13px]" style={{ borderColor: C.line }}>
                <p className="flex justify-between" style={{ color: C.mute }}><span>Subtotal</span><span style={mono}>{fmt(sub)}</span></p>
                <p className="flex justify-between" style={{ color: C.mute }}><span>Tax {tax}%</span><span style={mono}>{fmt(sub * tax / 100)}</span></p>
                <p className="flex justify-between pt-2 text-[18px] font-semibold"><span>Total</span><motion.span key={total} initial={{ opacity: 0.4 }} animate={{ opacity: 1 }} style={mono}>{fmt(total)}</motion.span></p>
              </div>
            </motion.div>
            <AnimatePresence>{sent && (
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ delay: 0.4 }} className="absolute inset-0 grid place-items-center p-10 text-center">
                <div>
                  <p className="text-[28px] font-semibold tracking-tight">Sent to {client || "your client"}.</p>
                  <ul className="mx-auto mt-6 max-w-xs space-y-2 text-left text-[14px]" style={{ color: C.mute }}>
                    {["Delivered · just now", "Opened · we'll tell you", "Paid · usually within 9 days"].map((x, i) => <motion.li key={x} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.7 + i * 0.25 }} className="flex items-center gap-2"><span className="h-2 w-2 rounded-full" style={{ background: i ? C.line : C.tomato }} />{x}</motion.li>)}
                  </ul>
                  <button type="button" onClick={() => setSent(false)} className="mt-6 text-[14px] underline" style={{ color: C.mute }}>Make another</button>
                </div>
              </motion.div>
            )}</AnimatePresence>
          </div>
        </div>
      </section>

      {/* small honest features */}
      <section className="mx-auto grid max-w-[1200px] gap-x-10 gap-y-12 border-t px-5 py-20 sm:px-8 md:grid-cols-3" style={{ borderColor: C.line }}>
        {[["Know when it's opened", "Not a pixel tracker. Your client clicks “View invoice”, you get one quiet notification."], ["Polite reminders", "Day 3 after due, then day 10. You can read and edit every word before it goes."], ["Your logo, not ours", "No “Sent with Invoicely” at the bottom, even on the free plan."], ["Works on your phone", "Make and send from the app. The PDF looks the same everywhere."], ["Export for your accountant", "CSV or straight to QuickBooks and Xero, by tax year."], ["Keyboard first", "N for new, S to send, / to search. Mouse optional."]].map(([t, d], i) => (
          <In key={t} d={(i % 3) * 0.05}><p className="text-[17px] font-semibold">{t}</p><p className="mt-2 text-[15px] leading-relaxed" style={{ color: C.mute }}>{d}</p></In>
        ))}
      </section>

      {/* changelog */}
      <section id="changelog" className="py-20" style={{ background: C.ink, color: C.paper }}>
        <div className="mx-auto grid max-w-[1200px] gap-10 px-5 sm:px-8 md:grid-cols-[1fr_2fr]">
          <div><h2 className="text-[40px] font-semibold tracking-[-0.03em]">Changelog</h2><p className="mt-3 text-[15px] opacity-60">We ship something every two weeks. Here&rsquo;s the last two months.</p></div>
          <ol>{LOG.map(([d, t, x], i) => (
            <In key={t} d={i * 0.05}><li className="grid gap-2 border-t py-6 sm:grid-cols-[90px_1fr]" style={{ borderColor: "rgba(245,243,238,.15)" }}><span className="text-[13px] opacity-60" style={mono}>{d}</span><span><span className="block text-[18px] font-medium">{t}</span><span className="mt-1 block text-[15px] opacity-70">{x}</span></span></li></In>
          ))}</ol>
        </div>
      </section>

      {/* pricing */}
      <section id="pricing" className="mx-auto max-w-[1200px] px-5 py-24 sm:px-8">
        <div className="grid items-center gap-10 rounded-[16px] p-8 sm:p-12 md:grid-cols-[1.2fr_1fr]" style={{ background: C.mint }}>
          <div><h2 className="text-[44px] font-semibold leading-[1] tracking-[-0.035em] sm:text-[60px]">Free for your first 3 clients. $12 a month after that.</h2><p className="mt-5 text-[16px]" style={{ color: "#3D5A48" }}>That&rsquo;s the whole pricing page. No per-seat, no “contact sales”, no card to start.</p></div>
          <div className="rounded-[12px] p-6" style={{ background: C.white }}>
            <label className="block text-[13px]" style={{ color: C.mute }}>Work email<input type="email" placeholder="you@studio.com" className="mt-1.5 w-full rounded-[8px] border px-3 py-3 text-[15px] outline-none focus:border-black" style={{ borderColor: C.line }} /></label>
            <button type="button" className="mt-4 w-full rounded-[8px] py-3.5 text-[15px] font-medium text-white" style={{ background: C.ink }}>Start free</button>
            <p className="mt-3 text-center text-[12px]" style={{ color: C.mute }}>Takes 40 seconds. Cancel by deleting your account.</p>
          </div>
        </div>
      </section>

      {/* founder letter */}
      <section id="letter" className="mx-auto max-w-[720px] px-5 pb-28 sm:px-8">
        <In><p className="text-[22px] leading-relaxed sm:text-[24px]">I made Invoicely in 2021 because I was a freelance illustrator owed $9,000 across six clients and my “system” was a Google Doc I duplicated. It&rsquo;s still small on purpose. We answer support ourselves, usually within the hour.</p></In>
        <In d={0.1}><p className="mt-6 text-[15px]" style={{ color: C.mute }}>— Mara Lindqvist, founder · <a href="mailto:mara@invoicely.app" className="underline">mara@invoicely.app</a></p></In>
      </section>

      <footer className="border-t" style={{ borderColor: C.line }}>
        <div className="mx-auto flex max-w-[1200px] flex-wrap justify-between gap-4 px-5 py-8 text-[13px] sm:px-8" style={{ color: C.mute }}>
          <span>Invoicely, Inc. · Status: all systems normal · Privacy · Terms</span><span>Concept project · Muhammad Bilal</span>
        </div>
      </footer>
      <BackPill slug={site.slug} />
    </div>
  );
}
