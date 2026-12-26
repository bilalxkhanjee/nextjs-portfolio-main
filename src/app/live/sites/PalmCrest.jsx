"use client";
import { useState } from "react";
import "@fontsource/kaushan-script/400.css";
import "@fontsource/dm-sans/400.css";
import "@fontsource/dm-sans/500.css";
import "@fontsource/dm-sans/700.css";

// Coded from the "1920w light" (Condo 8) Figma design — a variant of the Cortez Villas condo site,
// rebranded as Palm Crest Villas with its own palm wordmark. Aerial photos, cards, notched
// section shapes and pills are the design itself captured with text hidden; all copy is live code.
const A = (f) => `/live/palm-crest/${f}`;
const BLUE = "#0177ff";
const u = (n) => `calc(${n} * var(--u))`;
const fs = (n, min) => `max(${min}px, calc(${n} * var(--u)))`;
const KS = { fontFamily: "'Kaushan Script', cursive", textTransform: "uppercase", lineHeight: 1.05 };
const CSS = `
.pcv{--u:calc(min(100vw,1920px)/1920);font-family:'DM Sans',system-ui,sans-serif;color:#111;background:#fff;overflow-x:hidden}
.pcv .sec{position:relative}
.pcv .layer{padding:24px 20px 36px}
.pcv .ab{display:block}.pcv .ab+.ab{margin-top:14px}
.pcv .lnk{position:relative;display:inline-block;font-weight:500;white-space:nowrap}
@media(min-width:1024px){
  .pcv .layer{position:absolute;inset:0;padding:0}
  .pcv .ab{position:absolute;left:var(--x);top:var(--y);width:var(--w,auto);margin:0!important}
  .pcv .ab.c{left:0;right:0;text-align:center}
  .pcv .lnk::before{content:"";position:absolute;inset:-16px -60px -16px -26px}
  .pcv .mob{display:none!important}
}
@media(max-width:1023px){
  .pcv .ab.c{text-align:center}.pcv .dsk{display:none!important}
  .pcv .lnk{background:${BLUE};color:#fff!important;border-radius:999px;padding:10px 22px}
  .pcv .dk{color:#111!important}
  .pcv .card{background:#0d2440;border-radius:14px;padding:16px;color:#fff}
}
`;
const pos = (x, y, w) => ({ "--x": u(x), "--y": u(y), ...(w ? { "--w": u(w) } : {}) });
function Sec({ id, img, alt, children }) {
  return <section id={id} className="sec"><img src={A(img)} alt={alt} className="block w-full" /><div className="layer">{children}</div></section>;
}
function Logo({ dark }) {
  const c = dark ? "#0d2440" : "#fff";
  return (
    <span className="inline-flex items-center" style={{ gap: u(10), color: c }}>
      <svg viewBox="0 0 40 40" style={{ width: fs(42, 30), height: fs(42, 30) }} aria-hidden>
        <path d="M20 37V17" stroke={c} strokeWidth="2.4" strokeLinecap="round" />
        <path d="M20 17c-2-6-8-8-14-6 5 0 9 2 14 6zM20 17c2-6 8-8 14-6-5 0-9 2-14 6zM20 17c-5-3-11-2-14 3 4-2 9-3 14-3zM20 17c5-3 11-2 14 3-4-2-9-3-14-3zM20 17c0-6-3-10-7-12 4 4 6 8 7 12z" fill={BLUE} />
        <path d="M6 37h28" stroke={c} strokeWidth="2.4" strokeLinecap="round" />
      </svg>
      <span className="leading-none">
        <span className="block" style={{ fontFamily: "'Kaushan Script', cursive", fontSize: fs(24, 18) }}>Palm Crest</span>
        <span className="block" style={{ fontSize: fs(11, 9), letterSpacing: ".4em", fontWeight: 700, marginTop: u(3) }}>VILLAS · CONDO 8</span>
      </span>
    </span>
  );
}
const NAME = "Palm Crest Villas Condo 8";
const LOREM = "Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.";
const SHORT = "Lorem Ipsum is simply dummy text of the printing and typesetting industry.";
const NAV = [["Home", "#top", 767], ["About", "#about", 864], ["Amenities", "#amenities", 963], ["Events", "#events", 1096]];

