"use client";
import { useState } from "react";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/figtree/400.css";
import "@fontsource/figtree/500.css";

// Coded from "The British Vanity" in the Figma file. The serif display type (marquee, section titles,
// category labels, footer logo), photos, brand logos and icons are the design captured with its live
// text hidden; navigation, search, account buttons, copy, product cards, bag and footer are live code.
const A = (f) => `/live/british-vanity/${f}`;
const u = (n) => `calc(${n} * var(--u))`;
const fs = (n, min) => `max(${min}px, calc(${n} * var(--u)))`;
const CSS = `
.bv{--u:calc(min(100vw,1920px)/1920);font-family:'Inter',sans-serif;color:#111;background:#fff;overflow-x:hidden}
.bv .sec{position:relative;overflow:hidden}
.bv .layer{padding:20px 20px 30px}
.bv .ab{display:block}.bv .ab+.ab{margin-top:8px}
.bv .row{display:flex;gap:12px;align-items:baseline}.bv .row>.ab{margin-top:0!important}
.bv .card{border-top:1px solid #eee;padding-top:12px;margin-top:14px}
.bv .btn{display:inline-block;border:1px solid #111;padding:10px 18px;margin-top:12px;background:#fff}
.bv .fi{border:1px solid #ddd;padding:8px 10px;width:100%;background:#f4f4f4;font:inherit;outline:none}
@media(min-width:1024px){
  .bv .layer{position:absolute;inset:0;padding:0}
  .bv .ab{position:absolute;left:var(--x);top:var(--y);width:var(--w,auto);margin:0!important}
  .bv .ab.c{text-align:center}
  .bv .row,.bv .card{display:contents}
  .bv .btn{border:0;padding:0;margin:0;background:transparent}
  .bv .fi{border:0;padding:0;background:transparent;height:var(--h)}
  .bv .mob{display:none!important}
  .bv .nwd{white-space:nowrap}
}
@media(max-width:1023px){.bv .dsk{display:none!important}.bv .ab.c{text-align:left}}
`;
const pos = (x, y, w, h) => ({ "--x": u(x), "--y": u(y), ...(w ? { "--w": u(w) } : {}), ...(h ? { "--h": u(h) } : {}) });
function Sec({ id, img, alt, children }) {
  return <section id={id} className="sec"><img src={A(img)} alt={alt} className="block w-full" /><div className="layer">{children}</div></section>;
}
const T = ({ x, y, w, s, min = 12, wt = 400, c, center, lh = 1.35, nw, up, ls, fig, as: Tag = "p", children }) => (
  <Tag className={`ab ${center ? "c" : ""} ${nw ? "nwd" : ""} ${up ? "uppercase" : ""}`} style={{ ...pos(x, y, w), fontSize: fs(s, min), fontWeight: wt, color: c, lineHeight: lh, letterSpacing: ls, fontFamily: fig ? "Figtree,sans-serif" : undefined }}>{children}</Tag>
);
const NAV = [["Skincare", 399], ["Haircare", 513], ["Bodycare", 625], ["Brands", 746], ["New In", 846], ["Offers", 946]];
const TEE = ["Cotton T Shirt", "Basic Heavy Weight T-shirt"];
const JEANS = ["Cotton jeans", "Soft Wash Straight Fit Jeans"];

function Product({ x, y, px, plus, item, onAdd }) {
  return (
    <div className="card">
      <div className="row">
        <T x={x} y={y} s={17} min={11} c="#777" nw>{item[0]}</T>
        {plus && <T x={plus} y={y + 2} s={15} min={10} c="#777" nw>+5</T>}
      </div>
      <T x={x} y={y + 24} s={20} min={14} wt={500} nw>{item[1]}</T>
      <div className="row">
        <T x={px} y={y + 21} s={23} min={15} wt={500} nw>$ 199</T>
        <button onClick={onAdd} className="btn mob text-sm">Add to bag</button>
      </div>
    </div>
  );
}

