"use client";
import { useState } from "react";
import "@fontsource/montserrat/400.css";
import "@fontsource/montserrat/500.css";
import "@fontsource/montserrat/600.css";
import "@fontsource/montserrat/700.css";
import "@fontsource/catamaran/400.css";
import "@fontsource/catamaran/500.css";

// Coded from "Karen Lewin - New Layout" in the Figma file (Profitable Fundraising Ideas). The cookie
// scenes, chunky lettered headings, group cards, product tiles, pies, icons, drips, pills and logo are the
// design itself captured with text hidden; nav, group lists, catalog filters, product names, benefits,
// reasons and the footer are live code.
const A = (f) => `/live/profitable-fundraising/${f}`;
const RED = "#e00808";
const u = (n) => `calc(${n} * var(--u))`;
const fs = (n, min) => `max(${min}px, calc(${n} * var(--u)))`;
const MO = { fontFamily: "Montserrat, sans-serif" };
const CA = { fontFamily: "Catamaran, sans-serif" };
const CSS = `
.pfi{--u:calc(min(100vw,1920px)/1920);font-family:Montserrat,sans-serif;color:#141414;background:#fff;overflow-x:hidden}
.pfi .sec{position:relative}
.pfi .layer{padding:24px 20px 36px}
.pfi .ab{display:block}.pfi .ab+.ab{margin-top:12px}
.pfi .pill{display:inline-flex;align-items:center;justify-content:center;white-space:nowrap;border-radius:999px;padding:10px 24px;background:${RED};color:#fff;font-weight:600;text-transform:capitalize}
@media(min-width:1024px){
  .pfi .layer{position:absolute;inset:0;padding:0}
  .pfi .ab{position:absolute;left:var(--x);top:var(--y);width:var(--w,auto);margin:0!important}
  .pfi .ab.c{left:0;right:0;text-align:center}
  .pfi .pill{position:absolute;left:var(--x);top:var(--y);width:var(--w);height:var(--h);padding:0;background:transparent!important}
  .pfi .mob{display:none!important}
}
@media(max-width:1023px){
  .pfi .dsk{display:none!important}
  .pfi .ab.c{text-align:center}
  .pfi .grp{margin-top:16px}
  .pfi .grid4{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:14px}.pfi .grid4 .ab{margin:0!important}
  .pfi .gcard{border-radius:12px;padding:14px;color:#fff}
  .pfi .chips{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin-top:12px}.pfi .chips .ab{margin:0!important;background:#ffd6d9;border-radius:999px;padding:6px 12px}
  .pfi .red{background:${RED};color:#fff}
}
`;
const pos = (x, y, w, h) => ({ "--x": u(x), "--y": u(y), ...(w ? { "--w": u(w) } : {}), ...(h ? { "--h": u(h) } : {}) });
function Sec({ id, img, alt, children, cls = "" }) {
  return <section id={id} className={`sec ${cls}`}><img src={A(img)} alt={alt} className="block w-full" /><div className="layer">{children}</div></section>;
}
const NAV = [["Home", "#top", 295, 57], ["All Fundraisers", "#groups", 452, 135], ["Brouchers", "#catalog", 687, 95]];
const GROUPS = [
  ["School Group", 268, 170, 199, "Elementary School|Middle School|High School|PreSchool|Daycare", 314, "#73c9bd"],
  ["Sport Groups", 674, 166, 603, "Baseball|Basketball|Cheerleading|Football|Softball", 718, "#fb86b1"],
  ["Church Groups", 1067, 189, 1007, "Mission Group|Choir|Youth Group", 1122, "#a7a3d8"],
  ["other Group", 1486, 158, 1411, "Boy Scouts|Relay for Life", 1526, "#e8c56a"],
];
const CHIPS = [["Order Trackers", 350, 2172], ["Cookie Dough", 589, 2172], ["Nuts & Snacks", 820, 2172], ["Candles", 1049, 2172], ["Online Fundraiser", 1217, 2172], ["Popcorn", 1483, 2172], ["Holiday Shoppers", 453, 2247], ["Cinnamon Rolls & Pretzels", 717, 2247], ["Pizza", 1066, 2247], ["Cheescake", 1205, 2247], ["Coffee", 1401, 2247]];
const PRODUCTS = [
  [2716, [["50% Profit or More Fundraisers", 211], ["Candy Bars", 704], ["Candy Fundraisers", 1075], ["Chocolate Covered Pretzels", 1438]]],
  [3185, [["Fruit Snacks", 296], ["Gourmet Lollipops", 671], ["In School Fundraisers", 1062], ["Scented Products", 1483]]],
  [3654, [["Spirit Sleeves", 291], ["Two Year Planners", 672], ["Cookie Dough Fundraising", 1037], ["Nuts & Snacks Fundraiser", 1447]]],
  [4123, [["Candle Fundraisers", 264], ["Scratch Card Fundraising", 640], ["Candy Bar Fundraisers", 1056], ["Discount Cards", 1494]]],
];
const PIES = [["Lemon Meringue", 273, 5895], ["Pecan Pie", 711, 5895], ["Apple Caramel", 1093, 5895], ["Classic Apple Pie", 1486, 5895], ["Chocolate Cream", 476, 6364], ["French Silk Pie", 890, 6364], ["Pumpkin Pie", 1303, 6364]];
const BENEFITS = [["Free Start-up Materials:", "Beautiful, full-color brochures with tempting photos", 405, 7011, 302], ["No Setup or Delivery Costs:", "Plus, enjoy free delivery on large orders!", 808, 6939, 305], ["Exceptional Customer Service:", "Our team is dedicated to helping you maximize profits.", 1220, 7011, 289]];
const REASONS = [
  ["Quality Fundraising Products", "Not only do quality fundraisers sell more easily, but they also create happy supporters and build the best reputation for your organization.", 725, 8232, 470],
  ["The Right Fundraisers", "Every group and cause is different so our huge selection of ideas ensures we have the perfect fundraiser to meet your fundraising needs.", 210, 8535, 470],
  ["Highest Profit Guaranteed", "If you find a competitor that has a better price, we’ll match it and send you an extra $500 worth of fundraising products!", 1268, 8535, 459],
  ["Superior Support", "We care about fundraising just as much as you do! Call or email us and we will happily guide and support you throughout your fundraiser!", 309, 8962, 452],
  ["Our Boys Raised An Easy $2,330!", "Melanie, Simi Tribe Baseball, CA", 1203, 9083, 384],
];
const Label = ({ t, x, y, base, w }) => <p className="ab" style={{ ...pos(x, y - base, w), ...MO, fontWeight: 600, fontSize: fs(18, 13), color: "#141414", whiteSpace: "nowrap" }}>{t}</p>;

