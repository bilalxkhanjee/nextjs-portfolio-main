"use client";
import { useState } from "react";
import "@fontsource/luckiest-guy/400.css";
import "@fontsource/montserrat-alternates/400.css";

// Coded from "Frame 2121453504" in the Figma file (Toysion — RC car parts store). Photography,
// taped polaroids, category icons, brand logos, product shots, angled buttons, prices and payment
// badges are the design itself captured with text hidden; nav, search, headings, copy, category links,
// product names, the contact form and the footer are live code.
const A = (f) => `/live/toysion/${f}`;
const MINT = "#63f7b0", LIME = "#eef55a";
const u = (n) => `calc(${n} * var(--u))`;
const fs = (n, min) => `max(${min}px, calc(${n} * var(--u)))`;
const LG = { fontFamily: "'Luckiest Guy', cursive", lineHeight: 1.05 };
const MA = { fontFamily: "'Montserrat Alternates', sans-serif" };
const CSS = `
.tys{--u:calc(min(100vw,1920px)/1920);font-family:'Montserrat Alternates',sans-serif;color:#fff;background:#262626;overflow-x:hidden}
.tys .sec{position:relative}
.tys .layer{padding:24px 20px 36px}
.tys .ab{display:block}.tys .ab+.ab{margin-top:14px}
.tys .btn{display:inline-flex;align-items:center;justify-content:center;white-space:nowrap;padding:10px 20px;color:#282828;background:var(--bb,${LIME});clip-path:polygon(0 0,100% 0,100% 80%,94% 100%,0 100%);font-family:'Luckiest Guy',cursive}
.tys .fld{width:100%;background:transparent;outline:none;color:#fff}
.tys .clamp3{display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}
@media(min-width:1024px){
  .tys .layer{position:absolute;inset:0;padding:0}
  .tys .ab{position:absolute;left:var(--x);top:var(--y);width:var(--w,auto);margin:0!important}
  .tys .ab.c{left:0;right:0;text-align:center}
  .tys .btn{position:absolute;left:var(--x);top:var(--y);width:var(--w);height:var(--h);padding:0;background:transparent!important;clip-path:none}
  .tys .mob{display:none!important}
  .tys .fld{position:absolute;left:var(--x);top:var(--y);width:var(--w);height:var(--h);border:0}
}
@media(max-width:1023px){
  .tys .dsk{display:none!important}
  .tys .ab.c{text-align:center}
  .tys .grp{margin-top:16px}
  .tys .cats{--cc:#63f7b0;display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:12px}.tys .cats .ab{margin:0!important;background:#3a3a3a;border-radius:8px;padding:10px}
  .tys .prods{display:grid;gap:12px;margin-top:14px}.tys .prods .ab{margin:0!important}
  .tys .light{background:var(--lb);color:#10151e}
  .tys .fld{border-bottom:1px solid #aaa;padding:8px 0;margin-bottom:10px;display:block}
}
`;
const pos = (x, y, w, h) => ({ "--x": u(x), "--y": u(y), ...(w ? { "--w": u(w) } : {}), ...(h ? { "--h": u(h) } : {}) });
function Sec({ id, img, alt, children, cls = "", st }) {
  return <section id={id} className={`sec ${cls}`} style={st}><img src={A(img)} alt={alt} className="block w-full" /><div className="layer">{children}</div></section>;
}
const Btn = ({ x, y, w = 164, h = 48, href, bb, s = 14, children }) => <a href={href} className="btn" style={{ ...pos(x, y, w, h), "--bb": bb, fontSize: fs(s, 13) }}>{children}</a>;
const H = ({ x = 0, y, w, s = 70, cls = "", children }) => <h2 className={`ab ${cls}`} style={{ ...pos(x, y, w), ...LG, fontSize: fs(s, 34) }}>{children}</h2>;
const P = ({ x = 0, y, w, s = 18, c = "#fff", cls = "", children }) => <div className={`ab ${cls}`} style={{ ...pos(x, y, w), ...MA, fontSize: fs(s, 13), lineHeight: 1.55, color: c }}>{children}</div>;
const NAV = [["Home", "#top", 476], ["About Us", "#about", 562], ["Shop", "#featured", 674], ["Category", "#categories", 755], ["Brands", "#brands", 872]];
const LOREM = "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.";
const LOREM2 = "It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.";
const PART = "Fits Traxxas XRT Ultimate 2CH TQi 2.4GHz Radio Transmitter & TSM Receiver 6533X 5ch Rx";
const NEWS = "Check out our new releases and get ready to add some new products to your lineup.";
const CATS = [["Buggy", 360, 1128], ["Truggy", 760, 1128], ["Off-Road", 1160, 1128], ["on-road", 1560, 1128], ["Crawler", 560, 1233], ["Boats", 960, 1233], ["Dirt Bikes", 1360, 1233]];
const COLS = [
  ["Resources & Support", 162, ["FAQ: Cancelling Orders", "FAQ: Pre-Order/Back-Order", "FAQ: Wish List"], 7846, 58],
  ["Customer Service", 663, ["Contact Us", "Start a Return", "Return Policy", "Request Account Information"], 7841, 51],
  ["Shopping Help", 1132, ["International Shipping", "Payments Accepted", "Privacy Policy", "Shipping Information", "Shipping Restrictions", "In-Store Pickup"], 7841, 51.6],
  ["Company Info", 1545, ["About Us", "Business Location", "Terms Of Use", "Why Shop With Us?"], 7841, 51],
];
const Prods = ({ xs, y, w, c, base }) => (
  <div className="prods">
    {xs.map((x) => <p key={x} className="ab clamp3" style={{ ...pos(x, y - base, w), ...MA, fontSize: fs(18, 13), lineHeight: 1.3, color: c }}>{PART}<span className="mob"> — <b>$63.95</b> <s>$69.95</s></span></p>)}
  </div>
);

