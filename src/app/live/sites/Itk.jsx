"use client";
import { useState } from "react";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";

// Coded from "W7 · Website — Live (animated)" (ITK) in the Figma file, a 1440px design. The two-font
// headlines, dashboard and product-tour screens, feature mockups, glows and card frames are the design
// captured with its live text hidden; navigation, copy, buttons, steps, features, pricing, FAQ, CTA and
// footer are live code.
const A = (f) => `/live/itk/${f}`;
const u = (n) => `calc(${n} * var(--u))`;
const fs = (n, min) => `max(${min}px, calc(${n} * var(--u)))`;
const INK = "#0b0e1f";
const MUTE = "#5c6182";
const BLUE = "#5c70d6";
const CSS = `
.itk{--u:calc(min(100vw,1440px)/1440);font-family:Inter,sans-serif;color:${INK};background:#060a1c;overflow-x:hidden}
.itk .page{max-width:1440px;margin:0 auto;background:#f4f5fa}
.itk .sec{position:relative}
.itk .layer{padding:22px 20px 34px}
.itk .ab{display:block}.itk .ab+.ab{margin-top:10px}
.itk .grp>.ab+.ab{margin-top:6px}
.itk .lbl{letter-spacing:.12em;font-weight:600;text-transform:uppercase}
.itk .btn{display:inline-block;padding:11px 20px;border-radius:10px;font-weight:600;white-space:nowrap;margin:10px 8px 0 0}
.itk .btn.p{background:linear-gradient(90deg,#7b8cff,#5866d8);color:#fff}
.itk .btn.g{background:rgba(255,255,255,.1);color:#fff;border:1px solid rgba(255,255,255,.2)}
.itk .btn.l{background:#f3f4f6;color:${INK}}
.itk .btn.d{background:${INK};color:#fff}
.itk .card{background:#fff;border-radius:16px;padding:16px;border:1px solid #e7e9f3}
.itk .card.dk{background:#141a3a;border-color:#141a3a}
.itk .faq{background:#fff;border-radius:14px;padding:14px 16px;border:1px solid #e7e9f3}
.itk .faq+.faq{margin-top:8px}
@media(min-width:1024px){
  .itk .layer{position:absolute;inset:0;padding:0}
  .itk .ab{position:absolute;left:var(--x);top:var(--y);width:var(--w,auto);margin:0!important}
  .itk .ab.c{text-align:center}
  .itk .btn{background:transparent!important;border:0!important;padding:0;margin:0;border-radius:0}
  .itk .card,.itk .faq{background:transparent!important;border:0;padding:0;border-radius:0}
  .itk .mob{display:none!important}
  .itk .nwd{white-space:nowrap}
}
@media(max-width:1023px){.itk .dsk{display:none!important}.itk .ab.c{text-align:center}}
`;
const pos = (x, y, w) => ({ "--x": u(x), "--y": u(y), ...(w ? { "--w": u(w) } : {}) });
function Sec({ id, img, alt, bg, children }) {
  return <section id={id} className="sec" style={{ background: bg }}><img src={A(img)} alt={alt} className="block w-full" /><div className="layer">{children}</div></section>;
}
const T = ({ x, y, w, s, min = 12, wt = 400, c, center, lh = 1.5, nw, cls = "", as: Tag = "p", children }) => (
  <Tag className={`ab ${center ? "c" : ""} ${nw ? "nwd" : ""} ${cls}`} style={{ ...pos(x, y, w), fontSize: fs(s, min), fontWeight: wt, color: c, lineHeight: lh }}>{children}</Tag>
);
const Btn = ({ x, y, w, k = "p", href = "#pricing", c, children }) => (
  <a href={href} className={`ab btn ${k} ${w ? "c" : ""}`} style={{ ...pos(x, y, w), fontSize: fs(15, 14), color: c }}>{children}</a>
);
const NAV = [["Product", "#tour", 462], ["How it works", "#how", 543], ["Features", "#features", 658], ["Pricing", "#pricing", 745], ["FAQ", "#faq", 820]];
const STEPS = [["01", "Connect", "Link Shopify, Meta Ads, Google Ads or WooCommerce in a few clicks. No code, no spreadsheets.", 150], ["02", "Ask", "Ask in plain English — “what’s driving sales?” — or pick a ready-made report.", 558], ["03", "Act", "Get clear next steps, share a print-ready report and track what changed.", 965]];
const FEAT = [
  ["Ask anything, in plain English", "No filters, no pivot tables. Type a question about your store and get a straight answer with the numbers behind it.", 152, 4316, 420, 787],
  ["Proactive alerts", "ITK spots changes before you do and tells you what they mean.", 968, 4316, 320, 1195],
  ["Print-ready reports", "Monthly reviews your team and clients can actually read.", 152, 4780, 320, 379],
  ["Always in sync", "Orders, spend and sessions sync on their own — no CSV exports.", 560, 4780, 320, 787],
  ["Clear next steps", "Every report ends with what went well, what needs attention and what to do next.", 968, 4780, 320, 1195]];
