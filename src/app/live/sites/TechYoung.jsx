"use client";
import { useState } from "react";
import "@fontsource/roboto-mono/400.css";
import "@fontsource/roboto-mono/500.css";

// Coded from "TECH YOUNG HOME" in the Figma file. The display headings (Violet Sans), framed boxes,
// grid lines, photos, logos, FAQ rows and the footer emblem are the design captured with its live text
// hidden; navigation, mono copy, service rows, project cards, process steps, articles, team, social
// links, newsletter and footer are live code.
const A = (f) => `/live/tech-young/${f}`;
const u = (n) => `calc(${n} * var(--u))`;
const fs = (n, min) => `max(${min}px, calc(${n} * var(--u)))`;
const G = "#00b550";
const MUTE = "#524e65";
const CSS = `
.ty{--u:calc(min(100vw,1920px)/1920);font-family:'Roboto Mono',monospace;color:#fff;background:#0a0a10;overflow-x:hidden}
.ty .sec{position:relative}
.ty .layer{padding:22px 20px 34px}
.ty .ab{display:block}.ty .ab+.ab{margin-top:10px}
.ty .grp>.ab+.ab{margin-top:6px}
.ty .rowp{display:flex;justify-content:space-between;border-bottom:1px solid #26252f;padding:8px 0}
.ty .rowp>.ab+.ab{margin-top:0}
.ty .card{border:1px solid #26252f;padding:14px}
.ty .pill{display:inline-block;border:1px solid ${G};padding:10px 18px;margin-top:12px}
@media(min-width:1024px){
  .ty .layer{position:absolute;inset:0;padding:0}
  .ty .ab{position:absolute;left:var(--x);top:var(--y);width:var(--w,auto);margin:0!important}
  .ty .ab.c{text-align:center}.ty .ab.r{text-align:right}
  .ty .rowp,.ty .card{display:block;border:0;padding:0}
  .ty .pill{border:0;padding:0;margin:0}
  .ty .mob{display:none!important}
  .ty .nwd{white-space:nowrap}
}
@media(max-width:1023px){.ty .dsk{display:none!important}.ty .ab.r{text-align:left}}
`;
const pos = (x, y, w) => ({ "--x": u(x), "--y": u(y), ...(w ? { "--w": u(w) } : {}) });
function Sec({ id, img, alt, children }) {
  return <section id={id} className="sec"><img src={A(img)} alt={alt} className="block w-full" /><div className="layer">{children}</div></section>;
}
const T = ({ x, y, w, s, min = 12, wt = 500, c, right, up, lh = 1.3, nw, as: Tag = "p", children }) => (
  <Tag className={`ab ${right ? "r" : ""} ${nw ? "nwd" : ""} ${up ? "uppercase" : ""}`} style={{ ...pos(x, y, w), fontSize: fs(s, min), fontWeight: wt, color: c, lineHeight: lh }}>{children}</Tag>
);
const NAV = [["Home", "#top", 623], ["Services", "#services", 809], ["Swap", "#work", 1053], ["Blog", "#articles", 1239]];
const DESC = "Reliable & Fast Source of Information. Ask ChainGPT Al any question related to Blockchain and Crypto.";
const SERVICES = [
  ["01.", 2335, 2496, [["Crypto App", 2362], ["Exchange App", 2429], ["Crypto Wallet App", 2495]]],
  ["02.", 2758, 2919, [["Crypto App", 2819], ["Crypto Wallet App", 2885]]],
  ["03.", 3182, 3343, [["Crypto App", 3176], ["Crypto App", 3242], ["Exchange App", 3309], ["Crypto Wallet App", 3376]]]];
const LIST = [["Development", 838], ["Branding", 906], ["NFT", 974], ["Blockchain", 1041]];
const COLS = [0, 620, 1240];
const SOCIAL = [["Follow Our", "Linkedin", 427, 9209, "https://www.linkedin.com"], ["Hop Into", "Twitter", 1314, 9209, "https://twitter.com"], ["Join Our", "Telegram", 427, 9445, "https://telegram.org"], ["Follow Us On", "Instagram", 1276, 9445, "https://www.instagram.com"]];

