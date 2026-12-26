"use client";
import { useState } from "react";
import "@fontsource/goldman/400.css";
import "@fontsource/goldman/700.css";
import "@fontsource/bebas-neue/400.css";
import "@fontsource/inter/400.css";
import "@fontsource/inter/600.css";

// Coded from "Slide 16:9 - 97" in the Figma file (Accudynamics Group, precision manufacturing). The
// automation-line video still, highlighted Goldman headlines, machine render, patterned mission/vision
// panels, the facility photo, the US map with pins, partner logos and icons are the design itself captured
// with text hidden; nav, copy, stats, the facility fact list and the footer are live code.
const A = (f) => `/live/accudynamics-group/${f}`;
const NAVY = "#002a89";
const u = (n) => `calc(${n} * var(--u))`;
const fs = (n, min) => `max(${min}px, calc(${n} * var(--u)))`;
const GM = { fontFamily: "Goldman, sans-serif" };
const IN = { fontFamily: "Inter, sans-serif" };
const BB = { fontFamily: "'Bebas Neue', sans-serif", lineHeight: 1 };
const CSS = `
.acg{--wc:#fff;--u:calc(min(100vw,1920px)/1920);font-family:Inter,sans-serif;color:#111;background:#fff;overflow-x:hidden}
.acg .sec{position:relative}
.acg .layer{padding:24px 20px 36px}
.acg .ab{display:block}.acg .ab+.ab{margin-top:14px}
.acg .btn{display:inline-flex;align-items:center;justify-content:center;white-space:nowrap;padding:12px 24px;border-radius:6px;background:${NAVY};color:#fff}
@media(min-width:1024px){
  .acg .layer{position:absolute;inset:0;padding:0}
  .acg .ab{position:absolute;left:var(--x);top:var(--y);width:var(--w,auto);margin:0!important}
  .acg .ab.c{left:0;right:0;text-align:center}
  .acg .btn{position:absolute;left:var(--x);top:var(--y);width:var(--w);height:var(--h);padding:0;background:transparent!important}
  .acg .mob{display:none!important}
}
@media(max-width:1023px){
  .acg{--wc:#111}
  .acg .dsk{display:none!important}
  .acg .grp{margin-top:16px}
  .acg .dark{background:${NAVY};--wc:#fff;color:#fff}
  .acg .row{display:flex;gap:14px;align-items:baseline}.acg .row .ab{margin:0!important}
}
`;
const pos = (x, y, w, h) => ({ "--x": u(x), "--y": u(y), ...(w ? { "--w": u(w) } : {}), ...(h ? { "--h": u(h) } : {}) });
function Sec({ id, img, alt, children, cls = "" }) {
  return <section id={id} className={`sec ${cls}`}><img src={A(img)} alt={alt} className="block w-full" /><div className="layer">{children}</div></section>;
}
const P = ({ x = 0, y, w, s = 20, c = "var(--wc)", cls = "", children }) => <p className={`ab ${cls}`} style={{ ...pos(x, y, w), ...IN, fontSize: fs(s, 14), lineHeight: 1.35, color: c }}>{children}</p>;
const H = ({ children }) => <h2 className="mob" style={{ ...GM, fontWeight: 700, fontSize: 26, lineHeight: 1.2, margin: "4px 0 12px" }}>{children}</h2>;
const NAV = [["Home", "#top", 930], ["About Us", "#about", 1073], ["Capabilities", "#companies", 1231], ["Why Accu Group", "#mission", 1412], ["Contact Us", "#contact", 1640]];
const FACTS = [
  ["Established in 1984", 3385], ["Located in Lakeville, Massachusetts, occupying 45,000 SQFT of manufacturing space.", 3438],
  ["ISO9001:2015, ISO13485:2016, AS9100:2016 Certified and ITAR Registered.", 3519], ["Privately owned and a non-union shop.", 3600],
  ["Core Competency – Precision machining critical components from complex shapes.", 3653],
  ["Industries served include Aerospace, Medical, Semi-Conductor, Defense, Transportation, Security, Biotech, and Telecommunications.", 3734],
  ["Currently running 24 hours six days a week .", 3843],
];
const ABOUT = [
  ["Accudynamics Group is a portfolio company of Makers Forward, a manufacturing holding company, and started with the acquisition of Accudynamics January 1, 2021.", 1739],
  ["Since then, we have strengthened our engineering and organizational talent through the acquisitions of DCG Precision in 2022 and Star Glo Precision in 2023, with plans for further growth in 2024/2025.", 1847],
  ["These additions have enhanced our expertise and broadened our resources, allowing us to better support our growing customer base.", 1955],
  ["Accudynamics Group specializes in precision manufacturing and assembly, offering services such as machining from solid bar stock, casting machining, EDM, grinding, and more.", 2035],
  ["We are ISO 13485:2006, ISO 9001:2015, and AS9100:2016 certified for the precision machining of close tolerance Medical, Aerospace and Defense parts.", 2143],
];

