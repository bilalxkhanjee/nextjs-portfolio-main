"use client";
import { useState } from "react";
import "@fontsource/outfit/500.css";
import "@fontsource/outfit/600.css";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/inter/700.css";

// Coded from "Desktop - 26" (Take Off Yachts) in the Figma file. The yacht renders, banner photo,
// giant wordmark, yacht cards with prices, app mock-ups, store badges and icons are the design captured
// with its live text hidden; navigation, headings, experience cards, journal, listing CTA and footer are
// live code.
const A = (f) => `/live/take-off-yachts/${f}`;
const u = (n) => `calc(${n} * var(--u))`;
const fs = (n, min) => `max(${min}px, calc(${n} * var(--u)))`;
const HD = "Outfit, sans-serif";
const SAIL = "Sail the azure waters in style aboard our meticulously crafted yacht, equipped with opulent amenities and a professional crew to cater to your every need.";
const CSS = `
.toy{--u:calc(min(100vw,1920px)/1920);font-family:Inter,sans-serif;color:#000;background:#fff;overflow-x:hidden}
.toy .sec{position:relative}
.toy .layer{padding:20px 18px 30px}
.toy .ab{display:block}.toy .ab+.ab{margin-top:10px}
.toy .grp>.ab+.ab{margin-top:6px}
.toy .hd{font-family:${HD};font-weight:600}
.toy .cap{text-transform:capitalize}
@media(min-width:1024px){
  .toy .layer{position:absolute;inset:0;padding:0}
  .toy .ab{position:absolute;left:var(--x);top:var(--y);width:var(--w,auto);margin:0!important}
  .toy .ab.c{text-align:center}
  .toy .mob{display:none!important}
}
@media(max-width:1023px){.toy .dsk{display:none!important}}
`;
const pos = (x, y, w) => ({ "--x": u(x), "--y": u(y), ...(w ? { "--w": u(w) } : {}) });
function Sec({ id, img, alt, children }) {
  return <section id={id} className="sec"><img src={A(img)} alt={alt} className="block w-full" /><div className="layer">{children}</div></section>;
}
const T = ({ x, y, w, s, min = 13, wt = 400, c, hd, cap, center, lh = 1.45, as: Tag = "p", children }) => (
  <Tag className={`ab ${hd ? "hd" : ""} ${cap ? "cap" : ""} ${center ? "c" : ""}`} style={{ ...pos(x, y, w), fontSize: fs(s, min), fontWeight: hd ? 600 : wt, color: c, lineHeight: lh }}>{children}</Tag>
);
const EXP = [["Top Experiences", 277], ["alternative payments", 772], ["add-on services", 1267]];
const LINKS = ["Home", "About", "Contact", "FAQs", "Blog"];