export default function BritishVanity() {
  const [menu, setMenu] = useState(false);
  const [bag, setBag] = useState(0);
  const [q, setQ] = useState("");
  const [dept, setDept] = useState("Women");
  const add = () => setBag((b) => b + 1);
  return (
    <div className="bv" id="top">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <div className="mob sticky top-0 z-40 flex items-center justify-between bg-white px-5 py-3" style={{ borderBottom: "1px solid #eee" }}>
        <a href="#top" className="tracking-widest" style={{ fontFamily: "Georgia,serif" }}>THE BRITISH VANITY</a>
        <div className="flex items-center gap-3 text-sm">
          <span>Bag ({bag})</span>
          <button onClick={() => setMenu(!menu)} className="bg-black px-3 py-1.5 text-white">{menu ? "Close" : "Menu"}</button>
        </div>
        {menu && <nav className="absolute left-4 right-4 top-full mt-2 grid gap-3 bg-white p-5 shadow-lg">{NAV.map(([l]) => <a key={l} href="#week" onClick={() => setMenu(false)}>{l}</a>)}<a href="#footer">Sign In</a></nav>}
      </div>

      <Sec id="hero" img="s-hero.jpg" alt="The British Vanity — model in a grey shirt dress with skincare, boots, handbag and heels">
        <div className="dsk">
          <button onClick={() => setDept(dept === "Women" ? "Men" : "Women")} className="ab nwd" style={{ ...pos(441, 41, 53), fontSize: fs(15, 10), textAlign: "center" }}>{dept}</button>
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search" aria-label="Search" className="ab fi" style={{ ...pos(574, 36, 520, 28), fontSize: fs(15, 10) }} />
          <a href="#footer" className="ab nwd" style={{ ...pos(1538, 36), fontSize: fs(21, 11), fontWeight: 500, fontFamily: "Figtree,sans-serif" }}>Sign In</a>
          <a href="#footer" className="ab nwd" style={{ ...pos(1699, 36), fontSize: fs(21, 11), fontWeight: 500, color: "#fff", fontFamily: "Figtree,sans-serif" }}>Register</a>
          <span className="ab" style={{ ...pos(1428, 22), minWidth: 14, height: u(20), fontSize: fs(12, 8), background: "#111", color: "#fff", borderRadius: 99, padding: "0 5px", display: bag ? "block" : "none" }}>{bag}</span>
          {NAV.map(([l, x]) => <a key={l} href="#week" className="ab nwd" style={{ ...pos(x, 107), fontSize: fs(18, 10), color: "#111" }}>{l}</a>)}
        </div>
        <h1 className="sr-only">The British Vanity</h1>
        <T x={100} y={471} w={541} s={20} min={15} c="#333" fig lh={1.45}>Discover refined fashion and premium lifestyle collections crafted with timeless elegance, modern sophistication, and exceptional quality for customers who appreciate luxury in every detail.</T>
        <a href="#collection" className="ab nwd btn" style={{ ...pos(130, 630), fontSize: fs(18, 13) }}>Shop Now</a>
        <div className="card">
          <T x={1652} y={682} s={18} min={13} wt={500} nw>500+ Happy Customers</T>
          <T x={1494} y={740} w={376} s={18} min={13} c="#333" fig>Lorem Ipsum is simply dummy text of the printing and typesetting industry</T>
        </div>
      </Sec>

      <Sec id="brands" img="s-brands.jpg" alt="Our brands — Lancôme, Vichy, L'Oréal, Thayers and more; shop clothing, bags and skin care">
        <div className="mt-2 flex flex-wrap gap-2 lg:block">
          {[["Clothing", 293], ["Bags", 900], ["Skin Care", 1507]].map(([l, x]) => (
            <a key={l} href="#week" aria-label={`Shop ${l}`} className="ab nwd btn c uppercase" style={{ ...pos(x, 825, 120), fontSize: fs(19, 12), color: "#262626", letterSpacing: "0.04em" }}><span className="mob">{l} — </span>Shop Now</a>))}
        </div>
      </Sec>

      <Sec id="collection" img="s-coll.jpg" alt="New collection — black double-breasted blazer and white jeans">
        <T x={100} y={239} w={140} s={24} min={15} ls="0.08em" lh={1.05}>Summer 2026</T>
        <a href="#week" className="ab nwd btn" style={{ ...pos(141, 623), fontSize: fs(24, 14) }}>Go To Shop</a>
        <Product x={846} y={647} px={1317} item={TEE} onAdd={add} />
        <Product x={1441} y={647} px={1912} plus={1584} item={JEANS} onAdd={add} />
        <div className="dsk">
          {[[1085, 576], [1678, 576]].map(([x, y], i) => <button key={i} onClick={add} aria-label="Add to bag" className="ab" style={{ ...pos(x, y), width: u(52), height: u(52) }} />)}
        </div>
      </Sec>

      <Sec id="week" img="s-week.jpg" alt="New this week — amethyst ring, striped cardigan and cable knit">
        {[[100, 571, 0, TEE], [693, 1165, 837, JEANS], [1287, 1758, 1438, TEE]].map(([x, px, plus, item], i) => (
          <Product key={i} x={x} y={728} px={px} plus={plus || undefined} item={item} onAdd={add} />))}
        <div className="dsk">
          {[339, 932, 1525].map((x) => <button key={x} onClick={add} aria-label="Add to bag" className="ab" style={{ ...pos(x, 660), width: u(52), height: u(52) }} />)}
        </div>
      </Sec>

      <Sec id="approach" img="s-appr.jpg" alt="Our approach to fashion design — four looks">
        <T x={446} y={196} w={1028} s={24} min={14} center ls="0.08em" lh={1.25}>at elegant vogue , we blend creativity with craftsmanship to create fashion that transcends trends and stands the test of time each design is meticulously crafted, ensuring the highest quality exquisite finish</T>
      </Sec>

      <Sec id="footer" img="s-foot.jpg" alt="The British Vanity">
        <T x={251} y={194} s={15} min={11} wt={500} up ls="0.04em" c="#777">Quick Links</T>
        {NAV.map(([l], i) => <a key={l} href="#week" className="ab nwd uppercase" style={{ ...pos(251, 263 + i * 28), fontSize: fs(18, 12), fontWeight: 500, color: "#555" }}>{l}</a>)}
        <T x={788} y={562} s={15} min={11} wt={500} c="#888" nw>© 2026 the british vanity — all copyright reserved</T>
        <a href="#top" className="ab nwd" style={{ ...pos(1793, 562), fontSize: fs(15, 11), fontWeight: 500, color: "#888" }}>privacy</a>
        {bag > 0 && <p className="ab nwd" style={{ ...pos(1550, 263), fontSize: fs(18, 13), fontWeight: 500 }}>Bag: {bag} item{bag > 1 ? "s" : ""}</p>}
      </Sec>
    </div>
  );
}