export default function ProfitableFundraising() {
  const [menu, setMenu] = useState(false);
  const [chip, setChip] = useState("Order Trackers");
  return (
    <div className="pfi" id="top">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <div className="mob sticky top-0 z-40 flex items-center justify-between px-5 py-3" style={{ background: "#fff", borderBottom: `3px solid ${RED}` }}>
        <a href="#top" style={{ ...MO, fontWeight: 700, fontSize: 15, lineHeight: 1.1 }}>Profitable<br /><span style={{ color: RED }}>Fundraising</span> Ideas</a>
        <button onClick={() => setMenu(!menu)} className="rounded-full px-4 py-1.5 text-sm text-white" style={{ background: RED }}>{menu ? "Close" : "Menu"}</button>
        {menu && <nav className="absolute left-4 right-4 top-full mt-2 grid gap-3 rounded-xl p-5 text-white" style={{ background: RED }}>{[...NAV, ["Contact Us", "#contact"]].map(([l, h]) => <a key={l} href={h} onClick={() => setMenu(false)}>{l}</a>)}</nav>}
      </div>

      <Sec id="hero" img="s-hero.jpg" alt="Together We Can Make A Different, Together We Rise — cookies and chocolates on a red set">
        {NAV.map(([l, h, x, w]) => <a key={l} href={h} className="ab dsk text-center hover:underline" style={{ ...pos(x, 81, w), ...MO, fontWeight: 500, fontSize: fs(18, 12), color: "#0c0c0c" }}>{l}</a>)}
        <a href="#contact" className="ab dsk text-white" style={{ ...pos(1620, 59, 140), height: u(57), lineHeight: u(57), textAlign: "center", ...MO, fontWeight: 600, fontSize: fs(15, 11) }}>Contact Us</a>
        <div className="grp text-center"><a href="#catalog" className="pill" style={{ ...pos(860, 445, 200, 64), fontSize: fs(15, 13) }}>Submit</a></div>
      </Sec>

      <Sec id="groups" img="s-groups.jpg" alt="Fundraisers for school, sport, church and other groups">
        <div className="grid4">
          {GROUPS.map(([t, tx, tw, lx, items, vx, bg]) => (
            <div key={t} className="gcard" style={{ background: bg }}>
              <h3 className="ab capitalize text-white lg:text-center" style={{ ...pos(tx, 1491 - 1255, tw), ...MO, fontWeight: 700, fontSize: fs(24, 16) }}>{t}</h3>
              <ul className="ab text-white" style={{ ...pos(lx, 1546 - 1255, 244), ...MO, fontWeight: 500, fontSize: fs(20, 13), lineHeight: 2 }}>
                {items.split("|").map((i) => <li key={i}>• {i}</li>)}
              </ul>
              <a href="#catalog" className="ab underline" style={{ ...pos(vx, 1772 - 1255), ...MO, fontWeight: 600, fontSize: fs(19, 13), color: "#e42125" }}>View All</a>
            </div>
          ))}
        </div>
      </Sec>

      <Sec id="catalog" img="s-catalog.jpg" alt="Get Your Free Catalog — fundraising product tiles">
        <p className="ab c" style={{ ...pos(0, 2091 - 1900), ...MO, fontWeight: 500, fontSize: fs(18, 13), color: "#1a1a1a" }}>Include Sample Brouchers &amp; Info</p>
        <div className="chips">
          {CHIPS.map(([t, x, y]) => <button key={t} onClick={() => setChip(t)} className="ab" style={{ ...pos(x, y - 1900), ...MO, fontWeight: chip === t ? 600 : 400, fontSize: fs(20, 13), color: chip === t ? "#df0408" : "#1a1a1a" }}>{t}</button>)}
        </div>
        <div className="grid4">
          {PRODUCTS.flatMap(([y, row]) => row.map(([t, x]) => <Label key={t} t={t} x={x} y={y} base={1900} />))}
        </div>
      </Sec>

      <Sec id="pies" img="s-pie.jpg" alt="Finally A Pie Fundraiser Just Like Grandma Used To Make — dessert platters" cls="red">
        <p className="mob" style={{ fontSize: 14, lineHeight: 1.6 }}>Welcome to Homemade Goodness that Supports Your Heartfelt Cause! Introducing the <b>Chef Pierre Pie Fundraiser</b>—where every slice tastes mouthwateringly delicious!</p>
        <h3 className="ab text-white" style={{ ...pos(159, 4917 - 4320), ...MO, fontWeight: 700, fontSize: fs(32, 20) }}>Why Choose Our Pies?</h3>
      </Sec>

      <Sec id="flavours" img="s-flavours.jpg" alt="Featured flavours: lemon meringue, pecan, apple caramel, apple, chocolate cream, French silk and pumpkin pies">
        <div className="grid4">{PIES.map(([t, x, y]) => <p key={t} className="ab" style={{ ...pos(x, y - 5251), ...MO, fontWeight: 600, fontSize: fs(18, 13), color: "#111" }}>{t}</p>)}</div>
      </Sec>

      <Sec id="benefits" img="s-benefits.jpg" alt="Amazing benefits">
        <div className="grid gap-3 lg:block">
          {BENEFITS.map(([t, d, x, y, w]) => (
            <div key={t} className="red rounded-lg p-4 lg:rounded-none lg:p-0 lg:bg-transparent">
              <p className="ab text-white" style={{ ...pos(x, y - 6557, w), ...MO, fontWeight: 600, fontSize: fs(18, 14) }}>{t}</p>
              <p className="ab text-white" style={{ ...pos(x, y + 55 - 6557, w), ...MO, fontWeight: 500, fontSize: fs(16, 13), lineHeight: 1.55 }}>{d}</p>
            </div>
          ))}
        </div>
      </Sec>

      <Sec id="contact" img="s-ready.jpg" alt="Ready To Get Started" cls="red">
        <p className="mob" style={{ fontSize: 14 }}>Call us today at <b><a href="tel:8447247338">844-724-7338</a></b> to learn how your school or organization can begin fundraising with our irresistible pies.</p>
        <p className="ab text-white" style={{ ...pos(160, 7575 - 7253, 787), ...MO, fontWeight: 500, fontSize: fs(18, 14), lineHeight: 1.75 }}>Chef Pierre Pie Fundraiser — Gourmet Americana at Its Best, Delivered Fresh to Your Organization with Guaranteed Quality.</p>
        <a href="tel:8447247338" className="ab capitalize text-white" style={{ ...pos(210, 7670 - 7253, 163), height: u(58), lineHeight: u(58), textAlign: "center", ...MO, fontWeight: 600, fontSize: fs(15, 13), border: "0" }}>contact us</a>
        <p className="ab capitalize text-white" style={{ ...pos(1235, 7431 - 7253, 531), ...MO, fontWeight: 700, fontSize: fs(24, 18) }}>Download our brochure here!</p>
        <p className="ab text-white" style={{ ...pos(1235, 7462 - 7253, 531), ...MO, fontWeight: 500, fontSize: fs(18, 14), lineHeight: 1.75 }}>Feel free to contact us about this delicious fundraising opportunity today by completing the contact form below. Please click below to get started!</p>
        <a href="#catalog" className="ab capitalize text-white" style={{ ...pos(1285, 7601 - 7253, 156), height: u(49), lineHeight: u(49), textAlign: "center", ...MO, fontWeight: 600, fontSize: fs(15, 13) }}>download</a>
      </Sec>

      <Sec id="reasons" img="s-reasons.jpg" alt="Reasons our fundraisers raise more, with a frosted cupcake and a thank-you photo">
        <div className="grid gap-5 lg:block">
          {REASONS.map(([t, d, x, y, w]) => (
            <div key={t} className="text-center">
              <h3 className="ab text-center" style={{ ...pos(x, y - 7833, w), ...MO, fontWeight: 600, fontSize: fs(23, 16) }}>{t}</h3>
              <p className="ab text-center capitalize" style={{ ...pos(x, y + 36 - 7833, w), ...MO, fontWeight: 500, fontSize: fs(21, 14), lineHeight: 1.95, color: "#1a1a1a" }}>{d}</p>
            </div>
          ))}
        </div>
      </Sec>

      <Sec id="footer" img="s-foot.jpg" alt="Profitable Fundraising Ideas footer" cls="red">
        <p className="ab c lg:px-[calc(519*var(--u))]" style={{ ...pos(0, 9629 - 9200), ...CA, fontSize: fs(18, 14), color: "#fff", lineHeight: 1.6 }}>It nesciunt. Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet, consectetur, adipisci velit, sed quia non numquam eius modi tempora incidunt ut labore et dolore magnam aliquam quaerat voluptatem.</p>
        <nav className="flex flex-wrap justify-center gap-4 lg:block">
          {[["Home", 561, 57], ["All Fundraisers", 764, 135], ["Brouchers", 1045, 95], ["Contact", 1286, 73]].map(([l, x, w]) => <a key={l} href="#top" className="ab text-center text-white hover:underline" style={{ ...pos(x, 9727 - 9200, w), ...MO, fontWeight: 500, fontSize: fs(18, 14), margin: 0 }}>{l}</a>)}
        </nav>
        <a href="tel:16608839100" className="ab text-white" style={{ ...pos(715, 9806 - 9200), ...CA, fontSize: fs(20, 14) }}>16608839100</a>
        <a href="mailto:hello@ProfitableFundraisingIdeas.net" className="ab text-white" style={{ ...pos(927, 9806 - 9200), ...CA, fontSize: fs(20, 14) }}>hello@ProfitableFundraisingIdeas.net</a>
        <p className="ab c uppercase" style={{ ...pos(0, 9957 - 9200), ...CA, fontWeight: 500, fontSize: fs(16, 11), color: "#111" }}>profitablefundraisingideas © Copyrights 2026 All Rights Reserved</p>
      </Sec>
    </div>
  );
}
