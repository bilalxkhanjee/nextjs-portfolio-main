"use client";
import { useState } from "react";
import "@fontsource/unbounded/400.css";
import "@fontsource/dm-sans/400.css";
import "@fontsource/dm-sans/500.css";
import "@fontsource/dm-sans/700.css";

// Coded from the "1920w light" Figma design for the Cortez Villas Property Association (the original
// that Coral Haven and Palm Crest were spun off from). Photography, the WELCOME cut-out lettering,
// glass pills, the amenities carousel, event cards, logo and footer art are the design itself captured
// with text hidden; nav, copy, tabs, buttons and footer details are live code.
const A = (f) => `/live/cortez-villas/${f}`;
const BLUE = "#0177ff";
const u = (n) => `calc(${n} * var(--u))`;
const fs = (n, min) => `max(${min}px, calc(${n} * var(--u)))`;
const UB = { fontFamily: "Unbounded, sans-serif", textTransform: "uppercase", lineHeight: 1.35, color: "#252525" };
const DM = { fontFamily: "'DM Sans', sans-serif", fontWeight: 500 };
const CSS = `
.cvp{--wc:#fff;--u:calc(min(100vw,1920px)/1920);font-family:'DM Sans',sans-serif;color:#252525;background:#fff;overflow-x:hidden}
.cvp .sec{position:relative}
.cvp .layer{padding:24px 20px 36px}
.cvp .ab{display:block}.cvp .ab+.ab{margin-top:14px}
.cvp .pill{display:inline-flex;align-items:center;justify-content:center;white-space:nowrap;border-radius:999px;padding:10px 24px;background:${BLUE};color:#fff;margin-right:8px}
@media(min-width:1024px){
  .cvp .layer{position:absolute;inset:0;padding:0}
  .cvp .ab{position:absolute;left:var(--x);top:var(--y);width:var(--w,auto);margin:0!important}
  .cvp .ab.c{left:0;right:0;text-align:center}
  .cvp .pill{position:absolute;left:var(--x);top:var(--y);width:var(--w);height:var(--h);padding:0;margin:0;background:transparent!important;color:var(--pc,#fff)}
  .cvp .mob{display:none!important}
  .cvp .tab{border:0!important;background:transparent!important;color:#fff!important}
  .cvp .tab.all{color:${BLUE}!important}.cvp .tab.on:not(.all){text-decoration:underline;text-underline-offset:6px}
}
.cvp .tab{border:1px solid #fff;border-radius:999px;padding:6px 14px;color:#fff}.cvp .tab.on{background:#fff;color:${BLUE}}
@media(max-width:1023px){
  .cvp{--wc:#252525}
  .cvp .ab.c{text-align:center}.cvp .dsk{display:none!important}
  .cvp .grp{display:flex;flex-wrap:wrap;gap:10px;margin-top:16px}.cvp .grp .pill{margin:0}
  .cvp .dark{background:#0a5fd6;color:#fff;--wc:#fff}
  .cvp .row>.ab,.cvp .grp>.ab{margin-top:0!important}
}
`;
const pos = (x, y, w, h) => ({ "--x": u(x), "--y": u(y), ...(w ? { "--w": u(w) } : {}), ...(h ? { "--h": u(h) } : {}) });
function Sec({ id, img, alt, children, cls = "" }) {
  return <section id={id} className={`sec ${cls}`}><img src={A(img)} alt={alt} className="block w-full" /><div className="layer">{children}</div></section>;
}
const Pill = ({ x, y, w = 188, h = 65, href, pc, children }) => <a href={href} className="pill" style={{ ...pos(x, y, w, h), "--pc": pc, ...DM, fontSize: fs(20, 14) }}>{children}</a>;
const P = ({ y, w, x = 0, s = 20, c = "var(--wc)", cls = "c", children }) => <p className={`ab ${cls}`} style={{ ...pos(x, y, w), ...DM, fontSize: fs(s, 14), lineHeight: 1.45, color: c }}>{children}</p>;
const NAV = [["Welcome Page", "#top", 491], ["Events", "#events", 732], ["Questions", "#amenities", 1121], ["Contact Us", "#contact", 1319]];
const TABS = [["All", 627, 70], ["Community", 715, 159], ["Outdoor", 892, 127], ["Services", 1037, 128], ["Nearby", 1184, 114]];
const AMEN = [["Golf Course", "Outdoor"], ["Heated Pool", "Outdoor"], ["TV and Wifi", "Services"], ["Community Dinner", "Community"], ["Porch", "Community"], ["Parking", "Nearby"]];
const LOREM = "Lorem Ipsum is simply dummy text of the printing and typesetting industry.";
const INTRO = "Cortez Villas Condominiums is a 55+ community offering residents recreational and social opportunities below is our current list of activities :";

