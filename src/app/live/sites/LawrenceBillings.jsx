"use client";
import { useState } from "react";
import "@fontsource/jost/400.css";
import "@fontsource/jost/500.css";
import "@fontsource/jost/700.css";

// Coded from the "Slide 16:9 - 86" Figma design (Lawrence Billings — "Hath God Said…").
// The dark forest art, hooded figure, distressed serif titles, book mockups, hexagon buttons and
// torn testimonial cards are the design itself captured with text hidden; copy and links are live code.
const A = (f) => `/live/lawrence-billings/${f}`;
const u = (n) => `calc(${n} * var(--u))`;
const fs = (n, min) => `max(${min}px, calc(${n} * var(--u)))`;
const CSS = `
.lb{--u:calc(min(100vw,1920px)/1920);font-family:Jost,system-ui,sans-serif;color:#fff;background:#0b0b06;overflow-x:hidden}
.lb .sec{position:relative}
.lb .layer{padding:24px 20px 36px}
.lb .ab{display:block}.lb .ab+.ab{margin-top:14px}
.lb .hx{display:inline-flex;align-items:center;justify-content:center;font-weight:700;font-size:${fs(18, 13)};transition:transform .25s,filter .25s}
.lb .hx:hover{transform:translateY(-2px);filter:brightness(1.25)}
@media(min-width:1024px){
  .lb .layer{position:absolute;inset:0;padding:0}
  .lb .ab{position:absolute;left:var(--x);top:var(--y);width:var(--w,auto);margin:0!important}
  .lb .ab.c{left:0;right:0;text-align:center}
  .lb .hx{width:var(--hw);height:var(--hh)}
  .lb .mob{display:none!important}
}
@media(max-width:1023px){
  .lb .ab.c{text-align:center}.lb .dsk{display:none!important}
  .lb .hx{background:#4a4740;border:1px solid #8c6b4f;padding:10px 26px;clip-path:polygon(12% 0,88% 0,100% 50%,88% 100%,12% 100%,0 50%)}
}
`;
const pos = (x, y, w) => ({ "--x": u(x), "--y": u(y), ...(w ? { "--w": u(w) } : {}) });
function Sec({ id, img, alt, children }) {
  return <section id={id} className="sec"><img src={A(img)} alt={alt} className="block w-full" /><div className="layer">{children}</div></section>;
}
const Hx = ({ x, y, w = 215, h = 60, href, label }) => <a href={href} className="ab hx" style={{ ...pos(x, y - 4), "--hw": u(w), "--hh": u(h) }}>{label}</a>;
const Pair = ({ y, x1, x2, h }) => (
  <div className="ab flex flex-wrap gap-3 lg:contents">
    <Hx x={x1} y={y} h={h} href="#about" label="Read More" />
    <Hx x={x2} y={y} h={h} href="#books" label="Buy Now" />
  </div>
);
const NAV = [["Home", "#top", 643], ["About the Author", "#about", 768], ["About the Books", "#books", 981], ["Testimonials", "#reviews", 1188]];
const BOOK = "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry’s standard dummy text ever since the 1500s, Lorem Ipsum is simply dummy text of the printing and typesetting industry.";

