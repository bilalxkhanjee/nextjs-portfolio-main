"use client";
import { useState } from "react";
import "@fontsource/inter/400.css";
import "@fontsource/inter/600.css";
import "@fontsource/inter/700.css";
import "@fontsource/inter/800.css";

// Coded from "Landing Page" (Flux) in the Figma file. Dashboard mockups, transfer calculator, invoice cards,
// world map with country chips, review cards, partner logos and the two-colour headlines are the design
// captured with its live text hidden; navigation, copy, buttons, FAQ, CTA and footer are live code.
const A = (f) => `/live/flux/${f}`;
const u = (n) => `calc(${n} * var(--u))`;
const fs = (n, min) => `max(${min}px, calc(${n} * var(--u)))`;
const P = "#6b2cf5";
const INK = "#161616";
const TORTOR = "Tortor dictum hendrerit cras convallis nunc et malesuada bibendum. At etiam id adipiscing enim tristique quis.";
const CSS = `
.flx{--u:calc(min(100vw,1920px)/1920);font-family:Inter,sans-serif;color:${INK};background:#fff;overflow-x:hidden}
.flx .sec{position:relative}
.flx .layer{padding:22px 20px 34px}
.flx .ab{display:block}.flx .ab+.ab{margin-top:10px}
.flx .grp>.ab+.ab{margin-top:6px}
.flx .hd{font-weight:800;letter-spacing:-.03em}
.flx .pill{display:inline-block;padding:13px 26px;border-radius:999px;font-weight:700;margin:12px 8px 0 0;white-space:nowrap}
.flx .pill.g{background:linear-gradient(90deg,#3a2df8,#9a2ff7);color:#fff}
.flx .pill.w{background:#fff;color:${P}}
.flx .pill.o{border:1.5px solid ${P};color:${P}}
.flx .faq{border:1px solid #e6e6e6;border-radius:14px;padding:16px 18px;background:#fff}
.flx .faq+.faq{margin-top:10px}
.flx .sub{background:linear-gradient(90deg,#3a2df8,#9a2ff7)}
@media(min-width:1024px){
  .flx .layer{position:absolute;inset:0;padding:0}
  .flx .ab{position:absolute;left:var(--x);top:var(--y);width:var(--w,auto);margin:0!important}
  .flx .ab.c{text-align:center}
  .flx .pill{background:transparent!important;border:0!important;padding:0;border-radius:0}
  .flx .faq{border:0;padding:0;background:transparent}
  .flx .sub{background:transparent}
  .flx .mob{display:none!important}
  .flx .nwd{white-space:nowrap}
}
@media(max-width:1023px){.flx .dsk{display:none!important}.flx .ab.c{text-align:center}}
`;
const pos = (x, y, w) => ({ "--x": u(x), "--y": u(y), ...(w ? { "--w": u(w) } : {}) });
function Sec({ id, img, alt, bg, children }) {
  return <section id={id} className="sec" style={{ background: bg }}><img src={A(img)} alt={alt} className="block w-full" /><div className="layer">{children}</div></section>;
}
const T = ({ x, y, w, s, min = 13, wt = 400, c, hd, center, lh = 1.5, nw, as: Tag = "p", children }) => (
  <Tag className={`ab ${hd ? "hd" : ""} ${center ? "c" : ""} ${nw ? "nwd" : ""}`} style={{ ...pos(x, y, w), fontSize: fs(s, min), fontWeight: hd ? 800 : wt, color: c, lineHeight: lh }}>{children}</Tag>
);
const Pill = ({ x, y, href, k = "g", children }) => (
  <a href={href} className={`ab pill ${k}`} style={{ ...pos(x, y), fontSize: fs(24, 15) }}>{children}</a>
);
const NAV = [["Features", "#convert", 1037], ["Pricing", "#invoices", 1190], ["Help", "#faq", 1305]];
const FAQS = [["How To Book Your Services?", 4766], ["What’s Your Payment Methods", 4972], ["What Are Your Services?", 5092], ["Do You Offer Membership?", 5212]];
const ANSWER = "Interdum est cursus pulvinar facilisis ac vel cursus. Aenean sagittis egestas lacus aliquam mauris nisi a enim hendrerit.";
const COLS = [["Policies", 703, ["Return Policy", "Privacy Policy", "Terms & Conditions"]], ["Reach Us", 1100, ["Contact", "Support Ticket", "Book Now"]]];

