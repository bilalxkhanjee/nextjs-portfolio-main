"use client";
import { useState } from "react";
import "@fontsource/joan/400.css";
import "@fontsource/inter/300.css";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/inter/700.css";

// Coded from "Slide 16:9 - 98" in the Figma file (Quality Marble Design, Toronto stone fabricator).
// Interior photography, the rotating QUALITY MARBLE DESIGN badge, award card, pills, icons and the logo are
// the design itself captured with text hidden; navigation, headings, copy, cards, stats, testimonials,
// the contact and newsletter forms and the footer are live code.
const A = (f) => `/live/quality-marble-design/${f}`;
const TAN = "#d5b597";
const u = (n) => `calc(${n} * var(--u))`;
const fs = (n, min) => `max(${min}px, calc(${n} * var(--u)))`;
const JO = { fontFamily: "Joan, Georgia, serif", textTransform: "uppercase", lineHeight: 1.25, fontWeight: 400 };
const IN = { fontFamily: "Inter, sans-serif" };
const CSS = `
.qmd{--wc:#fff;--u:calc(min(100vw,1920px)/1920);font-family:Inter,sans-serif;color:#222;background:#fff;overflow-x:hidden}
.qmd .sec{position:relative}
.qmd .layer{padding:24px 20px 36px}
.qmd .ab{display:block}.qmd .ab+.ab{margin-top:14px}
.qmd .pill{display:inline-flex;align-items:center;justify-content:center;white-space:nowrap;border-radius:999px;padding:11px 26px;background:${TAN};color:#111;font-weight:300}
.qmd .fld{width:100%;background:#f3f3f3;outline:none;color:#222}
.qmd .fld::placeholder{color:#676767;opacity:1}
@media(min-width:1024px){
  .qmd .layer{position:absolute;inset:0;padding:0}
  .qmd .ab{position:absolute;left:var(--x);top:var(--y);width:var(--w,auto);margin:0!important}
  .qmd .ab.c{left:0;right:0;text-align:center}
  .qmd .pill{position:absolute;left:var(--x);top:var(--y);width:var(--w);height:var(--h);padding:0;background:transparent!important}
  .qmd .mob{display:none!important}
  .qmd .fld{position:absolute;left:var(--x);top:var(--y);width:var(--w);height:var(--h);border:0;background:transparent;padding:0 ${u(14)}}
}
@media(max-width:1023px){
  .qmd{--wc:#222}
  .qmd .dsk{display:none!important}
  .qmd .ab.c{text-align:center}
  .qmd .grp{margin-top:16px}
  .qmd .dark{background:#2a241f;--wc:#fff;color:#fff}
  .qmd .cards{display:grid;gap:12px;margin-top:14px}.qmd .cards .ab{margin:0!important}
  .qmd .card{background:#1d1d1d;color:#fff;border-radius:12px;padding:14px}
  .qmd .fld{border-radius:6px;padding:10px 12px;margin-bottom:10px;display:block}
  .qmd .row{display:flex;gap:10px;align-items:baseline}.qmd .row .ab{margin:0!important}
}
`;
const pos = (x, y, w, h) => ({ "--x": u(x), "--y": u(y), ...(w ? { "--w": u(w) } : {}), ...(h ? { "--h": u(h) } : {}) });
function Sec({ id, img, alt, children, cls = "" }) {
  return <section id={id} className={`sec ${cls}`}><img src={A(img)} alt={alt} className="block w-full" /><div className="layer">{children}</div></section>;
}
const Pill = ({ x, y, w = 224, h = 57, href, children }) => <a href={href} className="pill" style={{ ...pos(x, y, w, h), ...IN, fontSize: fs(19, 14) }}>{children}</a>;
const H = ({ x = 0, y, w, s = 50, c = "var(--wc)", cls = "", children }) => <h2 className={`ab ${cls}`} style={{ ...pos(x, y, w), ...JO, fontSize: fs(s, 26), color: c }}>{children}</h2>;
const P = ({ x = 0, y, w, s = 19, c = "var(--wc)", cls = "", st, children }) => <p className={`ab ${cls}`} style={{ ...pos(x, y, w), ...IN, fontWeight: 300, fontSize: fs(s, 14), lineHeight: 1.4, color: c, ...st }}>{children}</p>;
const NAV = [["Home", "#top", 654], ["About Us", "#about", 743], ["Contact Us", "#contact", 862], ["Testimonials", "#testimonials", 999], ["Photo Gallery", "#work", 1146]];
const SUB = [["Kitchen Cabinets", 461], ["Materials", 674], ["Kitchen Countertops", 815], ["Vanity Tops", 1037], ["Sinks", 1177], ["Faucets", 1260], ["Visualizers", 1367], ["Blogs", 1522]];
const STD = "Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.";
const LONG = `${STD} It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged.`;
const FEATS = [["HUGE INVENTORY OF MATERIALS", 175, 1858, "Our large inventory of quality natural and engineered stone slabs, provide you with countless options. View them in our showrooms."], ["HIGHEST CUSTOMER SATISFACTION", 717, 1952], ["TRULY AFFORDABLE PRICING", 1259, 1952], ["NEWEST TECHNOLOGY, PRECISE EXECUTION", 1801, 1922]];
const MATS = [["Granite", 197], ["Quartz", 677], ["Premium Quartz", 1157], ["Porcelain", 1636]];
const ROOMS = [["Bathrooms", 1169, 121], ["Custom Bars", 1431, 142], ["Fire Places", 1715, 121]];
const QUOTE = `“${LONG}”`;