export default function TakeOffYachts() {
  const [menu, setMenu] = useState(false);
  return (
    <div className="toy" id="top">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <div className="mob sticky top-0 z-40 flex items-center justify-between bg-white px-5 py-3 shadow-sm">
        <a href="#top" className="hd uppercase">Take Off Yachts</a>
        <button onClick={() => setMenu(!menu)} className="rounded-full border border-black px-4 py-1.5 text-sm">{menu ? "Close" : "Menu"}</button>
        {menu && <nav className="absolute left-4 right-4 top-full mt-2 grid gap-3 rounded-xl bg-white p-5 shadow-lg">{["Featured Yachts", "Top Experiences", "Journal", "List Your Yacht"].map((l, i) => <a key={l} href={["#yachts", "#experiences", "#journal", "#list"][i]} onClick={() => setMenu(false)}>{l}</a>)}</nav>}
      </div>

      <Sec id="hero" img="s-hero.jpg" alt="Superyacht under the Take Off Yachts wordmark">
        <div className="dsk">
          <a href="#top" className="ab hd uppercase" style={{ ...pos(285, 54), fontSize: fs(24, 13) }}>Take Off Yachts</a>
          <p className="ab uppercase" style={{ ...pos(285, 90), fontSize: fs(12, 8), fontWeight: 500, letterSpacing: ".5em", fontFamily: HD }}>yacht rental</p>
          {[["Where?", 682], ["When?", 857], ["Who?", 1032]].map(([l, x]) => <button key={l} className="ab text-left" style={{ ...pos(x, 64), fontSize: fs(21, 12), fontWeight: 600 }}>{l}</button>)}
          <a href="#yachts" className="ab" style={{ ...pos(1598, 67), fontSize: fs(21, 12), fontWeight: 600 }}>Search</a>
        </div>
        <T as="h1" x={319} y={333} w={600} s={64} min={26} c="#fff" hd cap lh={1.2}>The best yacht<br />booking platform</T>
      </Sec>

      <Sec id="app" img="s-app.jpg" alt="Maximize your experience with our mobile app" />

      <Sec id="yachts" img="s-yachts.jpg" alt="Featured yachts">
        <T as="h2" x={229} y={3220 - 3150} w={402} s={53} min={26} hd cap>Featured yachts</T>
      </Sec>

      <Sec id="app-banner" img="s-banner.jpg" alt="Take Off Yachts mobile app" />

      <Sec id="experiences" img="s-exp.jpg" alt="Top experiences">
        <T as="h2" x={214} y={5027 - 4950} w={500} s={53} min={26} hd cap>Top Experiences</T>
        <a href="#experiences" className="ab" style={{ ...pos(1621, 5046 - 4950), fontSize: fs(21, 13), fontWeight: 700 }}>SEE ALL</a>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:block" style={{ marginTop: 10 }}>
          {[230, 611, 993, 1374].map((x) => <T key={x} x={x} y={5482 - 4950} w={320} s={27} min={14} wt={500} cap>Luxury speedboat tour</T>)}
        </div>
        <div className="grid gap-4 sm:grid-cols-3 lg:block" style={{ marginTop: 16 }}>
          {EXP.map(([t, x]) => (
            <div key={t} className="grp">
              <T as="h3" x={x} y={5787 - 4950} w={378} s={32} min={19} hd cap lh={1.2}>{t}</T>
              <T x={x} y={5825 - 4950} w={345} s={21} min={14} cap lh={1.7}>{SAIL}</T>
            </div>
          ))}
        </div>
      </Sec>

      <Sec id="journal" img="s-journal.jpg" alt="Journal">
        <T as="h2" x={234} y={6188 - 6100} w={300} s={53} min={26} hd>Journal</T>
        <a href="#journal" className="ab" style={{ ...pos(1601, 6207 - 6100), fontSize: fs(21, 13), fontWeight: 700 }}>SEE ALL</a>
        <div className="grid gap-5 sm:grid-cols-3 lg:block" style={{ marginTop: 14 }}>
          {[234, 728, 1222].map((x) => (
            <article key={x} className="grp">
              <T x={x} y={6644 - 6100} s={21} min={13}>Jun 23, 2024</T>
              <T as="h3" x={x} y={6703 - 6100} w={466} s={32} min={19} hd cap lh={1.2}>Unleash the best potential</T>
              <T x={x} y={6741 - 6100} w={466} s={21} min={14} cap lh={1.7}>Sail the azure waters in style aboard our meticulously crafted yacht, equipped with opulent amenities and a professional crew...</T>
              <a href="#journal" className="ab" style={{ ...pos(x, 6875 - 6100), fontSize: fs(21, 13), fontWeight: 700 }}>READ MORE</a>
            </article>
          ))}
        </div>
      </Sec>

      <Sec id="list" img="s-list.jpg" alt="List your yachts and experiences">
        <T as="h2" x={405} y={7131 - 7000} w={700} s={43} min={22} hd cap>List your yachts and experiences</T>
        <T x={319} y={7207 - 7000} w={1283} s={21} min={14} cap lh={1.7}>Sail the azure waters in style aboard our meticulously crafted yacht, equipped with opulent amenities and a professional crew Sail the azure waters in style aboard our meticulously crafted yacht.</T>
      </Sec>

      <Sec id="footer" img="s-foot.jpg" alt="Take Off Yachts footer">
        <T x={233} y={7661 - 7500} s={40} min={22} hd cap>TAKE OFF YACHTS</T>
        <T x={233} y={7729 - 7500} w={412} s={21} min={14} cap lh={1.7}>Jennys bilge blimey cutlass seas o&apos;nine on. Sail lass coffer yarr gangway fluke bucko buccaneer killick.</T>
        <div className="grid grid-cols-2 gap-4 lg:block" style={{ marginTop: 16 }}>
          {[1032, 1553].map((x) => (
            <div key={x} className="grp">
              <T x={x} y={7661 - 7500} s={27} min={16} wt={600}>Quicklinks</T>
              {LINKS.map((l, i) => <a key={l} href="#top" className="ab cap hover:underline" style={{ ...pos(x, 7725 + i * 47.5 - 7500), fontSize: fs(21, 13), fontWeight: 600, textTransform: l === "fAQs" ? "none" : undefined }}>{l === "fAQs" ? "FAQs" : l}</a>)}
            </div>
          ))}
        </div>
        <T x={560} y={8069 - 7500} w={800} s={24} min={13} center>Copyright © 2024 takeoffyachts.com All Rights Reserved</T>
      </Sec>
    </div>
  );
}
