"use client";
import { useState } from "react";
import "@fontsource/bebas-neue/400.css";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/700.css";

// Coded from the "Frame 53" Figma design (Hollie Benyosef — Schnauzer Tales: Mini Schnauzers).
// Pencil-drawn illustrations, the book lockup, signatures, tag buttons and brush shapes are the
// design itself captured with text hidden; copy, nav, buttons and the testimonial slider are live code.
const A = (f) => `/live/hollie-benyosef/${f}`;
const BR = "#332c17";
const u = (n) => `calc(${n} * var(--u))`;
const fs = (n, min) => `max(${min}px, calc(${n} * var(--u)))`;
const BB = { fontFamily: "'Bebas Neue', sans-serif", color: BR, lineHeight: 0.95 };
const CSS = `
.hb{--nw:normal;--u:calc(min(100vw,1920px)/1920);font-family:Inter,system-ui,sans-serif;color:#111;background:#a8914e;overflow-x:hidden}
.hb .sec{position:relative}
.hb .layer{padding:24px 20px 36px}
.hb .ab{display:block}.hb .ab+.ab{margin-top:14px}
.hb .tag{display:inline-flex;align-items:center;justify-content:center;font-size:${fs(17, 13)};transition:transform .25s}
.hb .tag:hover{transform:translateY(-2px)}
@media(min-width:1024px){
  .hb .layer{position:absolute;inset:0;padding:0}
  .hb .ab{position:absolute;left:var(--x);top:var(--y);width:var(--w,auto);margin:0!important}
  .hb .ab.c{left:0;right:0;text-align:center}
  .hb .tag{width:var(--tw);height:${u(53)}}
  .hb .mob{display:none!important}
  .hb{--nw:nowrap}
}
@media(max-width:1023px){
  .hb .ab.c{text-align:center}.hb .dsk{display:none!important}
  .hb .tag{background:#e3d6a7;border:1px solid ${BR};border-radius:0 10px 0 0;padding:11px 26px}
}
`;
const pos = (x, y, w) => ({ "--x": u(x), "--y": u(y), ...(w ? { "--w": u(w) } : {}) });
function Sec({ id, img, alt, children }) {
  return <section id={id} className="sec"><img src={A(img)} alt={alt} className="block w-full" /><div className="layer">{children}</div></section>;
}
const Tag = ({ x, y, w = 230, href, label }) => <a href={href} className="ab tag" style={{ ...pos(x, y - 5), "--tw": u(w) }}>{label}</a>;
const Pair = ({ y, x1, x2, a = "#author", b = "#contact" }) => (
  <div className="ab flex flex-wrap justify-center gap-3 lg:contents">
    <Tag x={x1} y={y} href={a} label="Read More" />
    <Tag x={x2} y={y} href={b} label="Buy Now" />
  </div>
);
const SED = "Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo. Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi";
const NESC = "nesciunt. Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet, consectetur, adipisci velit, sed quia non numquam eius modi tempora incidunt ut labore et dolore magnam aliquam quaerat voluptatem. Ut enim ad minima veniam, quis nostrum exercitationem ullam corporis suscipit laboriosam, nisi ut aliquid ex ea commodi consequatur? Quis autem vel eum iure reprehenderit qui in ea voluptate velit esse quam nihil molestiae consequatur, vel illum qui dolorem eum fugiat quo voluptas nulla pariatur";
const NAV = [["Home", "#top", 619], ["About the Author", "#author", 747], ["About the Books", "#book", 975], ["Testimonials", "#reviews", 1198]];
const REVIEWS = [["Darlene Robertson", "Client"], ["Marvin McKinney", "Dog lover"], ["Esther Howard", "Breeder"]];
const body = { fontSize: fs(18, 15), lineHeight: 1.6, letterSpacing: ".02em" };