export default function LawrenceBillings() {
  const [menu, setMenu] = useState(false);
  return (
    <div className="lb" id="top">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <div className="mob sticky top-0 z-40 flex items-center justify-between bg-[#0b0b06]/95 px-5 py-3">
        <a href="#top" style={{ fontFamily: "cursive", fontSize: 22 }}>Lawrence Billings</a>
        <button onClick={() => setMenu(!menu)} className="rounded border border-[#8c6b4f] px-4 py-1.5 text-sm">{menu ? "Close" : "Menu"}</button>
        {menu && <nav className="absolute left-4 right-4 top-full mt-2 grid gap-3 rounded-xl bg-[#14120b] p-5">{[...NAV, ["Contact Us", "#contact"]].map(([l, h]) => <a key={l} href={h} onClick={() => setMenu(false)}>{l}</a>)}</nav>}
      </div>

      <Sec id="hero" img="s-hero.jpg" alt="Hath God Said — a hooded figure in a dark forest">
        <h1 className="sr-only">“Hath God Said…” — The Machinery of Persuasion &amp; The Subversion of Reality</h1>
        <a href="#top" aria-label="Lawrence Billings home" className="ab dsk" style={{ ...pos(150, 30), width: u(240), height: u(56) }} />
        {NAV.map(([l, h, x]) => <a key={l} href={h} className="ab dsk hover:text-[#c9a27e]" style={{ ...pos(x, 57), fontSize: fs(18, 13) }}>{l}</a>)}
        <div className="dsk"><Hx x={1544} y={47} w={215} h={62} href="#contact" label="Contact Us" /></div>
        <p className="ab" style={{ ...pos(160, 470, 930), fontSize: fs(67, 30), lineHeight: 1.12 }}>The Machinery of Persuasion &amp; The Subversion of Reality</p>
        <p className="ab" style={{ ...pos(160, 634, 939), fontSize: fs(21, 15), lineHeight: 1.6, letterSpacing: ".02em" }}>“When truth is framed, clarity becomes rebellion, and when meaning is manipulated, preception becomes warfare.”</p>
        <Pair y={725} x1={160} x2={405} />
      </Sec>

      <Sec id="about" img="s-about.jpg" alt="Portrait holding a Bible">
        <div className="ab" style={{ ...pos(929, 266, 817), fontSize: fs(18, 15), lineHeight: 1.9, letterSpacing: ".055em" }}>
          <p>Lawrence Allan Billings is a retired Boeing professional, investigative writer, and founder of Revelation Works, a nonprofit dedicated to equipping educators, homeschoolers, and truth-seekers with tools for discernment and clarity. With over two decades of experience in technical and managerial roles, Lawrence brings a unique blend of strategic insight, historical analysis, and spiritual depth to his work.</p>
          <p style={{ marginTop: u(34) }}>His writing explores the intersection of faith, psychology, and symbolic control, challenging readers to examine the narratives that shape culture, belief, and identity. Through layered curriculum design and forensic case studies, Lawrence empowers others to reclaim intellectual sovereignty and spiritual agency.</p>
        </div>
        <Hx x={930} y={647} h={63} href="#books" label="Read More" />
      </Sec>

      <Sec id="books" img="s-books.jpg" alt="Hath God Said — teen and adult editions">
        {[[410, 308, "Hath God Said… (Teen Version)", 374, 620], [1118, 1020, "Hath God Said… (Adult Version)", 1086, 1332]].map(([tx, dx, t, b1, b2]) => (
          <div key={t} className="lg:contents mt-6 block">
            <p className="ab lg:text-left" style={{ ...pos(tx, 1116, 420), fontSize: fs(29, 20) }}>{t}</p>
            <p className="ab lg:text-center" style={{ ...pos(dx, 1158, 593), fontSize: fs(18, 14), lineHeight: 1.65, letterSpacing: ".07em" }}>{BOOK}</p>
            <Pair y={1331} x1={b1} x2={b2} />
          </div>
        ))}
      </Sec>

      <Sec id="trailer" img="s-trailer.jpg" alt="Book trailer — a misty forest at night">
        <a href="#trailer" aria-label="Play trailer" className="ab dsk" style={{ ...pos(800, 600), width: u(320), height: u(220) }} />
      </Sec>

      <Sec id="reviews" img="s-reviews.jpg" alt="Reader testimonials">
        {[39, 700, 1361].map((x, i) => (
          <div key={x} className={`lg:contents mt-4 block rounded-lg bg-[#8c6b4f] p-4 ${i !== 1 ? "lg:opacity-60" : ""}`}>
            <p className="ab" style={{ ...pos(x + 43, 273), fontSize: fs(21, 15) }}>5/5</p>
            <p className="ab dsk" style={{ ...pos(x + 486, 273), fontSize: fs(21, 15) }}>1/10</p>
            <p className="ab" style={{ ...pos(x, 333, 520), fontSize: fs(21, 15), lineHeight: 1.45}}>I’ve tried many platforms, but UI Wiki stands out for its attention to detail and clean aesthetics. Highly recommend!</p>
            <p className="ab" style={{ ...pos(x + 105, 458), fontSize: fs(21, 15) }}>Ashley cook</p>
            <p className="ab" style={{ ...pos(x + 105, 499), fontSize: fs(19, 13) }}>CEO, company</p>
          </div>
        ))}
      </Sec>

      <Sec id="contact" img="s-foot.jpg" alt="Footer">
        <div className="lg:contents grid gap-5 rounded-xl bg-[#14120b] p-5">
          <p className="ab" style={{ ...pos(160, 184, 533), fontSize: fs(18, 14), lineHeight: 1.75, letterSpacing: ".06em" }}>Lorem Ipsum is simply dummy text of the printing and typesetting industry.</p>
          {[[912, "Quick Links", [["Home", "#top"], ["About the Author", "#about"], ["About the Book", "#books"], ["Testimonials", "#reviews"], ["Contact Us", "#contact"]]], [1201, "Legal Links", [["Privacy Policy", "#"], ["Terms & Conditions", "#"], ["Disclaimer", "#"]]], [1510, "Contact Info", [["admin@revelation-works.org", "mailto:admin@revelation-works.org"]]]].map(([x, t, ls]) => (
            <div key={t} className="ab" style={pos(x, 74)}>
              <p style={{ fontSize: fs(24, 17) }}>{t}</p>
              <div className="grid text-white/80" style={{ marginTop: u(28), rowGap: u(14), fontSize: fs(21, 14) }}>{ls.map(([l, h]) => <a key={l} href={h} className="hover:text-white">{l}</a>)}</div>
            </div>
          ))}
          <p className="ab c" style={{ ...pos(0, 455), fontSize: fs(24, 13) }}>© Lawrence Billings. All Rights Reserved.</p>
        </div>
      </Sec>
    </div>
  );
}
