"use client";
import { useState } from "react";
import "@fontsource/syne/700.css";
import "@fontsource/plus-jakarta-sans/400.css";
import "@fontsource/plus-jakarta-sans/500.css";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";

// Coded from "Home" (Netra, a Web 3.0 agency) in the Figma file. The glow backgrounds, logos, giant
// background words, glass stack chips, cards, icons and form fields are the design captured with its live
// text hidden; navigation, headline, stats, service lists, portfolio cards, contact details, form and
// footer are live code.
const A = (f) => `/live/netra/${f}`;
const u = (n) => `calc(${n} * var(--u))`;
const fs = (n, min) => `max(${min}px, calc(${n} * var(--u)))`;
const BLUE = "#006eef";
const SY = "Syne, sans-serif";
const PJ = "'Plus Jakarta Sans', sans-serif";
const CSS = `
.ntr{--u:calc(min(100vw,1920px)/1920);font-family:${PJ};color:#fff;background:#000a1e;overflow-x:hidden}
.ntr .sec{position:relative}
.ntr .layer{padding:22px 20px 34px}
.ntr .ab{display:block}.ntr .ab+.ab{margin-top:10px}
.ntr .grp>.ab+.ab{margin-top:6px}
.ntr .sy{font-family:${SY};font-weight:700;letter-spacing:-.015em}
.ntr .pill{display:inline-block;padding:10px 22px;border-radius:999px;background:${BLUE};margin-top:12px}
.ntr .fld{display:block;width:100%;margin-top:10px;padding:12px 14px;border-radius:12px;background:#0a1124;border:0;color:#fff;font:inherit}
.ntr .fld::placeholder{color:#fff}
@media(min-width:1024px){
  .ntr .layer{position:absolute;inset:0;padding:0}
  .ntr .ab{position:absolute;left:var(--x);top:var(--y);width:var(--w,auto);margin:0!important}
  .ntr .pill{background:transparent;padding:0;border-radius:0}
  .ntr .fld{position:absolute;left:var(--x);top:var(--y);width:var(--w);height:var(--h);margin:0;background:transparent;padding:0 ${u(28)};outline:none}
  .ntr .mob{display:none!important}
  .ntr .nw{white-space:nowrap}
}
@media(max-width:1023px){.ntr .dsk{display:none!important}}
`;
const pos = (x, y, w, h) => ({ "--x": u(x), "--y": u(y), ...(w ? { "--w": u(w) } : {}), ...(h ? { "--h": u(h) } : {}) });
function Sec({ id, img, alt, children }) {
  return <section id={id} className="sec"><img src={A(img)} alt={alt} className="block w-full" /><div className="layer">{children}</div></section>;
}
const T = ({ x, y, w, s, min = 13, wt = 400, c, sy, nw, lh = 1.4, as: Tag = "p", children }) => (
  <Tag className={`ab ${sy ? "sy" : ""} ${nw ? "nw" : ""}`} style={{ ...pos(x, y, w), fontSize: fs(s, min), fontWeight: sy ? 700 : wt, color: c, lineHeight: lh }}>{children}</Tag>
);
const NAV = [["Home", "#top", 192, BLUE], ["About", "#services", 373], ["Services", "#services", 537], ["Blog", "#portfolio", 1289], ["Portfolio", "#portfolio", 1439], ["Contact", "#contact", 1622]];
const COLS = [["Design", 321, 225], ["Frontend", 819, 768], ["Backend", 1364, 1311]];
const CARDS = [[203, 3669, 617, 4386], [1085, 3669, 1361, 4386], [203, 4559, 478, 5276], [947, 4559, 1361, 5276]];
const BLURB = "We specializes in blockchain and web 3.0 development with over";