export default function CortezVillas() {
  const [menu, setMenu] = useState(false);
  const [tab, setTab] = useState("All");
  return (
    <div className="cvp" id="top">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <div className="mob sticky top-0 z-40 flex items-center justify-between px-5 py-3 text-white" style={{ background: BLUE }}>
        <a href="#top" style={{ ...UB, color: "#fff", fontSize: 15 }}>Cortez Villas</a>
        <button onClick={() => setMenu(!menu)} className="rounded-full border border-white px-4 py-1.5 text-sm">{menu ? "Close" : "Menu"}</button>
        {menu && <nav className="absolute left-4 right-4 top-full mt-2 grid gap-3 rounded-2xl p-5" style={{ background: BLUE }}>{[...NAV, ["Owner Portal", "#contact"]].map(([l, h]) => <a key={l} href={h} onClick={() => setMenu(false)}>{l}</a>)}</nav>}
      </div>

      <Sec id="hero" img="s-hero.jpg" alt="WELCOME lettering over a beachside pool with umbrellas and the ocean">
        {NAV.map(([l, h, x]) => <a key={l} href={h} className="ab dsk text-white hover:underline" style={{ ...pos(x, 71), ...DM, fontSize: fs(20, 12) }}>{l}</a>)}
        <Pill x={1572} y={51} href="#contact"><span className="dsk">Owner Portal</span><span className="mob">Owner Portal</span></Pill>
        <h1 className="mob" style={{ ...UB, fontSize: 26, textAlign: "center", margin: "6px 0" }}>Welcome</h1>
        <P y={625} cls="c lg:px-[calc(557*var(--u))]">{INTRO}</P>
        <div className="grp justify-center"><Pill x={866} y={692} href="#intro">Get Started</Pill></div>
      </Sec>

      <Sec id="intro" img="s-intro.jpg" alt="Cortez Villas homes, clubhouse lounge and shuffleboard courts">
        <h2 className="ab c" style={{ ...pos(0, 1097 - 1006), ...UB, fontSize: fs(40, 22), lineHeight: 1.3 }}>
          Cortez Villas Property Association:<br className="dsk" /> <span className="lg:pl-[calc(130*var(--u))]">Activities &amp; Community Life</span>
        </h2>
        <p className="ab c lg:px-[calc(426*var(--u))]" style={{ ...pos(0, 1224 - 1006), fontFamily: "'DM Sans',sans-serif", fontSize: fs(18, 14), lineHeight: 1.3, color: "#3a3a3a" }}>
          Cortez Villas Condominiums is a welcoming 55+ community dedicated to providing residents with a vibrant and engaging lifestyle. Here, neighbors become friends, and every day brings new chances to connect, learn, and enjoy life together. Our community is proud to offer a diverse range of recreational and social opportunities designed to suit a variety of interests and activity levels.
          <br /><br />We believe that staying active and involved is the key to a fulfilling retirement. Whether you prefer relaxing hobbies, lively games, or social gatherings, there is something here for everyone.
        </p>
        <div className="grp justify-center"><Pill x={866} y={1400 - 1006} href="#amenities">Learn More</Pill></div>
      </Sec>

      <Sec id="amenities" img="s-amen.jpg" alt="Amenities carousel: golf course, heated pool, TV and wifi lounge, community dinner, porch and parking" cls="dark">
        <h2 className="ab c" style={{ ...pos(0, 2030 - 1960), ...UB, color: "#fff", fontSize: fs(40, 22) }}>Amenities and conveniences</h2>
        <P y={2091 - 1960} cls="c lg:px-[calc(545*var(--u))]">Cortez Villas Condominiums offers a wonderful living experience with a variety of amenities and conveniences for its residents.</P>
        <div className="grp justify-center">
          {TABS.map(([t, x, w]) => (
            <button key={t} onClick={() => setTab(t)} className={`ab tab ${tab === t ? "on" : ""} ${t === "All" ? "all" : ""}`} style={{ ...pos(x, 2177 - 1960, w), height: u(51), ...DM, fontSize: fs(20, 13) }}>{t}</button>
          ))}
        </div>
        <div className="mob" style={{ marginTop: 18 }}>
          {AMEN.filter(([, c]) => tab === "All" || tab === c).map(([n]) => <div key={n} style={{ borderTop: "1px solid rgba(255,255,255,.3)", padding: "12px 0" }}><b>{n}</b><br /><span style={{ fontSize: 14 }}>{LOREM}</span></div>)}
          {AMEN.filter(([, c]) => tab === "All" || tab === c).length === 0 && <p style={{ padding: "12px 0" }}>More nearby amenities coming soon.</p>}
        </div>
        <div className="grp justify-center"><Pill x={869} y={2951 - 1960} href="#events">Get Started</Pill></div>
      </Sec>

      <Sec id="events" img="s-events.jpg" alt="Upcoming events: pool party, bar night and a candlelit community dinner">
        <h2 className="ab" style={{ ...pos(708, 3150 - 3087, 505), ...UB, fontSize: fs(40, 22), textAlign: "center" }}>Upcoming Events</h2>
        <h3 className="ab text-[#0177ff] lg:text-white" style={{ ...pos(351, 3297 - 3087, 562), fontFamily: "'DM Sans',sans-serif", fontWeight: 700, fontSize: fs(30, 20), lineHeight: 1.4 }}><span className="mob">Apr 22 · </span>Lorem Ipsum is simply dummy text of the printing</h3>
        <p className="mob" style={{ fontSize: 15, marginTop: 8 }}>{LOREM} {LOREM}</p>
        <div className="mob" style={{ marginTop: 12, fontSize: 14 }}>
          <p><b>Apr 22 — Lorem Ipsum is simply dummy text of the printing</b><br />{LOREM}</p>
          <p style={{ marginTop: 10 }}><b>Apr 26 — Lorem Ipsum is simply dummy text of the printing</b><br />{LOREM}</p>
        </div>
        <div className="grp justify-center"><Pill x={867} y={4062 - 3087} href="#events">View All</Pill></div>
      </Sec>

      <Sec id="contact" img="s-start.jpg" alt="Blue-tinted view of the beachside pool" cls="dark">
        <h2 className="ab c" style={{ ...pos(0, 4254 - 4184), ...UB, color: "#fff", fontSize: fs(40, 22) }}>Get Started</h2>
        <P y={4336 - 4184} cls="c lg:px-[calc(569*var(--u))]">Lorem Ipsum has been the industry&apos;s standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.</P>
        <div className="grp justify-center"><Pill x={867} y={4425 - 4184} pc={BLUE} href="#contact"><span className="dsk">Owner Login</span><span className="mob">Owner Login</span></Pill></div>
      </Sec>

      <Sec id="footer" img="s-foot.jpg" alt="CVPA logo and footer">
        <P y={4731 - 4560} c="#252525" cls="c lg:px-[calc(584*var(--u))]">{INTRO}</P>
        <nav className="row flex flex-wrap justify-center gap-4 lg:block" style={{ marginTop: 12 }}>
          {[["Welcome Page", 688, 137], ["Events", 875, 62], ["Questions", 987, 94], ["Contact Us", 1131, 104]].map(([l, x, w]) => <a key={l} href={l === "Events" ? "#events" : "#top"} className="ab text-center hover:underline" style={{ ...pos(x, 4802 - 4560, w), fontFamily: "'DM Sans',sans-serif", fontSize: fs(20, 14), color: "#121212" }}>{l}</a>)}
        </nav>
        <div className="row flex flex-wrap justify-center gap-x-6 gap-y-2 lg:block" style={{ fontFamily: "'DM Sans',sans-serif", color: "#121212" }}>
          <p className="ab" style={{ ...pos(580, 4849 - 4560), fontSize: fs(19, 14) }}>USA</p>
          <a href="tel:123456789" className="ab" style={{ ...pos(872, 4857 - 4560), fontSize: fs(18, 14) }}>123-456-789</a>
          <a href="mailto:Example123@gmail.com" className="ab" style={{ ...pos(1204, 4859 - 4560), fontSize: fs(18, 14) }}>Example123@gmail.com</a>
        </div>
        <p className="mob text-center" style={{ color: BLUE, fontSize: 13, marginTop: 16 }}>All rights reserved © 2025 Cortez Villas Property Association. <b>Privacy Policy | Terms of Service</b></p>
      </Sec>
    </div>
  );
}
