"use client";
import { useState } from "react";
import "@fontsource/krona-one/400.css";
import "@fontsource/dm-sans/400.css";
import "@fontsource/dm-sans/500.css";
import "@fontsource/dm-sans/600.css";
import "@fontsource/dm-sans/700.css";

// Coded from the "1920w light" (Condo 10) Figma design — a variant of the Cortez Villas condo site,
// rebranded here as Coral Haven with its own wordmark. Photos, glass cards, pills and backgrounds are
// the design itself captured with text hidden; all copy, links, carousels and the form are live code.
const A = (f) => `/live/coral-haven/${f}`;
const BLUE = "#0177ff", INK = "#222";
const u = (n) => `calc(${n} * var(--u))`;
const fs = (n, min) => `max(${min}px, calc(${n} * var(--u)))`;
const KR = { fontFamily: "'Krona One', sans-serif", textTransform: "uppercase", lineHeight: 1.32, letterSpacing: ".01em" };
const CSS = `
.chv{--u:calc(min(100vw,1920px)/1920);font-family:'DM Sans',system-ui,sans-serif;color:${INK};background:#fff;overflow-x:hidden}
.chv .sec{position:relative}
.chv .layer{padding:24px 20px 36px}
.chv .ab{display:block}.chv .ab+.ab{margin-top:14px}
.chv .lnk{position:relative;display:inline-block;font-weight:500;white-space:nowrap}
@media(min-width:1024px){
  .chv .layer{position:absolute;inset:0;padding:0}
  .chv .ab{position:absolute;left:var(--x);top:var(--y);width:var(--w,auto);margin:0!important}
  .chv .ab.c{left:0;right:0;text-align:center}
  .chv .lnk::before{content:"";position:absolute;inset:-16px -64px -16px -26px}
  .chv .mob{display:none!important}
}
@media(max-width:1023px){
  .chv .ab.c{text-align:center}.chv .dsk{display:none!important}
  .chv .lnk{background:${BLUE};color:#fff!important;border-radius:999px;padding:10px 22px}
  .chv .dark{background:#0b2a4a!important}
}
`;
const pos = (x, y, w) => ({ "--x": u(x), "--y": u(y), ...(w ? { "--w": u(w) } : {}) });
function Sec({ id, img, alt, children, bg }) {
  return <section id={id} className="sec" style={{ background: bg }}><img src={A(img)} alt={alt} className="block w-full" /><div className="layer">{children}</div></section>;
}
function Logo({ light, size = 1 }) {
  const c = light ? "#fff" : "#0b2a4a";
  return (
    <span className="inline-flex items-center" style={{ gap: u(12 * size), color: c }}>
      <svg viewBox="0 0 40 40" style={{ width: fs(44 * size, 32), height: fs(44 * size, 32) }} aria-hidden>
        <circle cx="20" cy="20" r="19" fill={light ? "rgba(255,255,255,.15)" : BLUE} />
        <path d="M9 24c3-3 6-3 9 0s6 3 9 0 3-1.5 4-1" stroke="#fff" strokeWidth="2.6" fill="none" strokeLinecap="round" />
        <path d="M20 9c-3 3.5-4 7-2 11M20 9c3 3.5 4 7 2 11M20 9v11" stroke="#fff" strokeWidth="2" fill="none" strokeLinecap="round" />
      </svg>
      <span className="leading-none">
        <span className="block" style={{ fontFamily: "'Krona One'", fontSize: fs(19 * size, 14), letterSpacing: ".02em" }}>CORAL HAVEN</span>
        <span className="block" style={{ fontSize: fs(11 * size, 9), letterSpacing: ".42em", fontWeight: 600, marginTop: u(5) }}>CONDO 10</span>
      </span>
    </span>
  );
}
const ASSOC = "Coral Haven Condo Association";
const INTRO = "Coral Haven – Condo 10 is a 55+ community located in Bradenton, Florida off of 43rd Street West. It consists of a variety of attached homes through the expansive community.";
const LOREM = "Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.";
const SHORT = "Lorem Ipsum is simply dummy text of the printing and typesetting industry.";
const NAV = [["Home", "#top", 728], ["Real Estate About", "#about", 825], ["Services", "#amenities", 1025], ["Contact", "#footer", 1145]];
const FEATURE = [
  ["Manatee Theatre", SHORT],
  ["Manatee Library - South Branch", SHORT],
  ["Manatee Library - Main Library, downtown", SHORT],
  ["Post Office - Shell Gas Station", SHORT],
];