export default function Netra() {
  const [menu, setMenu] = useState(false);
  const [sent, setSent] = useState(false);
  return (
    <div className="ntr" id="top">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <div className="mob sticky top-0 z-40 flex items-center justify-between px-5 py-3" style={{ background: "#000a1e" }}>
        <a href="#top" className="sy text-xl">Netra</a>
        <button onClick={() => setMenu(!menu)} className="rounded-full px-4 py-1.5 text-sm" style={{ background: BLUE }}>{menu ? "Close" : "Menu"}</button>
        {menu && <nav className="absolute left-4 right-4 top-full mt-2 grid gap-3 rounded-xl p-5" style={{ background: "#0a1124" }}>{NAV.map(([l, h]) => <a key={l} href={h} onClick={() => setMenu(false)}>{l}</a>)}</nav>}
      </div>

      <Sec id="hero" img="s-hero.jpg" alt="Netra Web 3.0 agency hero">
        <div className="dsk">{NAV.map(([l, h, x, c]) => <a key={l} href={h} className="ab sy hover:text-[#006eef]" style={{ ...pos(x, 48), fontSize: fs(27, 12), color: c }}>{l}</a>)}</div>
        <h1 className="ab sy" style={{ ...pos(160, 296, 960), fontSize: fs(96, 36), lineHeight: 1.11 }}>Certified <span style={{ marginLeft: u(0) }}>Web 3.0</span><br />Agency Based <span className="inline-block" style={{ width: u(70) }} /><br />In US</h1>
        <T x={1279} y={338} w={481} s={24} min={15} wt={500} lh={1.4}>We specializes in blockchain and web 3.0 development with over 4 years of industry experience</T>
        <a href="#portfolio" className="ab pill sy" style={{ ...pos(1321, 522), fontSize: fs(21, 14) }}>Our Portfolio</a>
        <div className="flex flex-wrap gap-6 lg:block" style={{ marginTop: 18 }}>
          {[["15k+", "Happy Clients", 160], ["300+", "Projects Completed", 375], ["10+", "Years Of Experience", 662]].map(([n, l, x]) => (
            <div key={n} className="grp">
              <T x={x} y={777} s={64} min={30} sy lh={1.1}>{n}</T>
              <T x={x} y={863} w={240} s={24} min={13} wt={500}>{l}</T>
            </div>
          ))}
        </div>
      </Sec>

      <Sec id="services" img="s-svc.jpg" alt="What we do">
        <div className="grid gap-6 sm:grid-cols-3 lg:block">
          {COLS.map(([h, hx, x], i) => (
            <div key={h} className="grp rounded-2xl p-4 lg:rounded-none lg:p-0" style={{ background: i === 0 ? BLUE : "#0a1124" }}>
              <T as="h3" x={hx} y={1645 - 1260} s={75} min={30} sy lh={1.1}>{h}</T>
              {[["1. App Design", 1795, 1899], ["2. Web Design", 2038, 2142]].map(([t, ty, dy]) => (
                <div key={t} className="grp">
                  <T as="h4" x={x} y={ty - 1260} w={300} s={32} min={17} sy>{t}</T>
                  <T x={x} y={dy - 1260} w={385} s={24} min={14} lh={1.5}>{BLURB}</T>
                </div>
              ))}
            </div>
          ))}
        </div>
      </Sec>

      <Sec id="stack" img="s-stack.jpg" alt="Our stack: Next JS, Tailwind, React JS, UX Design, Bootstrap, Node JS, UI Design, Solana JS" />

      <Sec id="portfolio" img="s-port.jpg" alt="Portfolio case studies">
        <div className="grid gap-5 sm:grid-cols-2 lg:block">
          {CARDS.map(([x, y, bx, by]) => (
            <article key={x + "-" + y} className="grp rounded-2xl p-4 lg:rounded-none lg:p-0" style={{ background: "#0a1124" }}>
              <T as="h3" x={x} y={y - 3300} s={43} min={22} sy>MMIT Scan</T>
              <T x={x} y={y + 75 - 3300} w={385} s={24} min={14} lh={1.5}>{BLURB}</T>
              <a href="#contact" className="ab pill sy" style={{ ...pos(bx, by - 3300), fontSize: fs(32, 15) }}>Read Case Study</a>
            </article>
          ))}
        </div>
      </Sec>

      <Sec id="contact" img="s-contact.jpg" alt="Contact Netra">
        <T as="h2" x={160} y={5729 - 5440} w={800} s={96} min={34} sy lh={1.11} nw>Are You Ready?<br />Let’s Talk</T>
        <div className="grp" style={{ marginTop: 12 }}>
          <a href="tel:+923162345678" className="ab sy" style={{ ...pos(256, 6003 - 5440), fontSize: fs(27, 15) }}>+92 316 234 5678</a>
          <a href="mailto:info@socsols.com" className="ab sy" style={{ ...pos(256, 6099 - 5440), fontSize: fs(27, 15) }}>info@socsols.com</a>
          <T x={256} y={6195 - 5440} w={420} s={27} min={15} sy>St. 22, Karachi, Pakistan</T>
        </div>
        <T as="h3" x={1125} y={5741 - 5440} s={64} min={28} sy>Contact Us</T>
        {sent ? (
          <p className="ab" style={{ ...pos(1125, 5850 - 5440, 590), fontSize: fs(24, 15), background: "#0a1124", padding: u(30), borderRadius: 16 }}>Message sent — we&apos;ll get back to you shortly.</p>
        ) : (
          <form onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
            {[["Your Name", 1125, 5860, 591, "text"], ["Email", 1125, 5956, 288, "email"], ["Phone No.", 1429, 5956, 287, "tel"], ["Company Name", 1125, 6051, 591, "text"]].map(([p, x, y, w, t]) => (
              <input key={p} className="fld" type={t} placeholder={p} aria-label={p} required={t !== "tel" && p !== "Company Name"} style={{ ...pos(x, y - 5440, w, 80), fontSize: fs(24, 15), fontWeight: 500 }} />
            ))}
            <button type="submit" className="ab pill sy" style={{ ...pos(1314, 6187 - 5440), fontSize: fs(21, 15), color: "#fff", border: 0, cursor: "pointer" }}>Send Message</button>
          </form>
        )}
      </Sec>

      <Sec id="footer" img="s-foot.jpg" alt="Footer">
        <T x={164} y={6639 - 6455} w={320} s={24} min={14} wt={500}>Certified Web 3.0 Agency Based In Karachi</T>
        <div className="grid gap-3 sm:grid-cols-2 lg:block" style={{ fontFamily: "Inter,sans-serif", marginTop: 12 }}>
          <T x={817} y={6583 - 6455} w={300} s={24} min={14} wt={500}>Find Us On Social Media:</T>
          <div className="grp">
            <T x={1429} y={6588 - 6455} w={340} s={24} min={14} wt={500}>We’re Always Happy To Help</T>
            <a href="mailto:info@socsols.com" className="ab lg:text-right" style={{ ...pos(1550, 6632 - 6455, 206), fontSize: fs(24, 14) }}>info@socsols.com</a>
          </div>
        </div>
        <p className="ab text-center" style={{ ...pos(560, 6842 - 6455, 800), fontSize: fs(24, 13), fontFamily: "Inter,sans-serif", marginTop: 14 }}>Copyright © 2023 socsols.com All Rights Reserved</p>
      </Sec>
    </div>
  );
}