export default function TechYoung() {
  const [menu, setMenu] = useState(false);
  const [mail, setMail] = useState("");
  const [sent, setSent] = useState(false);
  return (
    <div className="ty" id="top">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <div className="mob sticky top-0 z-40 flex items-center justify-between px-5 py-3" style={{ background: "#0a0a10", borderBottom: "1px solid #26252f" }}>
        <a href="#top" className="font-bold tracking-wide">TECH<span style={{ fontWeight: 400 }}>YOUNG</span></a>
        <button onClick={() => setMenu(!menu)} className="px-4 py-1.5 text-sm" style={{ border: `1px solid ${G}` }}>{menu ? "Close" : "Menu"}</button>
        {menu && <nav className="absolute left-4 right-4 top-full mt-2 grid gap-3 p-5" style={{ background: "#121219", border: "1px solid #26252f" }}>{[...NAV, ["Get Started", "#newsletter"]].map(([l, h]) => <a key={l} href={h} onClick={() => setMenu(false)}>{l}</a>)}</nav>}
      </div>

      <Sec id="hero" img="s-hero.jpg" alt="Unlock the power of technology from traditional to Web3 — team celebrating">
        <div className="dsk">
          {NAV.map(([l, h, x]) => <a key={l} href={h} className="ab nwd" style={{ ...pos(x, 53), fontSize: fs(24, 11), fontWeight: 500 }}>{l}</a>)}
          <a href="#newsletter" className="ab nwd" style={{ ...pos(1654, 53), fontSize: fs(24, 11), fontWeight: 400 }}>Get Started</a>
          <a href="#top" className="ab nwd" style={{ ...pos(1811, 595), fontSize: fs(19, 10) }}>Home</a>
        </div>
        <h1 className="sr-only">Unlock the power of technology — from traditional to Web3</h1>
        <div className="grid gap-1 lg:block">
          {LIST.map(([l, y]) => <T key={l} x={1269} y={y} w={300} s={19} min={13} right nw>{l}</T>)}
          <T x={1269} y={1109} w={300} s={19} min={13} c={G} right nw>And Much More...</T>
        </div>
        <T x={367} y={1080} w={567} s={19} min={12} up lh={1.6}>We build world class solutions &amp; products. Helping startups grow digitally</T>
      </Sec>

      <Sec id="solutions" img="s-sol.jpg" alt="Trusted by Coinbase, Monday.com, Squarespace and more — Our solutions">
        <a href="#services" className="ab dsk nwd" style={{ ...pos(1688, 1313 - 1180), fontSize: fs(19, 11), fontWeight: 500 }}>Scroll</a>
        <T x={600} y={1790 - 1180} w={720} s={19} min={12} up nw>We’re trusted by 106+ brands &amp; startups</T>
      </Sec>

      <Sec id="services" img="s-svc.jpg" alt="App, web and blockchain development services">
        {SERVICES.map(([n, ny, dy, rows]) => (
          <div key={n} className="grp" style={{ marginTop: 18 }}>
            <T x={86} y={ny - 2330} s={19} min={13} nw>{n}</T>
            <T x={64} y={dy - 2330} w={532} s={19} min={13} wt={400}>{DESC}</T>
            {rows.map(([r, y], i) => (
              <div key={i} className="rowp">
                <T x={971} y={y - 2330} s={19} min={13} nw>{r}</T>
                <a href="#work" className="ab nwd uppercase" style={{ ...pos(1345, y - 2330), fontSize: fs(19, 12), fontWeight: 500 }}>View Live Project</a>
              </div>
            ))}
          </div>
        ))}
      </Sec>

      <Sec id="work" img="s-work.jpg" alt="Recent work: Young crypto app case studies">
        <T x={1048} y={3734 - 3500} w={532} s={19} min={13} wt={400}>{DESC}</T>
        <div className="grid gap-3 lg:block" style={{ marginTop: 14 }}>
          {COLS.map((o, i) => (
            <div key={i} className="card grp">
              <p className="ab nwd" style={{ ...pos(416 + o, 4010 - 3500), fontSize: fs(19, 11), fontWeight: 500 }}><span>$YOUNG</span></p>
              <T x={516 + o} y={4009 - 3500} s={21} min={13} nw>Young Tech</T>
              <T x={405 + o} y={4479 - 3500} w={492} s={19} min={13} wt={400}>{DESC}</T>
              <a href="#work" className="ab nwd uppercase" style={{ ...pos(539 + o, 4641 - 3500), fontSize: fs(19, 12), fontWeight: 500 }}>View Live Project</a>
            </div>
          ))}
        </div>
      </Sec>

      <Sec id="process" img="s-proc.jpg" alt="Seamless process: research, ideate, prototype, test">
        <T x={1048} y={4924 - 4800} w={532} s={19} min={13} wt={400}>{DESC}</T>
        <div className="grid grid-cols-2 gap-2 lg:block" style={{ marginTop: 12 }}>
          {[["STEP 1", 405, 5146], ["STEP 2", 1024, 5146], ["STEP 3", 405, 5319], ["STEP 4", 1024, 5319]].map(([s, x, y]) => <T key={s} x={x} y={y - 4800} s={19} min={12} nw>{s}</T>)}
        </div>
      </Sec>

      <Sec id="articles" img="s-art.jpg" alt="Latest articles">
        <a href="#articles" className="ab nwd" style={{ ...pos(1330, 5706 - 5700), fontSize: fs(24, 13), fontWeight: 400 }}>Visit Blog Page</a>
        <div className="grid gap-3 lg:block" style={{ marginTop: 12 }}>
          {COLS.map((o, i) => (
            <article key={i} className="card grp">
              <T x={405 + o} y={5943 - 5700} s={21} min={12} nw>August 22, 2023</T>
              <T as="h3" x={405 + o} y={6342 - 5700} w={560} s={19} min={13} nw>Best tech stack for Web 3.0 development!</T>
            </article>
          ))}
        </div>
      </Sec>

      <Sec id="team" img="s-team.jpg" alt="Faces behind TechYoung — team portraits">
        <div className="grid gap-3 lg:block">
          {[0, 621, 1243].map((o, i) => (
            <div key={i} className="card grp">
              <T x={574 + o} y={6989 - 6600} s={21} min={13} up nw>Ilan Rakhmanov</T>
              <T x={383 + o} y={7570 - 6600} s={21} min={12} up nw>Founder &amp; CEO</T>
              <T x={877 + o} y={7517 - 6600} s={21} min={12} up nw>Bio</T>
            </div>
          ))}
        </div>
      </Sec>

      <Sec id="faq" img="s-faq.jpg" alt="Frequently asked questions" />

      <Sec id="newsletter" img="s-foot.jpg" alt="TechYoung footer">
        <div className="grid grid-cols-2 gap-4 lg:block">
          {SOCIAL.map(([k, l, x, y, h]) => (
            <a key={l} href={h} target="_blank" rel="noreferrer" className="grp block">
              <T x={x} y={y - 8800} s={21} min={12} wt={400} c={MUTE} nw>{k}</T>
              <T x={x} y={y + 36 - 8800} s={32} min={16} wt={400} nw>{l}</T>
            </a>
          ))}
        </div>
        <T x={341} y={9752 - 8800} w={700} s={32} min={16} wt={400} up nw>Subscribe To Our Newsletter</T>
        <form onSubmit={(e) => { e.preventDefault(); if (mail) setSent(true); }} className="mt-3 lg:mt-0">
          <input value={mail} onChange={(e) => setMail(e.target.value)} type="email" required placeholder={sent ? "Thanks — you're subscribed" : "Enter Your Email Address"} aria-label="Email address" className="ab w-full border-b border-white/70 bg-transparent py-2 text-white placeholder-white outline-none lg:border-0" style={{ ...pos(360, 9836 - 8800, 680), fontSize: fs(24, 14), fontFamily: "inherit" }} />
          <button type="submit" className="ab pill nwd" style={{ ...pos(1359, 9850 - 8800), fontSize: fs(24, 14), color: "#fff", background: "none", fontFamily: "inherit", cursor: "pointer" }}>Get Started</button>
        </form>
        <T x={477} y={10055 - 8800} w={964} s={24} min={12} wt={400} nw>Copyright © 2023 Techyoung.Com | All Rights Reserved.</T>
      </Sec>
    </div>
  );
}
