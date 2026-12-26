"use client";
import { useState } from "react";
import "@fontsource/quicksand/500.css";
import "@fontsource/quicksand/600.css";
import "@fontsource/quicksand/700.css";
import "@fontsource/inter/400.css";

// Coded from "web" (MangoMan browser) in the Figma file. Browser mockups, the mascot, feature screens,
// comparison icons, the yellow-highlight headlines and the rating badge are the design captured with its
// live text hidden; navigation, stats labels, comparison rows, features, FAQ, download CTA and footer are live code.
const A = (f) => `/live/mangoman/${f}`;
const u = (n) => `calc(${n} * var(--u))`;
const fs = (n, min) => `max(${min}px, calc(${n} * var(--u)))`;
const Y = "#ffcb24";
const DARK = "#0d1117";
const CSS = `
.mgm{--u:calc(min(100vw,1920px)/1920);font-family:Quicksand,sans-serif;color:#fff;background:${DARK};overflow-x:hidden}
.mgm .sec{position:relative}
.mgm .layer{padding:22px 20px 34px}
.mgm .ab{display:block}.mgm .ab+.ab{margin-top:10px}
.mgm .grp>.ab+.ab{margin-top:6px}
.mgm .pill{display:inline-block;padding:12px 26px;border-radius:999px;font-weight:700;white-space:nowrap;margin-top:12px}
.mgm .pill.y{background:${Y};color:${DARK}}
.mgm .faq{background:#141822;border-radius:12px;padding:14px 16px}
.mgm .faq.on{border:1px solid ${Y}}
.mgm .faq+.faq{margin-top:8px}
.mgm .row{display:flex;justify-content:space-between;border-bottom:1px solid #222a36;padding:8px 0}
@media(min-width:1024px){
  .mgm .layer{position:absolute;inset:0;padding:0}
  .mgm .ab{position:absolute;left:var(--x);top:var(--y);width:var(--w,auto);margin:0!important}
  .mgm .ab.c{text-align:center}
  .mgm .pill{background:transparent!important;padding:0;border-radius:0;margin:0}
  .mgm .faq{background:transparent;padding:0;border:0!important}
  .mgm .row{display:block;border:0;padding:0}
  .mgm .mob{display:none!important}
  .mgm .nwd{white-space:nowrap}
}
@media(max-width:1023px){.mgm .dsk{display:none!important}.mgm .ab.c{text-align:center}}
`;
const pos = (x, y, w) => ({ "--x": u(x), "--y": u(y), ...(w ? { "--w": u(w) } : {}) });
function Sec({ id, img, alt, children }) {
  return <section id={id} className="sec"><img src={A(img)} alt={alt} className="block w-full" /><div className="layer">{children}</div></section>;
}
const T = ({ x, y, w, s, min = 13, wt = 600, c, center, lh = 1.45, nw, as: Tag = "p", style, children }) => (
  <Tag className={`ab ${center ? "c" : ""} ${nw ? "nwd" : ""}`} style={{ ...pos(x, y, w), fontSize: fs(s, min), fontWeight: wt, color: c, lineHeight: lh, ...style }}>{children}</Tag>
);
const NAV = [["Home", "#top", 784], ["Browser", "#features", 877], ["FAQ", "#faq", 973], ["Get Help", "#footer", 1046]];
const STATS = [["Servers Available", 234, 1916], ["Countries For Proxy", 234, 2026], ["Faster Than Others", 463, 1916], ["Safe & Secure", 463, 2026]];
const ROWS = ["Invasive Ads Blocked", "Cross Site Trackers Blocked", "Third Party Cookie Tracking Blocked", "Malware & Phishing Protection", "Latest Web3 Updates", "Anonymized Network Routing (Tor Mode)"];
const ROW_Y = [4344, 4442, 4539, 4636, 4734, 4831];
const DESC = "By Default, Brave Blocks Trackers & Ads On The Websites You Visit, Keeping You More Private Online.";
const ADV = [["Built-In Proxy", 364, 277], ["Super Fast Mode", 830, 770], ["Passwords Manager", 1298, 1263]];
const IMPORT = "Import Bookmarks And Extensions From Your Old Browser In One Click.";
const FAQS = [["Is It Safe To Use MangoMan Browser", 6721], ["How To Download?", 6891], ["Does It Have A Built-In VPN Proxy Available?", 7004], ["Is It Safe To Use MangoMan Browser", 7117], ["How To Download?", 7230], ["Does It Have A Built-In VPN Proxy Available?", 7343]];