const PLANS = [
  ["Starter", "£0", "first month", "Try ITK on one data source.", "Start free", ["1 data source", "3 Focused Reports", "No card needed"], 149],
  ["Growth", "£79", "/month", "Understand what’s working.", "Choose Growth", ["3 data sources", "Monthly review", "Everything in Starter"], 454],
  ["Plus", "£149", "/month", "Compare channels, report often.", "Choose Plus", ["5 data sources", "Proactive alerts", "Everything in Growth"], 759],
  ["Pro", "£249", "/month", "Every platform, weekly.", "Choose Pro", ["Unlimited sources", "Weekly review", "Everything in Plus"], 1064]];
const FAQS = [
  ["Do I need a developer to set up ITK?", "No. Connect Shopify, Meta Ads, Google Ads or WooCommerce with a few clicks — ITK handles the syncing. Most stores see their first report in about five minutes.", 6442],
  ["Which platforms does ITK connect to?", "Shopify, Meta Ads, Google Ads, Google Analytics 4 and WooCommerce. Starter includes one data source; Growth, Plus and Pro connect more.", 6596],
  ["What happens after my free month?", "Pick the plan that fits — or cancel. You can change plans at any time from Billing & plan.", 6690],
  ["Can I share reports with my team or clients?", "Yes. Every report can be printed or exported as a PDF, and agencies get a workspace for each client.", 6784],
  ["How do I disconnect a platform?", "Open Integrations, choose the platform and select Disconnect. You can reconnect it later from the same screen.", 6878]];
const FOOT = [["Product", 744, ["Features", "Product tour", "Pricing", "FAQ"]], ["Get started", 952, ["Start free", "Sign in", "User manual"]], ["Company", 1160, ["Contact", "Privacy", "Terms"]]];
const W60 = "rgba(255,255,255,.62)";