export default function CoralHaven() {
  const [menu, setMenu] = useState(false);
  const [slide, setSlide] = useState(0);
  const [mail, setMail] = useState("");
  const [subbed, setSubbed] = useState(false);
  const w = (c) => ({ color: c });
  return (
    <div className="chv" id="top">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <div className="mob sticky top-0 z-40 flex items-center justify-between bg-white/95 px-5 py-3 shadow-sm">
        <a href="#top"><Logo /></a>
        <button onClick={() => setMenu(!menu)} className="rounded-full px-4 py-2 text-sm text-white" style={{ background: BLUE }}>{menu ? "Close" : "Menu"}</button>
        {menu && <nav className="absolute left-4 right-4 top-full mt-2 grid gap-3 rounded-2xl bg-white p-5 shadow-lg">{[...NAV, ["Owner Portal", "#start"]].map(([l, h]) => <a key={l} href={h} onClick={() => setMenu(false)}>{l}</a>)}</nav>}
      </div>
      <Sec id="hero" img="s-hero.jpg" alt="Gulf beach at sunset and fishermen on the sand">
        <header className="dsk lg:contents">
          <a href="#top" className="ab" style={pos(160, 26)}><Logo /></a>
          {NAV.map(([l, h, x]) => <a key={l} href={h} className="ab dsk hover:text-[#0177ff]" style={{ ...pos(x, 45), fontSize: fs(18, 13), fontWeight: 500 }}>{l}</a>)}
          <a href="#start" className="ab dsk lnk" style={{ ...pos(1592, 45), fontSize: fs(18, 13), color: "#fff" }}>Owner Portal</a>
        </header>
        <h1 className="ab" style={{ ...pos(162, 186, 602), ...KR, fontSize: fs(40, 24) }}>Welcome to {ASSOC}</h1>
        <p className="ab" style={{ ...pos(162, 375), fontSize: fs(20, 15), fontWeight: 500 }}>Lorem Ipsum</p>
        <p className="ab" style={{ ...pos(162, 409, 469), fontSize: fs(20, 15), fontWeight: 500, lineHeight: 1.3 }}>{INTRO}</p>
        <a href="#about" className="ab lnk" style={{ ...pos(725, 450), fontSize: fs(18, 13), color: "#fff" }}>View All</a>
        <p className="ab dsk" style={{ ...pos(1031, 164, 170), fontSize: fs(18, 12), fontWeight: 500, textTransform: "uppercase", lineHeight: 1.15 }}>Coral Haven<br />Condo 8</p>
        <div className="ab dark rounded-2xl p-5 lg:p-0 lg:rounded-none lg:bg-transparent" style={{ ...pos(1056, 785, 700), color: "#fff", background: "transparent" }}>
          <p style={{ fontSize: fs(20, 15), fontWeight: 500 }}>Lorem Ipsum</p>
          <p className="lg:w-[calc(469*var(--u))]" style={{ fontSize: fs(20, 15), fontWeight: 500, lineHeight: 1.3, marginTop: u(32) }}>{INTRO}</p>
          <a href="#about" className="lnk mob" style={{ marginTop: 14 }}>Learn More</a>
        </div>
        <a href="#about" className="ab dsk lnk" style={{ ...pos(1601, 880), fontSize: fs(18, 13), color: BLUE }}>Learn More</a>
      </Sec>

      <Sec id="about" img="s-about.jpg" alt="Lifeguard tower and the pier at sunset">
        <h2 className="ab c" style={{ ...pos(0, 83), ...KR, fontSize: fs(40, 22) }}>About {ASSOC}</h2>
        <p className="ab c" style={{ ...pos(0, 149), fontSize: fs(18, 14), color: "#555" }}>Coral Haven – Condo 10 is a 55+ community located in Bradenton, Florida off of 43rd Street West.</p>
        <div className="ab" style={{ ...pos(977, 593, 760), fontSize: fs(17.5, 15), lineHeight: 1.4, color: "#333" }}>
          <p>It consists of a variety of attached homes through the expansive community. We are one of twelve associations that make up the Coral Haven Property Association (CHPA). Our community offers its residents a classic set of amenities such as clubhouse, pool, billiards, shuffleboard courts, library, and card room.</p>
          <p style={{ marginTop: u(26) }}>We are close to several museums, golf courses and restaurants as well as entertainment in nearby Downtown Sarasota. We are also located six miles from the beautiful sandy beaches of Anna Maria Island. CHPA takes care of common area maintenance, trash, water and sewer. Each home also has one to two parking spaces and our homes range from 1015 to 1272 square feet and have two bedrooms and one to two bathrooms.</p>
        </div>
        <a href="#amenities" className="ab lnk" style={{ ...pos(1000, 860), fontSize: fs(18, 13), color: "#fff" }}>Read More</a>
      </Sec>

      <Sec id="amenities" img="s-amen.jpg" alt="Nearby theatre, libraries and post office" bg="#dbeafe">
        <h2 className="ab" style={{ ...pos(999, 45, 645), ...KR, fontSize: fs(40, 22) }}>Amenities and Conveniences</h2>
        <p className="ab" style={{ ...pos(999, 147, 765), fontSize: fs(20, 15), fontWeight: 500, color: "#111", lineHeight: 1.3 }}>{LOREM}</p>
        <div className="ab" style={{ ...pos(160, 540, 523), color: "#fff" }}>
          <p className="text-[#111] lg:text-white" style={{ fontSize: fs(29, 20), fontWeight: 700 }}>{FEATURE[slide][0]}</p>
          <p className="text-[#333] lg:text-white" style={{ fontSize: fs(21, 15), fontWeight: 500, marginTop: u(4) }}>{FEATURE[slide][1]}</p>
          <a href="#amenities" className="lnk mob" style={{ marginTop: 14 }}>Read More</a>
        </div>
        <a href="#amenities" className="ab dsk lnk" style={{ ...pos(186, 654), fontSize: fs(16, 13), color: "#fff" }}>Read More</a>
        <button aria-label="Previous" onClick={() => setSlide((slide + 3) % 4)} className="ab dsk rounded-full" style={{ ...pos(160, 718), width: u(66), height: u(66) }} />
        <button aria-label="Next" onClick={() => setSlide((slide + 1) % 4)} className="ab dsk rounded-full" style={{ ...pos(246, 718), width: u(66), height: u(66) }} />
        <p className="ab dsk" style={{ ...pos(801, 750), fontSize: fs(45, 24), fontWeight: 700, color: "#fff" }}>{String(slide + 1).padStart(2, "0")}</p>
        {[[782, "Manatee Library - South Branch"], [1184, "Manatee Library - Main Library, downtown"], [1586, "Post Office - Shell Gas Station"]].map(([x, t]) => (
          <div key={x} className="ab dsk" style={{ ...pos(x, 537, 339), color: "#fff" }}>
            <p style={{ fontSize: fs(22, 14), fontWeight: 700, lineHeight: 1.15, minHeight: u(52) }}>{t}</p>
            <p style={{ fontSize: fs(17, 12), fontWeight: 500, lineHeight: 1.3, marginTop: u(6) }}>{SHORT}</p>
            <a href="#amenities" className="lnk" style={{ fontSize: fs(13, 11), marginTop: u(24), marginLeft: u(20) }}>Read More</a>
          </div>
        ))}
        <a href="#amenities" className="ab lnk" style={{ ...pos(1038, 742), fontSize: fs(18, 13), color: BLUE }}>View All</a>
      </Sec>

      <Sec id="events" img="s-events.jpg" alt="Upcoming community events">
        <h2 className="ab c" style={{ ...pos(0, 79), ...KR, fontSize: fs(40, 22) }}>Upcoming Events:</h2>
        {[[262, 185], [967, 185], [1372, 185]].map(([x, y]) => (
          <div key={x} className="ab dsk text-center text-white" style={{ ...pos(x, y, 34), lineHeight: 1 }}>
            <span className="block" style={{ fontSize: fs(11, 8), fontWeight: 600 }}>APR</span>
            <span className="block" style={{ fontSize: fs(28, 16), fontWeight: 700 }}>26</span>
          </div>
        ))}
        {[[250, 491, 616, true], [947, 522, 339], [1349, 522, 339]].map(([x, y, wd, big]) => (
          <div key={x} className="ab" style={{ ...pos(x, y, wd), color: "#fff" }}>
            <p className="text-[#111] lg:text-white" style={{ fontSize: fs(22, 17), fontWeight: 700 }}><span className="mob">Apr 26 · </span>Lorem Ipsum</p>
            <p className="text-[#333] lg:text-white" style={{ fontSize: fs(17, 14), fontWeight: 500, lineHeight: 1.3, marginTop: u(4) }}>{SHORT}</p>
            {big && <a href="#events" className="lnk mob" style={{ marginTop: 14 }}>Read More</a>}
          </div>
        ))}
        <a href="#events" className="ab dsk lnk" style={{ ...pos(270, 559), fontSize: fs(13, 11), color: "#fff" }}>Read More</a>
        <a href="#events" className="ab lnk" style={{ ...pos(909, 652), fontSize: fs(18, 13), color: BLUE }}>View All</a>
      </Sec>

      <Sec id="start" img="s-start.jpg" alt="Ibises wading in the lagoon">
        <h2 className="ab c text-[#111] lg:text-white" style={{ ...pos(0, 195), ...KR, fontSize: fs(40, 22) }}>Get Started</h2>
        <p className="ab c text-[#333] lg:text-white" style={{ ...pos(0, 251), fontSize: fs(20, 15), fontWeight: 500, lineHeight: 1.3, padding: `0 ${u(569)}` }}>{LOREM}</p>
        <div className="ab c lg:contents"><a href="#top" className="ab lnk" style={{ ...pos(884, 356), fontSize: fs(18, 13), color: "#fff" }}>Owner Portal</a></div>
      </Sec>

      <Sec id="footer" img="s-foot.jpg" alt="Footer" bg="#1d7fe8">
        <div className="lg:contents rounded-2xl p-5 lg:p-0" style={{ background: "#1d7fe8", color: "#fff" }}>
          <div className="ab c" style={pos(0, 92)}><Logo light /></div>
          <div className="ab" style={{ ...pos(160, 237), color: "#fff" }}>
            <p style={{ fontSize: fs(27, 18), fontWeight: 600 }}>Quick Links</p>
            <div className="grid" style={{ marginTop: u(28), rowGap: u(22), fontSize: fs(18, 14) }}>{NAV.map(([l, h]) => <a key={l} href={h}>{l}</a>)}</div>
          </div>
          <div className="ab" style={{ ...pos(401, 237), color: "#fff" }}>
            <p style={{ fontSize: fs(27, 18), fontWeight: 600 }}>Useful Links</p>
            <div className="grid" style={{ marginTop: u(26), rowGap: u(26), fontSize: fs(21, 14) }}><a href="#">Privacy Policy</a><a href="#">Terms & Conditions</a></div>
          </div>
          <div className="ab" style={{ ...pos(758, 237, 480), color: "#fff", fontSize: fs(21, 14) }}>
            <p style={{ fontSize: fs(27, 18), fontWeight: 600 }}>Contact Info</p>
            <p style={{ marginTop: u(26) }}><b className="inline-block" style={{ width: u(106) }}>Email:</b><a href="mailto:example@gmail.com">example@gmail.com</a></p>
            <p style={{ marginTop: u(22) }}><b>Phone No:</b> <a href="tel:123456789">123-456-789</a></p>
            <div className="flex" style={{ marginTop: u(22) }}><b style={{ width: u(106) }}>Address:</b><span className="uppercase" style={{ marginTop: u(14) }}>4110 36th Avenue West<br />Bradenton, Florida 34205</span></div>
          </div>
          <div className="ab" style={{ ...pos(1274, 237, 400), color: "#fff" }}>
            <p style={{ fontSize: fs(27, 18), fontWeight: 600 }}>Subscribe to Newsletter</p>
            <p style={{ fontSize: fs(19, 14), marginTop: u(28), maxWidth: u(341), lineHeight: 1.35 }}>Sign up for exclusive offers, original stories, events and more.</p>
            {subbed ? <p style={{ marginTop: u(52), fontSize: fs(16, 13), fontWeight: 600 }}>Thanks — you’re subscribed!</p> :
              <form onSubmit={(e) => { e.preventDefault(); if (mail) setSubbed(true); }} className="relative flex items-center" style={{ marginTop: u(34), width: u(370), height: u(56) }}>
                <input type="email" required value={mail} onChange={(e) => setMail(e.target.value)} placeholder="Email Address" className="w-full bg-transparent text-white outline-none placeholder:text-white/90 rounded-full border border-white/70 lg:border-0" style={{ paddingLeft: u(22), fontSize: fs(15, 13), height: "100%" }} />
                <button aria-label="Subscribe" className="absolute right-0 top-0 h-full rounded-full" style={{ width: u(60) }} />
              </form>}
          </div>
          <p className="ab c" style={{ ...pos(0, 589), color: "#fff", fontSize: fs(19, 12), fontWeight: 600 }}>© Copyrights 2025 All Rights Reserved BY {ASSOC.toUpperCase()}</p>
        </div>
      </Sec>
    </div>
  );
}