export default function MangoMan() {
  const [menu, setMenu] = useState(false);
  const [open, setOpen] = useState(0);
  return (
    <div className="mgm" id="top">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <div className="mob sticky top-0 z-40 flex items-center justify-between px-5 py-3" style={{ background: DARK, borderBottom: "1px solid #222" }}>
        <a href="#top" className="text-xl font-bold">Mango<span style={{ fontWeight: 500 }}>Man</span></a>
        <button onClick={() => setMenu(!menu)} className="rounded-full px-4 py-1.5 text-sm font-bold" style={{ background: Y, color: DARK }}>{menu ? "Close" : "Menu"}</button>
        {menu && <nav className="absolute left-4 right-4 top-full mt-2 grid gap-3 rounded-xl p-5" style={{ background: "#141822" }}>{[...NAV, ["Download MM", "#download"], ["Try MM Search", "#top"]].map(([l, h]) => <a key={l} href={h} onClick={() => setMenu(false)}>{l}</a>)}</nav>}
      </div>

      <Sec id="hero" img="s-hero.jpg" alt="MangoMan browser new tab with search, most visited sites and privacy stats">
        <div className="dsk">
          {NAV.map(([l, h, x], i) => <a key={l} href={h} className="ab nwd" style={{ ...pos(x, 45), fontSize: fs(21, 10), fontWeight: 700, color: i === 0 ? Y : "#fff" }}>{l}</a>)}
          <a href="#download" className="ab c nwd" style={{ ...pos(1319, 45, 208), fontSize: fs(21, 10), fontWeight: 700, color: DARK }}>Download MM</a>
          <a href="#top" className="ab c nwd" style={{ ...pos(1544, 45, 215), fontSize: fs(21, 10), fontWeight: 700, color: "#fff" }}>Try MM Search</a>
        </div>
        <h1 className="sr-only">MangoMan — the private web3 browser</h1>
      </Sec>

      <Sec id="safer" img="s-stay.jpg" alt="Stay safer online with MangoMan browser — proxy settings screen">
        <div className="grid grid-cols-2 gap-3 lg:block">
          {STATS.map(([l, x, y]) => <T key={l} x={x} y={y - 1469} s={21} min={13} wt={500} nw>{l}</T>)}
        </div>
      </Sec>

      <Sec id="features" img="s-feat.jpg" alt="MangoMan feature screens: password manager, accessibility, extensions, proxy and more" />

      <Sec id="compare" img="s-compare.jpg" alt="Comparison of MangoMan against Safari, Chrome, Brave and Firefox">
        <T x={260} y={4215 - 3830} s={32} min={16} wt={700} nw>Browser</T>
        <div style={{ marginTop: 10 }}>
          {ROWS.map((r, i) => <div key={r} className="row"><T x={259} y={ROW_Y[i] - 3830} s={32} min={14} wt={600} nw>{r}</T></div>)}
        </div>
      </Sec>

      <Sec id="advanced" img="s-adv.jpg" alt="Advanced features: built-in proxy, super fast mode, password manager">
        <T as="h2" x={460} y={5219 - 5057} w={1000} s={53} min={26} wt={700} center nw>Advanced Features</T>
        <div className="grid gap-4 sm:grid-cols-3 lg:block" style={{ marginTop: 14 }}>
          {ADV.map(([h, x, dx]) => (
            <div key={h} className="grp">
              <T as="h3" x={dx} y={5794 - 5057} w={381} s={32} min={17} wt={700} center nw>{h}</T>
              <T x={dx} y={5856 - 5057} w={381} s={21} min={13} wt={500} center lh={1.6}>{DESC}</T>
            </div>
          ))}
        </div>
      </Sec>

      <Sec id="faq" img="s-join.jpg" alt="">
        <T as="h2" x={251} y={6322 - 6162} w={1419} s={53} min={24} wt={700} center lh={1.3}>Join The More Than 50 Million People (And Counting) Who Trust Brave For A Faster, Safer Web</T>
        <T x={605} y={6488 - 6162} w={711} s={21} min={13} wt={500} center>{IMPORT}</T>
        <div id="download" className="text-center lg:text-left"><a href="#download" className="ab pill y c" style={{ ...pos(738, 6574 - 6162, 360), fontSize: fs(27, 15), color: DARK }}>Download Mango Browser</a></div>
        <div style={{ marginTop: 16 }}>
          {FAQS.map(([q, y], i) => (
            <div key={i} className={`faq ${open === i ? "on" : ""}`}>
              <button onClick={() => setOpen(open === i ? -1 : i)} className="ab text-left nwd" style={{ ...pos(266, y - 6162, 1000), fontSize: fs(27, 15), fontWeight: 700, color: "#fff", background: "none", border: 0, cursor: "pointer", fontFamily: "inherit" }}>{q}</button>
              {(i === 0 || open === i) && <p className={`ab ${i === 0 ? "" : "lg:hidden"}`} style={{ ...pos(266, 6776 - 6162, 900), fontSize: fs(21, 13), fontWeight: 500, lineHeight: 1.5 }}>{IMPORT}</p>}
            </div>
          ))}
        </div>
      </Sec>

      <Sec id="footer" img="s-foot.jpg" alt="MangoMan footer with Google rating badge">
        <T x={234} y={7823 - 7568} w={413} s={24} min={14} wt={400} lh={1.5} style={{ fontFamily: "Inter, sans-serif" }}>Nunc ut egestas dolor dignissim vulputate mollis sem.</T>
        <div className="grid grid-cols-2 gap-4 lg:block" style={{ marginTop: 14 }}>
          <div className="grp">
            <T x={781} y={7729 - 7568} s={27} min={16} wt={700} nw>Quick Links:</T>
            {[["Home", "#top"], ["Contact Us", "#footer"], ["Privacy Policy", "#footer"], ["Terms & Conditions", "#footer"]].map(([l, h], j) => <a key={l} href={h} className="ab nwd" style={{ ...pos(781, [7790, 7843, 7897, 7950][j] - 7568), fontSize: fs(19, 13), fontWeight: 600, color: "#fff" }}>{l}</a>)}
          </div>
          <div className="grp">
            <T x={1087} y={7729 - 7568} s={27} min={16} wt={700} nw>Contact Us:</T>
            <T x={1087} y={7783 - 7568} s={19} min={12} wt={700} c={Y} nw>MAIL:</T>
            <a href="mailto:info@mangoman.com" className="ab nwd" style={{ ...pos(1087, 7815 - 7568), fontSize: fs(19, 13), fontWeight: 600, color: "#fff" }}>info@mangoman.com</a>
            <T x={1087} y={7862 - 7568} s={19} min={12} wt={700} c={Y} nw>PHONE:</T>
            <a href="tel:03301243083" className="ab nwd" style={{ ...pos(1087, 7894 - 7568), fontSize: fs(19, 13), fontWeight: 600, color: "#fff" }}>0330 1243083</a>
          </div>
        </div>
        <T x={706} y={8067 - 7568} w={509} s={21} min={12} wt={400} center nw style={{ fontFamily: "Inter, sans-serif" }}>Copyright © 2023 Mango Man All Rights Reserved</T>
      </Sec>
    </div>
  );
}