export default function AccudynamicsGroup() {
  const [menu, setMenu] = useState(false);
  return (
    <div className="acg" id="top">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <div className="mob sticky top-0 z-40 flex items-center justify-between px-5 py-3 text-white" style={{ background: NAVY }}>
        <a href="#top" style={{ ...GM, fontWeight: 700, fontSize: 17 }}>Accudynamics Group</a>
        <button onClick={() => setMenu(!menu)} className="rounded border border-white px-4 py-1.5 text-sm">{menu ? "Close" : "Menu"}</button>
        {menu && <nav className="absolute left-4 right-4 top-full mt-2 grid gap-3 rounded-lg p-5" style={{ background: NAVY, ...GM }}>{NAV.map(([l, h]) => <a key={l} href={h} onClick={() => setMenu(false)}>{l}</a>)}</nav>}
      </div>

      <Sec id="hero" img="s-hero.jpg" alt="Automated precision assembly line with a robot arm">
        {NAV.map(([l, h, x]) => <a key={l} href={h} className="ab dsk text-white hover:underline" style={{ ...pos(x, 56), ...GM, fontSize: fs(20, 12) }}>{l}</a>)}
        <p className="ab" style={{ ...pos(955, 504), ...GM, fontWeight: 700, fontSize: fs(25, 16), color: "var(--wc)" }}>“A Proven and Trusted”</p>
        <H>Precision Manufacturing Partner</H>
        <P x={955} y={751} w={673}>Accudynamics Group is a long-standing proven production partner for OEM precision manufacturing services. We provide exceptional value and top-level service to our valued customers through the entire product life cycle from concept to prototype to first piece certification and through certified quality production.</P>
        <div className="grp"><a href="#about" className="btn" style={{ ...pos(955, 900, 198, 59), ...GM, fontSize: fs(20, 14) }}>Explore Now</a></div>
      </Sec>

      <Sec id="stats" img="s-stats.jpg" alt="">
        <div className="row">
          <p className="ab uppercase" style={{ ...pos(460, 1299 - 1258), ...BB, fontSize: fs(75, 40), color: "#111" }}>195 Years</p>
          <p className="ab" style={{ ...pos(733, 1288 - 1254, 137), ...IN, fontSize: fs(19, 13), lineHeight: 1.15, color: "#222" }}>Combined Manufacturing Experience</p>
        </div>
        <div className="row" style={{ marginTop: 10 }}>
          <p className="ab" style={{ ...pos(1162, 1299 - 1258), ...BB, fontSize: fs(75, 40), color: "#111" }}>25,000</p>
          <p className="ab" style={{ ...pos(1352, 1300 - 1254, 109), ...IN, fontSize: fs(19, 13), lineHeight: 1.15, color: "#222" }}>Completed Projects</p>
        </div>
      </Sec>

      <Sec id="about" img="s-about.jpg" alt="Laser cutting machine throwing sparks">
        <div className="dark rounded-lg p-5 lg:rounded-none lg:p-0">
          <p className="ab" style={{ ...pos(217, 1554 - 1396), ...GM, fontWeight: 700, fontSize: fs(25, 16), color: "var(--wc)" }}>About Us</p>
          <H>Welcome to Accudynamics Group</H>
          {ABOUT.map(([t, y]) => <P key={y} x={217} y={y - 1396} w={763}>{t}</P>)}
          <div className="grp"><a href="#mission" className="btn" style={{ ...pos(217, 2224 - 1396, 198, 59), ...GM, fontSize: fs(20, 14), background: "#2d55b5" }}>Explore Now</a></div>
        </div>
      </Sec>

      <Sec id="mission" img="s-mission.jpg" alt="Our Mission and Our Vision panels" cls="dark">
        <H>Our Mission</H>
        <P x={204} y={2849 - 2609} w={553}>To be the reliable and first-choice precision machining, manufacturing, and assembly production partner for our customers, helping to simplify sourcing, reduce product development time, achieve cost reductions, transition new designs into production, and deliver production on time.</P>
        <H>Our Vision</H>
        <P x={1164} y={2877 - 2609} w={535}>To continuously improve our capabilities and processes and drive growth via our engineering expertise, production talent, and team-oriented culture.</P>
      </Sec>

      <Sec id="companies" img="s-companies.jpg" alt="Accudynamics facility sign in Lakeville, Massachusetts">
        <H>Accudynamics</H>
        <ul className="grid gap-3 lg:block">
          {FACTS.map(([t, y]) => <li key={y} className="ab" style={{ ...pos(1168, y - 3147, 535), ...IN, fontSize: fs(20, 14), lineHeight: 1.35, color: "#111" }}><span className="mob" style={{ color: NAVY }}>➚ </span>{t}</li>)}
        </ul>
      </Sec>

      <Sec id="map" img="s-map.jpg" alt="Map of the United States with Accudynamics, DCG Precision, Star Glo Precision and TAM Metal Products locations">
        <div className="mob" style={{ fontSize: 14 }}>
          <H>The Largest Custom Mechanical Solutions Provider in North America.</H>
          <p>Accudynamics · DCG Precision · Star Glo Precision · TAM Metal Products, Inc.</p>
        </div>
      </Sec>

      <Sec id="logos" img="s-logos.jpg" alt="Accudynamics Group, Star Glo Precision, TAM Metal Products and DCG Precision Manufacturing logos" />

      <Sec id="contact" img="s-foot.jpg" alt="Accudynamics Group footer" cls="dark">
        <p className="ab" style={{ ...pos(156, 5363 - 5188, 483), ...IN, fontSize: fs(18, 14), lineHeight: 2.2, color: "#fff" }}>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
        <div className="grid grid-cols-2 gap-4 text-white lg:block" style={IN}>
          <div>
            <h4 className="ab" style={{ ...pos(783, 5302 - 5188), ...GM, fontSize: fs(28, 18) }}>Quick Links</h4>
            {NAV.map(([l, h], i) => <a key={l} href={h} className="ab hover:underline" style={{ ...pos(783, 5410 + i * 44 - 5188), fontSize: fs(18, 14) }}>{l}</a>)}
          </div>
          <div>
            <h4 className="ab" style={{ ...pos(1096, 5302 - 5188), ...GM, fontSize: fs(28, 18) }}>Useful Links</h4>
            <a href="#top" className="ab hover:underline" style={{ ...pos(1096, 5405 - 5188), fontSize: fs(18, 14) }}>Terms And Conditions</a>
            <a href="#top" className="ab hover:underline" style={{ ...pos(1096, 5455 - 5188), fontSize: fs(18, 14) }}>Privacy Policy</a>
            <h4 className="ab" style={{ ...pos(1429, 5302 - 5188), ...GM, fontSize: fs(28, 18) }}>Contact Info</h4>
            <a href="tel:123456789" className="ab" style={{ ...pos(1496, 5426 - 5188), fontSize: fs(18, 14) }}>123-456-789</a>
            <a href="mailto:sales@accudynamics.com" className="ab" style={{ ...pos(1496, 5507 - 5188), fontSize: fs(18, 14) }}>sales@accudynamics.com</a>
            <p className="ab" style={{ ...pos(1496, 5597 - 5188), fontSize: fs(18, 14) }}>USA</p>
          </div>
        </div>
        <p className="mob text-center text-white" style={{ fontSize: 13, marginTop: 22 }}>Copyright © 2026 <b>Accudynamics Group</b> All Rights Reserved.</p>
      </Sec>
    </div>
  );
}