export default function QualityMarbleDesign() {
  const [menu, setMenu] = useState(false);
  const [sent, setSent] = useState(false);
  const [sub, setSub] = useState(false);
  return (
    <div className="qmd" id="top">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <div className="mob sticky top-0 z-40 flex items-center justify-between px-5 py-3 text-white" style={{ background: "#111" }}>
        <a href="#top" style={{ ...JO, fontSize: 18 }}>Quality <span style={{ color: "#c0283a" }}>Marble</span> <span style={{ color: "#2a9bb5" }}>Design</span></a>
        <button onClick={() => setMenu(!menu)} className="rounded-full px-4 py-1.5 text-sm" style={{ background: TAN, color: "#111" }}>{menu ? "Close" : "Menu"}</button>
        {menu && <nav className="absolute left-4 right-4 top-full mt-2 grid gap-3 rounded-xl p-5" style={{ background: "#1d1d1d" }}>{[...NAV, ...SUB.map(([l]) => [l, "#materials"])].map(([l, h]) => <a key={l} href={h} onClick={() => setMenu(false)}>{l}</a>)}</nav>}
      </div>

      <Sec id="hero" img="s-hero.jpg" alt="Dark luxury living room with a black marble feature wall" cls="dark">
        {NAV.map(([l, h, x]) => <a key={l} href={h} className="ab dsk text-white hover:underline" style={{ ...pos(x, 44), ...IN, fontWeight: 300, fontSize: fs(19, 12) }}>{l}</a>)}
        {SUB.map(([l, x]) => <a key={l} href="#materials" className="ab dsk hover:underline" style={{ ...pos(x, 122), ...IN, fontWeight: 300, fontSize: fs(19, 12), color: "#ddd" }}>{l}</a>)}
        <a href="#contact" className="ab dsk" style={{ ...pos(1472, 31, 224), height: u(58), lineHeight: u(58), textAlign: "center", ...IN, fontWeight: 300, fontSize: fs(19, 12), color: "#111" }}>Contact Us</a>
        <h1 className="ab" style={{ ...pos(160, 225, 1094), ...JO, fontSize: fs(125, 44), lineHeight: 1.0, color: "var(--wc)" }}>Extraordinary Space, taste + Style</h1>
        <P x={161} y={723} w={710} s={20}>{LONG}</P>
        <div className="grp"><Pill x={161} y={890} href="#about">Read More</Pill></div>
      </Sec>

      <Sec id="about" img="s-intro.jpg" alt="Kitchen, bathroom and living spaces finished in natural stone">
        <H x={160} y={1250 - 1200} w={1600} c="#111">Let us help you find the right stone for that gorgeous look in your kitchen, bath room, living room, bar, basement or commercial space.</H>
        <P x={160} y={1495 - 1200} w={1600} s={20} c="#111">Our extraordinary craftsmanship is the foundation of everything we do, as our dedicated team ensures the finest materials go into the design of your project. We customize each design, to help you transform your space into one that is both functional AND beautiful. We can help make dream designs come true, within your budget.</P>
        <p className="ab uppercase" style={{ ...pos(160, 1606 - 1200, 1100), ...IN, fontWeight: 700, fontSize: fs(35, 18), color: "#111" }}>Call us today at <a href="tel:6477469089" className="hover:underline">647-746-9089</a> for a FREE ESTIMATE.</p>
        <div className="cards">
          {FEATS.map(([t, x, y, d]) => (
            <div key={t} className="card">
              <p className="ab text-white" style={{ ...pos(x, y - 1200, 482), ...IN, fontWeight: 600, fontSize: fs(25, 16), whiteSpace: "nowrap" }}>{t}</p>
              {d && <p className="ab text-white" style={{ ...pos(x, 1899 - 1200, 482), ...IN, fontWeight: 300, fontSize: fs(19, 13), lineHeight: 1.4 }}>{d}</p>}
            </div>
          ))}
        </div>
        <div className="grp"><Pill x={817} y={2050 - 1200} href="#materials">Read More</Pill></div>
      </Sec>

      <Sec id="banner" img="s-banner.jpg" alt="Warm kitchen with wooden cabinets and stone counters" cls="dark">
        <H y={2277 - 2180} cls="c lg:px-[calc(365*var(--u))]">Perfecting natural stones into an artistic showpiece</H>
        <P y={2422 - 2180} cls="c lg:px-[calc(440*var(--u))]" st={{ fontWeight: 400 }}>{STD}</P>
        <div className="grp text-center"><Pill x={816} y={2500 - 2180} href="#beauty">Beauty Starts Here</Pill></div>
      </Sec>

      <Sec id="beauty" img="s-beauty.jpg" alt="Bedroom with a lit wooden slat headboard">
        <H x={162} y={2742 - 2650} w={778} c="#222">Beautifying Your Residence or Office Space</H>
        <P x={162} y={2897 - 2650} w={769} c="#222">We are a fabricator and installer of all-natural and engineered stone, with ashowroom that showcases a huge variety of slabs from around the world. Typically we begin your project with design suggestions. We manufacture using advanced technologies, and provide expert installation services with advice on countertop maintenance.</P>
        <ul>
          {[["Laser measured templating for kitchen and bathroom countertops design", 3044], ["CNC precision cutting and fabrication of the stone", 3106], ["Electric vacuum pump seam-setter to even out seam joints", 3168]].map(([t, y]) => <li key={y} className="ab" style={{ ...pos(212, y - 2650, 680), ...IN, fontWeight: 300, fontSize: fs(19, 14), color: "#222" }}><span className="mob" style={{ color: TAN }}>✓ </span>{t}</li>)}
        </ul>
        <div className="grp"><Pill x={162} y={3225 - 2650} href="#contact">Meet Us</Pill></div>
      </Sec>

      <Sec id="stats" img="s-stats.jpg" alt="">
        {[["100+", 160, "Projects Completed", 376], ["230+", 793, "Saticified Clients", 1018], ["25+", 1479, "Years Of Experence", 1651]].map(([n, x, l, lx]) => (
          <div key={n} className="row">
            <p className="ab" style={{ ...pos(x, 3418 - 3374 - 12), ...IN, fontWeight: 700, fontSize: fs(75, 36), color: "#222", lineHeight: 1.2 }}>{n}</p>
            <p className="ab" style={{ ...pos(lx, 3421 - 3374, 109), ...IN, fontSize: fs(19, 13), lineHeight: 1.2, color: "#222" }}>{l}</p>
          </div>
        ))}
      </Sec>

      <Sec id="materials" img="s-materials.jpg" alt="Kitchens in granite, quartz, premium quartz and porcelain">
        <H x={167} y={3576 - 3515} w={1587} c="#222">Naturally beautiful, elegant,high quality choices for your home or office renovation.</H>
        <P x={167} y={3721 - 3515} w={1587} c="#222">{STD}</P>
        <div className="cards">
          {MATS.map(([t, x]) => (
            <div key={t} className="card">
              <p className="ab text-white" style={{ ...pos(x, 4500 - 3515, 374), ...IN, fontWeight: 600, fontSize: fs(23, 16) }}>{t}</p>
              <p className="ab text-white" style={{ ...pos(x, 4537 - 3515, 360), ...IN, fontWeight: 300, fontSize: fs(17, 13), lineHeight: 1.3 }}>Lorem Ipsum has been the industry&apos;s standard dummy text ever since the 1500s,</p>
              <a href="#contact" className="ab underline text-white" style={{ ...pos(x, 4602 - 3515), ...IN, fontWeight: 300, fontSize: fs(18, 13) }}>Learn More</a>
            </div>
          ))}
        </div>
        <div className="grp text-center"><Pill x={816} y={4701 - 3515} href="#materials">View All</Pill></div>
      </Sec>

      <Sec id="work" img="s-work.jpg" alt="Wood and marble kitchen with bathroom, custom bar and fireplace thumbnails" cls="dark">
        <H x={119} y={4895 - 4820} w={1475}>Work with us. We are your one-stop-shop for all renovation and restoration needs!</H>
        <P x={119} y={5040 - 4820} w={915}>{STD}</P>
        <div className="mt-4 flex flex-wrap gap-3 lg:mt-0 lg:block">
          <p className="ab text-white lg:text-center" style={{ ...pos(147, 5391 - 4820, 255), ...IN, fontWeight: 600, fontSize: fs(59, 22) }}>Kitchens</p>
          {ROOMS.map(([t, x, w]) => <p key={t} className="ab text-white lg:text-center" style={{ ...pos(x, 5411 - 4820, w), ...IN, fontWeight: 600, fontSize: fs(23, 15), margin: 0, whiteSpace: "nowrap" }}>{t}</p>)}
        </div>
      </Sec>

      <Sec id="atmosphere" img="s-atmo.jpg" alt="Open kitchen and living room with glossy cabinets" cls="dark">
        <H y={5713 - 5550} cls="c lg:px-[calc(293*var(--u))]">Creating an atmosphere that reflects your style and desires.</H>
        <P y={5868 - 5550} cls="c lg:px-[calc(160*var(--u))]">{LONG}</P>
        <div className="grp text-center"><Pill x={769} y={5955 - 5550} w={321} href="#contact">Schedule Your Appointment</Pill></div>
      </Sec>

      <Sec id="testimonials" img="s-testi.jpg" alt="Client reviews from Jane Cooper and Kristin Watson">
        <H x={938} y={6243 - 6100} w={640} c="#222">See what our clients say about our work</H>
        <div className="cards">
          {[["Jane Cooper", 506, 627, 166], ["Kristin Watson", 1179, 1303, 194]].map(([n, x, nx, nw]) => (
            <div key={n} className="card">
              <p className="ab text-white" style={{ ...pos(x, 6652 - 6100, 535), ...IN, fontWeight: 500, fontSize: fs(21, 14), lineHeight: 1.6 }}>{QUOTE}</p>
              <p className="ab text-white" style={{ ...pos(nx, 6947 - 6100, nw), ...IN, fontWeight: 500, fontSize: fs(27, 17) }}>{n}</p>
            </div>
          ))}
        </div>
      </Sec>

      <Sec id="contact" img="s-contact.jpg" alt="Glossy beige kitchen with lit floor strips">
        <H x={160} y={7174 - 7120} w={804} c="#111">Come as you are and we will take care of the rest</H>
        <P x={1168} y={7193 - 7120} w={592} c="#111" cls="lg:text-right" st={{ fontWeight: 400 }}>{STD}</P>
        <p className="ab" style={{ ...pos(269, 7407 - 7120), ...JO, fontSize: fs(42, 24), color: TAN }}>Send us a message</p>
        <p className="ab" style={{ ...pos(269, 7479 - 7120, 566), ...IN, fontSize: fs(16, 13), color: "#121212", lineHeight: 1.5 }}>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo.</p>
        {sent ? (
          <p className="ab" style={{ ...pos(269, 7560 - 7120, 553), ...IN, fontSize: fs(20, 15), background: TAN, padding: u(24), borderRadius: 12 }}>Thank you — we’ll be in touch within one business day.</p>
        ) : (
          <form onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
            {[["First name", 269, 7560, 272, "text"], ["Last name", 550, 7560, 272, "text"], ["Phone number", 269, 7633, 553, "tel"], ["email", 269, 7706, 553, "email"]].map(([l, x, y, w, t]) => (
              <input key={l} className="fld" type={t} placeholder={l} aria-label={l} required={l !== "Phone number"} style={{ ...pos(x, y - 7120, w, 52), ...IN, fontSize: fs(16, 14) }} />
            ))}
            <textarea className="fld" rows={4} placeholder="Message" aria-label="Message" style={{ ...pos(269, 7779 - 7120, 553, 190), ...IN, fontSize: fs(16, 14), resize: "none", paddingTop: u(16) }} />
            <div className="grp"><button type="submit" className="pill" style={{ ...pos(269, 8004 - 7120, 225, 58), ...IN, fontSize: fs(19, 14) }}>Submit</button></div>
          </form>
        )}
      </Sec>

      <Sec id="newsletter" img="s-sub.jpg" alt="">
        <H y={8251 - 8180} c="#222" cls="c">Do you need help Anything?</H>
        <P y={8333 - 8180} c="#222" cls="c lg:px-[calc(160*var(--u))]">{LONG}</P>
        {sub ? (
          <p className="ab c" style={{ ...pos(0, 8425 - 8180), ...IN, fontSize: fs(19, 14) }}>Thanks for subscribing!</p>
        ) : (
          <form onSubmit={(e) => { e.preventDefault(); setSub(true); }} className="flex gap-2 lg:block">
            <input className="fld" type="email" required placeholder="Email Address" aria-label="Email Address" style={{ ...pos(479, 8412 - 8180, 640, 44), ...IN, fontWeight: 300, fontSize: fs(19, 14), background: "transparent" }} />
            <button type="submit" className="pill" style={{ ...pos(1151, 8418 - 8180, 225, 58), ...IN, fontSize: fs(19, 14) }}>Subscribe</button>
          </form>
        )}
      </Sec>

      <Sec id="footer" img="s-foot.jpg" alt="Quality Marble Design footer" cls="dark">
        <P x={162} y={8748 - 8594} w={741} c="#fff">{LONG}</P>
        <div className="grid grid-cols-2 gap-4 text-white lg:block" style={{ marginTop: 16 }}>
          <div>
            <h4 className="ab" style={{ ...pos(162, 8934 - 8594), fontWeight: 700, fontSize: fs(26, 17) }}>Quick Links</h4>
            {["Home", "About Us", "Testimonials", "Photo Gallery", "Blogs", "Contact Us"].map((l, i) => <a key={l} href="#top" className="ab hover:underline" style={{ ...pos(162, 8989 + i * 43 - 8594), fontSize: fs(26, 14) }}>{l}</a>)}
          </div>
          <div>
            {SUB.slice(0, 7).map(([l], i) => <a key={l} href="#materials" className="ab hover:underline" style={{ ...pos(420, 8989 + i * 43 - 8594), fontSize: fs(26, 14) }}>{l}</a>)}
          </div>
          <div>
            <h4 className="ab" style={{ ...pos(880, 8934 - 8594), fontWeight: 700, fontSize: fs(26, 17) }}>Legal Links</h4>
            {["Privacy Policy", "Cookie Policy", "Disclaimer", "Copyright"].map((l, i) => <a key={l} href="#top" className="ab hover:underline" style={{ ...pos(880, 8989 + i * 44 - 8594), fontSize: fs(26, 14) }}>{l}</a>)}
          </div>
          <div>
            <h4 className="ab" style={{ ...pos(1254, 8934 - 8594), fontWeight: 700, fontSize: fs(26, 17) }}>Social</h4>
            <p className="ab" style={{ ...pos(1290, 8993 - 8594, 481), fontWeight: 300, fontSize: fs(26, 14), color: "#9b9b9b", lineHeight: 1.1 }}>120 Norfinch Dr UNIT 3&amp;4, North York, ON M3N 1X3, Canada</p>
            <a href="tel:6478826780" className="ab" style={{ ...pos(1290, 9082 - 8594), fontWeight: 300, fontSize: fs(26, 14), color: "#9b9b9b" }}>(647)882-6780</a>
            <a href="mailto:qualitymarbledesign@yahoo.ca" className="ab" style={{ ...pos(1290, 9135 - 8594), fontWeight: 300, fontSize: fs(26, 14), color: "#9b9b9b" }}>qualitymarbledesign@yahoo.ca</a>
          </div>
        </div>
        <p className="mob text-center" style={{ fontSize: 13, marginTop: 20 }}>© Copyright 2025 QUALITY MARBLE DESIGN</p>
      </Sec>
    </div>
  );
}