export default function Flux() {
  const [menu, setMenu] = useState(false);
  const [open, setOpen] = useState(0);
  const [mail, setMail] = useState("");
  const [sent, setSent] = useState(false);
  return (
    <div className="flx" id="top">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <div className="mob sticky top-0 z-40 flex items-center justify-between bg-white px-5 py-3 shadow-sm">
        <a href="#top" className="text-xl font-extrabold">Flux</a>
        <button onClick={() => setMenu(!menu)} className="rounded-full px-4 py-1.5 text-sm font-semibold text-white" style={{ background: P }}>{menu ? "Close" : "Menu"}</button>
        {menu && <nav className="absolute left-4 right-4 top-full mt-2 grid gap-3 rounded-xl bg-white p-5 shadow-lg">{[...NAV, ["Login", "#footer"], ["Register", "#cta"]].map(([l, h]) => <a key={l} href={h} onClick={() => setMenu(false)}>{l}</a>)}</nav>}
      </div>

      <Sec id="hero" img="s-hero.jpg" alt="Transfer money, anytime anywhere — Flux dashboard preview and partner logos">
        <div className="dsk">
          {NAV.map(([l, h, x]) => <a key={l} href={h} className="ab" style={{ ...pos(x, 36), fontSize: fs(24, 11), fontWeight: 700, color: "#fff" }}>{l}</a>)}
          <a href="#footer" className="ab c" style={{ ...pos(1410, 36, 149), fontSize: fs(24, 11), fontWeight: 700, color: "#fff" }}>Login</a>
          <a href="#cta" className="ab c" style={{ ...pos(1576, 36, 184), fontSize: fs(24, 11), fontWeight: 700, color: P }}>Register</a>
        </div>
        <T x={208} y={413} w={260} s={19} min={12} wt={600} c={P} nw>UK’s #1 Fintech Platform</T>
        <h1 className="sr-only">Transfer Money, Anytime Anywhere</h1>
        <div className="lg:contents">
          <Pill x={203} y={737} href="#convert">Send Money Now</Pill>
          <Pill x={508} y={737} href="#cta" k="o">Sign Up</Pill>
        </div>
        <T x={160} y={830} w={696} s={30} min={15} c={INK}>Get your money moving internationally. Save up to 5x when you send with Payzar.</T>
      </Sec>

      <Sec id="convert" img="s-convert.jpg" alt="Transfer calculator converting 1,000 GBP to PKR" bg="#5b2ff6">
        <T as="h2" x={1013} y={1548 - 1255} w={760} s={75} min={30} hd c="#fff" lh={1.1}>Make Your Money<br />Move, Fast</T>
        <T x={1013} y={1692 - 1255} w={747} s={32} min={15} c="#fff">{TORTOR}</T>
        <Pill x={1056} y={1884 - 1255} href="#cta" k="w">Register Today</Pill>
      </Sec>

      <Sec id="invoices" img="s-invoice.jpg" alt="Get automated invoices for all transactions">
        <T x={160} y={2735 - 2228} w={805} s={32} min={15}>{TORTOR}</T>
      </Sec>

      <Sec id="countries" img="s-map.jpg" alt="Available in 140+ countries world map" bg="#f8f8f8">
        <T x={520} y={3474 - 3240} w={880} s={32} min={15} center>Get your money moving internationally.</T>
      </Sec>

      <Sec id="faq" img="s-faq.jpg" alt="Frequently asked questions">
        <T x={159} y={4878 - 4556} w={805} s={32} min={15}>{TORTOR}</T>
        <div style={{ marginTop: 16 }}>
          {FAQS.map(([q, y], i) => (
            <div key={i} className="faq">
              <button onClick={() => setOpen(open === i ? -1 : i)} className="ab text-left" style={{ ...pos(1039, y - 4556, 640), fontSize: fs(32, 15), fontWeight: 600, background: "none", border: 0, color: INK, cursor: "pointer" }}>{q}</button>
              {(i === 0 || open === i) && <p className={`ab ${i === 0 ? "" : "lg:hidden"}`} style={{ ...pos(1039, 4812 - 4556, 691), fontSize: fs(24, 14), lineHeight: 1.5 }}>{ANSWER}</p>}
            </div>
          ))}
        </div>
      </Sec>

      <Sec id="reviews" img="s-reviews.jpg" alt="Client reviews with five-star Google ratings" bg="#f8f8f8">
        <T as="h2" x={159} y={5598 - 5438} w={760} s={75} min={30} hd c="#000" nw lh={1.2}>What Our Clients Say?</T>
        <a href="#reviews" className="ab pill g c" style={{ ...pos(1544, 5617 - 5438, 215), fontSize: fs(24, 14), color: "#fff" }}>All Reviews</a>
      </Sec>

      <Sec id="cta" img="s-cta.jpg" alt="Flux dashboard with balances, transfers and invoices" bg="#5b2ff6">
        <T as="h2" x={460} y={6777 - 6616} w={1000} s={96} min={34} hd c="#fff" center lh={1.05}>Start Sending<br />Payments Today!</T>
        <div className="text-center lg:text-left"><Pill x={872} y={6969 - 6616} href="#footer" k="w">Register Today</Pill></div>
      </Sec>

      <Sec id="footer" img="s-foot.jpg" alt="Flux footer" bg="#181818">
        <div style={{ color: "#fff" }}>
          <T x={160} y={8459 - 8315} w={604} s={29} min={17} wt={600} c="#fff" lh={1.4}>Subscribe To Our Newsletter For Latest News & Insights</T>
          <form onSubmit={(e) => { e.preventDefault(); if (mail) setSent(true); }} className="ab flex items-center gap-3" style={{ ...pos(1060, 8466 - 8315, 640) }}>
            <input value={mail} onChange={(e) => setMail(e.target.value)} type="email" required placeholder={sent ? "Thanks — you're subscribed" : "Enter Your Email"} className="min-w-0 flex-1 border-b border-white bg-transparent py-2 text-white placeholder-white/90 outline-none lg:border-0" style={{ fontSize: fs(24, 14) }} />
            <button type="submit" className="sub rounded-lg px-5 py-2 font-semibold text-white lg:p-0" style={{ fontSize: fs(24, 14) }}><span className="lg:inline-block" style={{ minWidth: u(160), textAlign: "center" }}>Subscribe</span></button>
          </form>
          <T x={160} y={8689 - 8315} w={373} s={21} min={13} c="#fff" lh={1.5}>Facilisi vitae nulla erat pretium molestie felis molestie in. Ac donec vulputate molestie</T>
          <div className="grid grid-cols-2 gap-4 lg:block" style={{ marginTop: 16 }}>
            {COLS.map(([h, x, ls]) => (
              <div key={h} className="grp">
                <T x={x} y={8644 - 8315} s={32} min={16} wt={700} c="#fff">{h}</T>
                {ls.map((l, j) => <a key={l} href="#top" className="ab" style={{ ...pos(x, 8707 + j * 53 - 8315), fontSize: fs(24, 13), fontWeight: 600, color: "#fff" }}>{l}</a>)}
              </div>
            ))}
          </div>
          <div className="grp" style={{ marginTop: 16 }}>
            <T x={1443} y={8644 - 8315} s={32} min={16} wt={700} c="#fff">Contact Details</T>
            <a href="mailto:help@name.com" className="ab" style={{ ...pos(1488, 8708 - 8315), fontSize: fs(24, 13), fontWeight: 600, color: "#fff" }}>help@name.com</a>
            <a href="tel:+13456789012" className="ab" style={{ ...pos(1488, 8764 - 8315), fontSize: fs(24, 13), fontWeight: 600, color: "#fff" }}>+1 345 678 9012</a>
            <T x={1488} y={8820 - 8315} s={24} min={13} wt={600} c="#fff" nw>St. 22, Lahore, Paksitan</T>
          </div>
          <T x={838} y={8936 - 8315} w={245} s={21} min={12} c="#fff" center nw>Copyright ©2023 Name</T>
        </div>
      </Sec>
    </div>
  );
}