export default function HollieBenyosef() {
  const [menu, setMenu] = useState(false);
  const [r, setR] = useState(0);
  return (
    <div className="hb" id="top">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <div className="mob sticky top-0 z-40 flex items-center justify-between px-5 py-3" style={{ background: "#e7dcae" }}>
        <a href="#top" style={{ fontFamily: "cursive", fontSize: 22, color: BR }}>Hollie Benyosef</a>
        <button onClick={() => setMenu(!menu)} className="tag" style={{ padding: "7px 16px" }}>{menu ? "Close" : "Menu"}</button>
        {menu && <nav className="absolute left-4 right-4 top-full mt-2 grid gap-3 p-5 shadow-lg" style={{ background: "#e7dcae" }}>{[...NAV, ["Contact Us", "#contact"]].map(([l, h]) => <a key={l} href={h} onClick={() => setMenu(false)}>{l}</a>)}</nav>}
      </div>
      <Sec id="hero" img="s-hero.jpg" alt="Schnauzer Tales — two pencil-drawn miniature schnauzers in a meadow">
        <h1 className="sr-only">Schnauzer Tales — Mini Schnauzers by Hollie Benyosef</h1>
        <a href="#top" aria-label="Hollie Benyosef home" className="ab dsk" style={{ ...pos(150, 26), width: u(240), height: u(56) }} />
        {NAV.map(([l, h, x]) => <a key={l} href={h} className="ab dsk hover:underline" style={{ ...pos(x, 52), fontSize: fs(18, 13), color: "#222" }}>{l}</a>)}
        <div className="dsk"><Tag x={1532} y={46} w={230} href="#contact" label="Contact Us" /></div>
        <p className="ab c lg:px-[calc(448*var(--u))]" style={{ ...pos(0, 604), fontSize: fs(18, 15), fontWeight: 500, lineHeight: 1.6, letterSpacing: ".045em" }}>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry’s standard dummy text ever since the 1500s, Lorem Ipsum is simply dummy text of the printing and typesetting industry.</p>
        <Pair y={727} x1={722} x2={967} />
      </Sec>

      <Sec id="author" img="s-about.jpg" alt="Portrait of author Hollie Benyosef">
        <h2 className="ab" style={{ ...pos(282, 23), ...BB }}><span style={{ fontSize: fs(125, 52) }}>About</span> <span style={{ fontSize: fs(80, 34) }}>the</span></h2>
        <h2 className="ab" style={{ ...pos(565, 127), ...BB, fontSize: fs(125, 52) }}>Author</h2>
        <p className="ab" style={{ ...pos(837, 321, 920), ...body }}>{SED}</p>
        <p className="ab" style={{ ...pos(837, 506, 838), fontSize: fs(24, 17), fontWeight: 700, color: "#141414", whiteSpace: "var(--nw)" }}>Lorem Ipsum is simply dummy text of the printing and typesetting industry</p>
        <Tag x={835} y={793} w={231} href="#book" label="Read More" />
      </Sec>

      <Sec id="book" img="s-book.jpg" alt="Schnauzer Tales book cover and back cover">
        <h2 className="ab" style={{ ...pos(977, 559, 786), ...BB, fontSize: fs(86, 40) }}>About The Book</h2>
        <p className="ab" style={{ ...pos(977, 678, 786), ...body }}>{SED}</p>
        <p className="ab" style={{ ...pos(977, 817, 786), ...body }}>{NESC}</p>
        <Pair y={1061} x1={976} x2={1221} a="#trailer" />
      </Sec>

      <Sec id="trailer" img="s-trailer.jpg" alt="Book trailer — a schnauzer running in the park">
        <h2 className="ab c" style={{ ...pos(0, 50), ...BB, fontSize: fs(113, 44) }}>Book Trailer</h2>
      </Sec>

      <Sec id="reviews" img="s-reviews.jpg" alt="Reader testimonials">
        <h2 className="ab c" style={{ ...pos(0, 41), ...BB, fontSize: fs(113, 44) }}>What Our Client’s Say</h2>
        <p className="ab c lg:px-[calc(526*var(--u))]" style={{ ...pos(0, 175), fontSize: fs(18, 14), lineHeight: 1.6 }}>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry’s standard dummy text ever since the 1500s, when an unknown printer</p>
        <button aria-label="Previous review" onClick={() => setR((r + 2) % 3)} className="ab dsk rounded-full" style={{ ...pos(408, 512), width: u(52), height: u(52) }} />
        <button aria-label="Next review" onClick={() => setR((r + 1) % 3)} className="ab dsk rounded-full" style={{ ...pos(1500, 512), width: u(52), height: u(52) }} />
        <div className="ab c rounded-xl p-5 lg:p-0 lg:rounded-none bg-[#463a1f] lg:bg-transparent" style={{ ...pos(0, 508), color: "#fff" }}>
          <p className="uppercase" style={{ fontSize: fs(25, 18) }}>{REVIEWS[r][0]}</p>
          <p style={{ fontSize: fs(17, 13), marginTop: u(6) }}>{REVIEWS[r][1]}</p>
          <p style={{ fontSize: fs(18, 14), lineHeight: 1.55, marginTop: u(10) }} className="lg:px-[calc(430*var(--u))]">Lorem Ipsum is simply dummy text of the printing and typesetting industry Lorem Ipsum has been the industry’s<br />Lorem Ipsum is simply dummy text of the printing and typesetting industry</p>
          <div className="mob mt-4 flex justify-center gap-4"><button onClick={() => setR((r + 2) % 3)} className="h-10 w-10 rounded-full border border-white">←</button><button onClick={() => setR((r + 1) % 3)} className="h-10 w-10 rounded-full border border-white">→</button></div>
        </div>
      </Sec>

      <Sec id="contact" img="s-foot.jpg" alt="Footer">
        <div className="lg:contents grid gap-5 rounded-xl bg-[#4b4224] p-5" style={{ color: "#fff" }}>
          <p className="ab" style={{ ...pos(160, 183, 533), fontSize: fs(18, 14), lineHeight: 1.6, color: "#fff" }}>Lorem Ipsum is simply dummy text of the printing and typesetting industry.</p>
          {[[912, "Quick Links", [["Home", "#top"], ["About the Author", "#author"], ["About the Book", "#book"], ["Testimonials", "#reviews"], ["Contact Us", "#contact"]]], [1210, "Legal Links", [["Privacy Policy", "#"], ["Terms & Conditions", "#"]]], [1531, "Contact Info", [["example@gmail.com", "mailto:example@gmail.com"]]]].map(([x, t, ls]) => (
            <div key={t} className="ab" style={{ ...pos(x, 76), color: "#fff" }}>
              <p style={{ fontSize: fs(24, 17) }}>{t}</p>
              <div className="grid" style={{ marginTop: u(22), rowGap: u(8), fontSize: fs(21, 14) }}>{ls.map(([l, h]) => <a key={l} href={h} className="hover:underline">{l}</a>)}</div>
            </div>
          ))}
          <p className="ab c" style={{ ...pos(0, 422), fontSize: fs(21, 13), color: "#fff" }}>© <b>HOLLIE BENYOSEF</b>. All Rights Reserved.</p>
        </div>
      </Sec>
    </div>
  );
}