export default function Itk() {
  const [menu, setMenu] = useState(false);
  const [open, setOpen] = useState(0);
  return (
    <div className="itk" id="top">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <div className="page">
        <div className="mob sticky top-0 z-40 flex items-center justify-between px-5 py-3" style={{ background: "#0b0f2a", color: "#fff" }}>
          <a href="#top" className="font-semibold">ITK</a>
          <button onClick={() => setMenu(!menu)} className="rounded-lg px-4 py-1.5 text-sm font-semibold" style={{ background: "#6d7cf0" }}>{menu ? "Close" : "Menu"}</button>
          {menu && <nav className="absolute left-4 right-4 top-full mt-2 grid gap-3 rounded-xl p-5" style={{ background: "#141a3a" }}>{[...NAV, ["Sign in", "#cta"], ["Start free", "#pricing"]].map(([l, h]) => <a key={l} href={h} onClick={() => setMenu(false)}>{l}</a>)}</nav>}
        </div>

        <Sec id="hero" img="s-hero.jpg" alt="Your store's data, finally talking back — ITK dashboard preview" bg="#0b0f2a">
          <div className="dsk">
            <a href="#top" className="ab" style={{ ...pos(181, 42), fontSize: fs(18, 12), fontWeight: 600, color: "#fff" }}>ITK</a>
            {NAV.map(([l, h, x]) => <a key={l} href={h} className="ab nwd" style={{ ...pos(x, 43), fontSize: fs(14, 10), fontWeight: 500, color: W60 }}>{l}</a>)}
            <a href="#cta" className="ab nwd" style={{ ...pos(1098, 45), fontSize: fs(14, 10), fontWeight: 500, color: W60 }}>Sign in</a>
            <a href="#pricing" className="ab nwd" style={{ ...pos(1195, 44), fontSize: fs(15, 10), fontWeight: 500, color: "#fff" }}>Start free</a>
            <span className="ab nwd" style={{ ...pos(513, 179), fontSize: fs(12, 10), fontWeight: 600, color: "#fff" }}>New</span>
            <a href="#features" className="ab nwd" style={{ ...pos(560, 178), fontSize: fs(14, 10), fontWeight: 500, color: "rgba(255,255,255,.85)" }}>Ask ITK — answers about your store in plain English</a>
          </div>
          <h1 className="sr-only">Your store’s data, finally talking back.</h1>
          <T x={400} y={457} w={640} s={19} min={15} c="rgba(255,255,255,.78)" center lh={1.55}>ITK connects Shopify, Meta Ads and Google, works out what’s driving your sales — and tells you exactly what to do next.</T>
          <div className="text-center lg:text-left">
            <Btn x={508} y={558} c="#fff">Start free — first month on us</Btn>
            <Btn x={803} y={558} k="g" href="#tour" c="#fff">See it in action</Btn>
          </div>
          <div className="flex flex-wrap justify-center gap-3 lg:block" style={{ marginTop: 10 }}>
            {[["First month free", 526], ["No card needed", 670], ["Set up in 5 minutes", 814]].map(([t, x]) => <T key={t} x={x} y={624} s={13} min={12} wt={500} c="rgba(255,255,255,.7)" nw>{t}</T>)}
          </div>
        </Sec>

        <Sec id="how" img="s-steps.jpg" alt="From connected to confident in three steps">
          <T x={620} y={1786 - 1650} w={200} s={11} min={11} c={BLUE} center cls="lbl" nw>How it works</T>
          <T x={380} y={1916 - 1650} w={680} s={18} min={15} c={MUTE} center>No dashboards to build and no spreadsheets to wrangle. Connect once and ITK keeps watching.</T>
          <div className="grid gap-3 sm:grid-cols-3 lg:block" style={{ marginTop: 14 }}>
            {STEPS.map(([n, h, d, x]) => (
              <div key={n} className="card grp">
                <T x={x + 56} y={2101 - 1650} s={13} min={12} wt={600} c={MUTE}>{n}</T>
                <T as="h3" x={x} y={2147 - 1650} s={24} min={19} wt={600} nw lh={1.25}>{h}</T>
                <T x={x} y={2197 - 1650} w={326} s={15} min={14} c={MUTE}>{d}</T>
              </div>
            ))}
          </div>
        </Sec>

        <Sec id="tour" img="s-tour.jpg" alt="Product tour: dashboard, focused reports, analytics and integrations" bg="#060a1c">
          <T x={620} y={2558 - 2450} w={200} s={11} min={11} c="#fff" center cls="lbl" nw>Product tour</T>
          <T x={380} y={2688 - 2450} w={680} s={18} min={15} c="rgba(255,255,255,.7)" center>Switch between the screens your team will use every day.</T>
          <T as="h3" x={120} y={3774 - 2450} s={22} min={18} wt={600} c="#fff" nw>Every channel on one screen</T>
          <T x={450} y={3778 - 2450} w={870} s={16} min={14} c="rgba(255,255,255,.62)">Revenue, ad spend and ROAS from Shopify and Meta Ads in one place — refreshed through the day.</T>
        </Sec>

        <Sec id="features" img="s-feat.jpg" alt="Features: plain-English answers, proactive alerts, reports, sync and next steps">
          <T x={620} y={4070 - 3950} w={200} s={11} min={11} c={BLUE} center cls="lbl" nw>Features</T>
          <T x={380} y={4200 - 3950} w={680} s={18} min={15} c={MUTE} center>Built for busy store owners and the agencies who help them.</T>
          <div className="grid gap-3 sm:grid-cols-2 lg:block" style={{ marginTop: 14 }}>
            {FEAT.map(([h, d, x, y, w, lx]) => (
              <div key={h} className="card grp">
                <T as="h3" x={x} y={y - 3950} s={24} min={19} wt={600} nw lh={1.25} cls={y > 4700 ? "mob" : ""}>{h}</T>
                <T x={x} y={y + 42 - 3950} w={w} s={15} min={14} c={MUTE} cls={y > 4700 ? "mob" : ""}>{d}</T>
              </div>
            ))}
          </div>
        </Sec>

        <Sec id="pricing" img="s-price.jpg" alt="Pricing plans" bg="#fff">
          <T x={620} y={5411 - 5260} w={200} s={11} min={11} c={BLUE} center cls="lbl" nw>Pricing</T>
          <T x={380} y={5541 - 5260} w={680} s={18} min={15} c={MUTE} center>Start free for your first month. Change or cancel any time.</T>
          <div className="grid gap-3 sm:grid-cols-2 lg:block" style={{ marginTop: 14 }}>
            {PLANS.map(([n, p, per, tag, cta, list, x]) => {
              const dark = n === "Plus";
              return (
                <div key={n} className={`card grp ${dark ? "dk" : ""}`}>
                  <T as="h3" x={x} y={5654 - 5260} s={16} min={15} wt={600} c={dark ? "#fff" : INK} nw>{n}</T>
                  {dark && <T x={905} y={5658 - 5260} s={11} min={11} wt={600} c="#fff" nw>Most popular</T>}
                  <p className="ab nwd" style={{ ...pos(x, 5698 - 5260), fontSize: fs(44, 32), fontWeight: 600, color: dark ? "#fff" : INK, lineHeight: 1.2 }}>{p}<span className="lg:hidden" style={{ fontSize: 14, fontWeight: 500, color: dark ? "#c9cef0" : MUTE }}> {per}</span></p>
                  <span className="ab dsk nwd" style={{ ...pos(x + (n === "Starter" ? 64 : n === "Growth" ? 87 : n === "Plus" ? 111 : 117), 5725 - 5260), fontSize: fs(14, 12), fontWeight: 500, color: dark ? "#c9cef0" : MUTE }}>{per}</span>
                  <T x={x} y={5766 - 5260} w={227} s={14} min={13} c={dark ? "#c9cef0" : MUTE}>{tag}</T>
                  <a href="#cta" className={`ab btn c ${dark ? "p" : "l"}`} style={{ ...pos(x - 8, 5820 - 5260, 243), fontSize: fs(14, 13), color: dark ? "#fff" : INK }}>{cta}</a>
                  {list.map((l, j) => <T key={l} x={x + 28} y={5895 + j * 31 - 5260} s={14} min={13} c={dark ? "#e4e7ff" : INK} nw>{l}</T>)}
                </div>
              );
            })}
          </div>
          <div className="card grp" style={{ marginTop: 12 }}>
            <T as="h3" x={213} y={6085 - 5260} s={18} min={16} wt={600} nw>Agency</T>
            <T x={213} y={6115 - 5260} w={600} s={14} min={13} c={MUTE}>Managing several stores? Get a workspace for every client.</T>
            <a href="#cta" className="ab btn d nwd" style={{ ...pos(1183, 6099 - 5260), fontSize: fs(15, 14), color: "#fff" }}>Talk to us</a>
          </div>
        </Sec>

        <Sec id="faq" img="s-faq.jpg" alt="Questions, answered">
          <T x={147} y={6421 - 6300} s={11} min={11} c={BLUE} cls="lbl" nw>FAQ</T>
          <T x={120} y={6594 - 6300} w={292} s={16} min={14} c={MUTE}>Can’t find what you’re looking for? We’re happy to help.</T>
          <a href="mailto:hello@itk.example?subject=ITK%20question" className="ab btn l nwd" style={{ ...pos(143, 6679 - 6300), fontSize: fs(15, 14), color: INK }}>Contact us</a>
          <div style={{ marginTop: 14 }}>
            {FAQS.map(([q, a, y], i) => (
              <div key={q} className="faq">
                <button onClick={() => setOpen(open === i ? -1 : i)} className="ab text-left nwd" style={{ ...pos(489, y - 6300, 760), fontSize: fs(18, 15), fontWeight: 600, color: INK, background: "none", border: 0, cursor: "pointer", fontFamily: "inherit" }}>{q}</button>
                {(i === 0 || open === i) && <p className={`ab ${i === 0 ? "" : "lg:hidden"}`} style={{ ...pos(489, 6485 - 6300, 802), fontSize: fs(15, 14), color: MUTE, lineHeight: 1.55 }}>{a}</p>}
              </div>
            ))}
          </div>
        </Sec>

        <Sec id="cta" img="s-cta.jpg" alt="Ask your store anything">
          <div className="rounded-2xl p-5 text-center lg:rounded-none lg:p-0" style={{ background: "#1b1f4b" }}>
            <T x={461} y={7397 - 7100} w={520} s={18} min={15} c="rgba(255,255,255,.78)" center>Start free today. Your first month is on us — no card needed.</T>
            <Btn x={621} y={7464 - 7100} c="#fff">Start free</Btn>
            <Btn x={772} y={7464 - 7100} k="g" href="#top" c="#fff">Sign in</Btn>
          </div>
        </Sec>

        <Sec id="footer" img="s-foot.jpg" alt="ITK footer" bg="#060a1c">
          <T x={162} y={7797 - 7660} s={20} min={16} wt={600} c="#fff" nw lh={1.2}>ITK</T>
          <T x={120} y={7844 - 7660} w={320} s={14} min={13} c={W60}>Data with direction. Plain-English answers for online stores and the agencies who run them.</T>
          <div className="grid grid-cols-3 gap-3 lg:block" style={{ marginTop: 14 }}>
            {FOOT.map(([h, x, ls]) => (
              <div key={h} className="grp">
                <T x={x} y={7796 - 7660} s={13} min={13} wt={600} c="#fff" nw>{h}</T>
                {ls.map((l, j) => <a key={l} href="#top" className="ab nwd" style={{ ...pos(x, 7828 + j * 34 - 7660), fontSize: fs(14, 13), color: W60 }}>{l}</a>)}
              </div>
            ))}
          </div>
          <T x={120} y={8065 - 7660} s={13} min={12} c={W60} nw>© 2026 ITK. All rights reserved.</T>
          <T x={946} y={8065 - 7660} w={374} s={13} min={12} c={W60} nw>Made for Shopify, Meta Ads, Google &amp; WooCommerce stores</T>
        </Sec>
      </div>
    </div>
  );
}