export default function Toysion() {
  const [menu, setMenu] = useState(false);
  const [sent, setSent] = useState(false);
  return (
    <div className="tys" id="top">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <div className="mob sticky top-0 z-40 flex items-center justify-between px-5 py-3" style={{ background: "#262626", borderBottom: `2px solid ${MINT}` }}>
        <a href="#top" style={{ ...MA, fontWeight: 700, fontSize: 20 }}>✦ Toysion</a>
        <button onClick={() => setMenu(!menu)} className="rounded px-4 py-1.5 text-sm" style={{ background: MINT, color: "#282828", ...LG }}>{menu ? "Close" : "Menu"}</button>
        {menu && <nav className="absolute left-4 right-4 top-full mt-2 grid gap-3 rounded-xl p-5" style={{ background: "#333", ...LG }}>{[...NAV, ["Contact Us", "#contact"]].map(([l, h]) => <a key={l} href={h} onClick={() => setMenu(false)}>{l}</a>)}</nav>}
      </div>

      <Sec id="hero" img="s-hero.jpg" alt="Orange RC monster truck kicking up dust">
        {NAV.map(([l, h, x]) => <a key={l} href={h} className="ab dsk hover:underline" style={{ ...pos(x, 56), ...LG, fontSize: fs(16, 12) }}>{l}</a>)}
        <form className="dsk" onSubmit={(e) => e.preventDefault()}>
          <input className="fld" placeholder="Enter part number or search term" aria-label="Search parts" style={{ ...pos(1030, 37, 280, 48), ...MA, fontSize: fs(13, 11), color: "#222" }} />
        </form>
        <a href="#contact" className="ab dsk flex items-center justify-center" style={{ ...pos(1541, 37, 163), height: u(48), ...LG, fontSize: fs(14, 11), color: "#282828" }}>Contact Us</a>
        <h1 className="ab c lg:px-[calc(422*var(--u))]" style={{ ...pos(0, 304), ...LG, fontSize: fs(100, 40), lineHeight: 0.95 }}>Brand New Parts. Removed From Brand New Vehicles.</h1>
        <P y={573} s={22} cls="c lg:px-[calc(533*var(--u))]">Lorem Ipsum is simply dummy text of the printing and typesetting industry.</P>
        <div className="grp text-center lg:text-left"><Btn x={879} y={626} w={162} h={49} href="#categories">Show Your Parts</Btn></div>
      </Sec>

      <Sec id="categories" img="s-about.jpg" alt="RC vehicle categories and taped photos of RC crawlers">
        <div className="cats">
          {CATS.map(([l, x, y]) => <a key={l} href="#featured" className="ab uppercase hover:underline" style={{ ...pos(x, y - 980), ...LG, fontSize: fs(22, 15), color: l === "Crawler" ? "var(--cc,#282828)" : "#fff" }}>{l}</a>)}
        </div>
        <div id="about" style={{ marginTop: 24 }}>
          <H x={160} y={1402 - 980}>About Us</H>
          <P x={160} y={1470 - 980} w={654} s={17.6}><p>{LOREM}</p><p style={{ marginTop: "1.55em" }}>{LOREM2}</p></P>
          <div className="grp"><Btn x={160} y={1739 - 980} href="#featured">Read More</Btn></div>
        </div>
      </Sec>

      <Sec id="brands" img="s-brands.jpg" alt="Brand logos: HPI Racing, CEN, HoBao, Redcat, Kyosho, Mugen Seiki, Traxxas, Arrma, Losi and Team Corally">
        <H y={2478 - 2354} cls="c">Shop Parts by Brand</H>
      </Sec>

      <Sec id="featured" img="s-featured.jpg" alt="Featured items: differential housing, wheel set and a buggy body" cls="light" st={{ "--lb": LIME }}>
        <div style={{ color: "#fff" }} className="rounded-lg bg-[#262626] p-4 lg:bg-transparent lg:p-0">
          <H x={215} y={3114 - 2850} w={319}>Featured Items</H>
          <P x={215} y={3239 - 2850} w={319} s={17}>{NEWS}</P>
          <div className="grp"><Btn x={215} y={3322 - 2850} bb={MINT} href="#featured">Shop Now</Btn></div>
        </div>
        <Prods xs={[826, 1263, 1699]} y={3330} w={399} c="#10151e" base={2850} />
      </Sec>

      <Sec id="lorem1" img="s-lorem1.jpg" alt="Lime green RC monster truck">
        <H x={160} y={3863 - 3599} w={441}>Lorem Ipsum</H>
        <P x={160} y={3938 - 3599} w={654} s={17.6}><p>{LOREM}</p><p style={{ marginTop: "1.55em" }}>{LOREM2}</p></P>
        <div className="grp"><Btn x={160} y={4214 - 3599} href="#contact">Read More</Btn></div>
      </Sec>

      <Sec id="lorem2" img="s-lorem2.jpg" alt="RC car chassis and a cross wrench on a tire">
        <H x={564} y={4642 - 4570} w={816} cls="lg:text-center">Lorem Ipsum</H>
        <P x={660} y={4724 - 4570} w={625} cls="lg:text-center">{LOREM}</P>
        <div className="grp"><Btn x={903} y={4857 - 4570} w={138} h={40} href="#contact">Contact Us</Btn></div>
      </Sec>

      <Sec id="picks" img="s-picks.jpg" alt="Top picks: shock absorbers, a Spektrum servo, a receiver box and suspension arms">
        <H x={158} y={5080 - 4969} w={315}>Top Picks</H>
        <P x={158} y={5153 - 4969} w={319}>{LOREM}</P>
        <div className="grp"><Btn x={571} y={5439 - 4969} bb={MINT} href="#picks">Shop Now</Btn></div>
        <Prods xs={[822, 1142, 1462]} y={5362} w={293} c="#fff" base={4969} />
      </Sec>

      <Sec id="justin" img="s-justin.jpg" alt="Just in: green RC truggy jumping a dirt hill, with new parts" cls="light" st={{ "--lb": MINT }}>
        <div style={{ color: "#fff" }} className="rounded-lg bg-[#262626] p-4 lg:bg-transparent lg:p-0">
          <H x={215} y={5900 - 5636} w={300}>Just In</H>
          <P x={215} y={5964 - 5636} w={319} s={17}>{NEWS}</P>
          <div className="grp"><Btn x={215} y={6049 - 5636} href="#justin">Shop Now</Btn></div>
        </div>
        <Prods xs={[826, 1263, 1699]} y={6116} w={399} c="#10151e" base={5636} />
      </Sec>

      <Sec id="contact" img="s-contact.jpg" alt="Orange RC crawler jeep">
        <H x={365} y={6593 - 6385}>Contact Us</H>
        {sent ? (
          <p className="ab" style={{ ...pos(365, 6680 - 6385, 531), ...MA, fontSize: fs(20, 15), background: MINT, color: "#282828", padding: u(24) }}>Thanks! We’ll be in touch shortly.</p>
        ) : (
          <form onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
            {[["Name*", 6664, 6707, "text"], ["Email Address*", 6765, 6814, "email"], ["Phone Number*", 6861, 6915, "tel"]].map(([l, y, ly, t]) => (
              <label key={l} className="block">
                <span className="ab" style={{ ...pos(365, y - 6385), ...MA, fontSize: fs(15, 12), color: "#ddd" }}>{l}</span>
                <input className="fld" type={t} required aria-label={l} style={{ ...pos(365, y + 20 - 6385, 531, ly - y - 22), ...MA, fontSize: fs(16, 14) }} />
              </label>
            ))}
            <label className="block">
              <span className="ab" style={{ ...pos(365, 6953 - 6385), ...MA, fontSize: fs(15, 12), color: "#ddd" }}>Your Message*</span>
              <textarea className="fld" required rows={3} aria-label="Your Message" style={{ ...pos(365, 6975 - 6385, 531, 98), ...MA, fontSize: fs(16, 14), resize: "none" }} />
            </label>
            <div className="grp"><button type="submit" className="btn" style={{ ...pos(365, 7092 - 6385, 138, 40), "--bb": MINT, fontSize: fs(14, 13) }}>Submit</button></div>
          </form>
        )}
      </Sec>

      <Sec id="footer" img="s-foot.jpg" alt="Toysion footer with a blue RC truck and payment badges">
        <p className="ab uppercase" style={{ ...pos(165, 7565 - 7397, 640), ...LG, fontWeight: 400, fontSize: fs(18, 13), lineHeight: 1.8, letterSpacing: ".02em", fontFamily: "'Montserrat Alternates',sans-serif" }}>Toysion is an independent company that is not affiliated in any way with any manufacturer of any of the parts that it offers for sale on its website.</p>
        <a href="#contact" className="ab" style={{ ...pos(1453, 7634 - 7397), ...MA, fontSize: fs(24, 16) }}>Contact With Us</a>
        <div className="grid grid-cols-2 gap-4 lg:block" style={{ marginTop: 16 }}>
          {COLS.map(([h, x, items, y0, step]) => (
            <div key={h}>
              <h4 className="ab" style={{ ...pos(x, 7777 - 7397), ...MA, fontSize: fs(28, 17) }}>{h}</h4>
              {items.map((it, i) => <a key={it} href="#top" className="ab hover:underline" style={{ ...pos(x, y0 + i * step - 7397), ...MA, fontSize: fs(18, 13) }}>{it}</a>)}
            </div>
          ))}
        </div>
        <p className="mob text-center" style={{ fontSize: 12, marginTop: 20 }}>Copyright © 2026 Toysion All Rights Reserved.</p>
      </Sec>
    </div>
  );
}