export default function PalmCrest() {
  const [menu, setMenu] = useState(false);
  return (
    <div className="pcv" id="top">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <div className="mob sticky top-0 z-40 flex items-center justify-between bg-white/95 px-5 py-3 shadow-sm">
        <a href="#top"><Logo dark /></a>
        <button onClick={() => setMenu(!menu)} className="rounded-full px-4 py-2 text-sm text-white" style={{ background: BLUE }}>{menu ? "Close" : "Menu"}</button>
        {menu && <nav className="absolute left-4 right-4 top-full mt-2 grid gap-3 rounded-2xl bg-white p-5 shadow-lg">{[...NAV, ["Owner Portal", "#start"]].map(([l, h]) => <a key={l} href={h} onClick={() => setMenu(false)}>{l}</a>)}</nav>}
      </div>

      <Sec id="hero" img="s-hero.jpg" alt="Aerial view of the villas and pool">
        <a href="#top" className="ab dsk" style={pos(160, 28)}><Logo /></a>
        {NAV.map(([l, h, x]) => <a key={l} href={h} className="ab dsk text-white hover:text-[#9cc8ff]" style={{ ...pos(x, 45), fontSize: fs(18, 13), fontWeight: 500 }}>{l}</a>)}
        <a href="#start" className="ab dsk lnk text-white" style={{ ...pos(1604, 44), fontSize: fs(18, 13) }}>Owner Portal</a>
        <h1 className="ab dk text-white" style={{ ...pos(160, 505, 1024), ...KS, fontSize: fs(85, 34), lineHeight: 0.95 }}>Welcome to {NAME}</h1>
        <p className="ab dk text-white" style={{ ...pos(171, 728), fontSize: fs(20, 15), fontWeight: 500 }}>Lorem Ipsum</p>
        <p className="ab dk text-white" style={{ ...pos(171, 782, 469), fontSize: fs(20, 15), fontWeight: 500, lineHeight: 1.3 }}>{LOREM}</p>
        <a href="#about" className="ab lnk text-white" style={{ ...pos(785, 823), fontSize: fs(18, 13) }}>View All</a>
        {[1332, 1585, 1838].map((x) => <p key={x} className="ab dsk text-white" style={{ ...pos(x, 836, 207), fontSize: fs(12, 9), fontWeight: 500, lineHeight: 1.35 }}>Palm Crest Condominiums is a 55+ community offering residents…</p>)}
      </Sec>

      <Sec id="about" img="s-about.jpg" alt="Resort-style pools at Palm Crest">
        <p className="ab c" style={{ ...pos(0, 198), fontSize: fs(16, 13), fontWeight: 500, color: "#5f5f5f" }}>About Us</p>
        <h2 className="ab c" style={{ ...pos(0, 225), ...KS, fontSize: fs(40, 26), color: BLUE }}>{NAME}:</h2>
        <div className="ab c lg:px-[calc(494*var(--u))]" style={{ ...pos(0, 278), fontSize: fs(18, 15), lineHeight: 1.4, color: "#000" }}>
          <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry’s standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged.</p>
          <p style={{ marginTop: u(20) }}>It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.</p>
        </div>
        <div className="ab c lg:contents"><a href="#amenities" className="ab lnk" style={{ ...pos(903, 472), fontSize: fs(18, 13), color: BLUE }}>Read More</a></div>
      </Sec>

      <Sec id="amenities" img="s-amen.jpg" alt="Community amenities">
        <h2 className="ab" style={{ ...pos(160, 67, 836), ...KS, fontSize: fs(40, 26), color: BLUE }}>Amenities and Conveniences:</h2>
        <p className="ab" style={{ ...pos(160, 123, 868), fontSize: fs(20, 15), fontWeight: 500, lineHeight: 1.3 }}>{LOREM}</p>
        {[180, 587, 995, 1402].map((x, i) => (
          <div key={x} className="ab card" style={{ ...pos(x, 543, 339), color: "#fff" }}>
            <p style={{ fontSize: fs(22, 17), fontWeight: 700 }}>{["Clubhouse", "Resort Pool", "Lap Pool", "Palm Courtyard"][i]}</p>
            <p style={{ fontSize: fs(17, 14), fontWeight: 500, lineHeight: 1.3, marginTop: u(6) }}>{SHORT}</p>
            <a href="#amenities" className="lnk mob" style={{ marginTop: 12 }}>Read More</a>
          </div>
        ))}
        {[180, 587, 995, 1402].map((x) => <a key={x} href="#amenities" className="ab dsk lnk text-white" style={{ ...pos(x + 19, 630), fontSize: fs(14, 12) }}>Read More</a>)}
        <div className="ab c lg:contents"><a href="#amenities" className="ab lnk" style={{ ...pos(916, 741), fontSize: fs(18, 13), color: BLUE }}>View All</a></div>
      </Sec>

      <Sec id="events" img="s-events.jpg" alt="Upcoming community events">
        <h2 className="ab c" style={{ ...pos(0, 32), ...KS, fontSize: fs(40, 26), color: BLUE }}>Upcoming Events</h2>
        {[144, 497, 849].map((y) => (
          <div key={y} className="lg:contents mt-5 block">
            <div className="ab dsk text-center text-white" style={{ ...pos(175, y, 34), lineHeight: 1 }}>
              <span className="block" style={{ fontSize: fs(11, 8), fontWeight: 600 }}>APR</span>
              <span className="block" style={{ fontSize: fs(28, 16), fontWeight: 700 }}>26</span>
            </div>
            <p className="ab" style={{ ...pos(160, y + 69, 760), fontSize: fs(22, 17), fontWeight: 700, color: "#000" }}><span className="mob">Apr 26 · </span>Lorem Ipsum is simply dummy text of the printing</p>
            <p className="ab" style={{ ...pos(160, y + 117, 719), fontSize: fs(18, 14), lineHeight: 1.45, color: "#6a6a6a" }}>{LOREM}</p>
            <a href="#events" className="ab lnk" style={{ ...pos(192, y + 229), fontSize: fs(18, 13), color: BLUE }}>Read More</a>
          </div>
        ))}
        <div className="ab c lg:contents"><a href="#events" className="ab lnk" style={{ ...pos(916, 1171), fontSize: fs(18, 13), color: BLUE }}>View All</a></div>
      </Sec>

      <Sec id="start" img="s-start.jpg" alt="Villas along 32nd Avenue West">
        <h2 className="ab c dk text-white" style={{ ...pos(0, 108), ...KS, fontSize: fs(40, 26) }}>Get Started</h2>
        <p className="ab c dk text-white lg:px-[calc(568*var(--u))]" style={{ ...pos(0, 190), fontSize: fs(20, 15), fontWeight: 500, lineHeight: 1.3 }}>{LOREM}</p>
        <div className="ab c lg:contents"><a href="#top" className="ab lnk text-white" style={{ ...pos(892, 295), fontSize: fs(18, 13) }}>Owner Portal</a></div>
      </Sec>

      <Sec id="footer" img="s-foot.jpg" alt="Footer">
        <div className="ab c" style={pos(0, 24)}><Logo dark /></div>
        <p className="ab c lg:px-[calc(524*var(--u))]" style={{ ...pos(0, 110), fontSize: fs(20, 14), fontWeight: 500, lineHeight: 1.3 }}>{LOREM}</p>
        {NAV.map(([l, h, x]) => <a key={l} href={h} className="ab dsk hover:text-[#0177ff]" style={{ ...pos(x, 183), fontSize: fs(18, 13), fontWeight: 500, color: "#222" }}>{l}</a>)}
        <p className="ab" style={{ ...pos(579, 228), fontSize: fs(19, 14) }}>USA</p>
        <a href="tel:123456789" className="ab" style={{ ...pos(871, 236), fontSize: fs(18, 14) }}>123-456-789</a>
        <a href="mailto:Example123@gmail.com" className="ab" style={{ ...pos(1203, 238), fontSize: fs(18, 14) }}>Example123@gmail.com</a>
        <p className="ab" style={{ ...pos(160, 383), fontSize: fs(21, 13), fontWeight: 500, color: "#111" }}>All Rights Reserved © 2025 {NAME}.</p>
        <p className="ab" style={{ ...pos(1427, 383), fontSize: fs(21, 13), fontWeight: 500 }}><a href="#">Privacy Policy</a> | <a href="#">Terms of Service</a></p>
      </Sec>
    </div>
  );
}
