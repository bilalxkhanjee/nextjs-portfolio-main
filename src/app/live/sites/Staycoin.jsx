"use client";
import { useState } from "react";
import "@fontsource/outfit/600.css";
import "@fontsource/outfit/700.css";
import "@fontsource/inter/400.css";
import "@fontsource/inter/600.css";
import "@fontsource/inter/700.css";

// Coded from "2" (Staycoin) in the Figma file. The mascot renders, NFT cards, ribbon marquee, exchange
// logos, NFT grid, timeline, glow backgrounds, cards and the gradient "Stay connected" lockup are the design
// captured with its live text hidden; navigation, headings, copy, stats, buttons, roadmap phases,
// tokenomics and footer are live code.
const A = (f) => `/live/staycoin/${f}`;
const u = (n) => `calc(${n} * var(--u))`;
const fs = (n, min) => `max(${min}px, calc(${n} * var(--u)))`;
const RED = "#e13122";
const PIRATE = "Swab aye red ahoy chandler. Jack scourge driver boat fer of yarr red tales. Just gangway hang chase jib arrgh gold lanyard parrel. Scurvy lateen warp chandler gar boat boatswain men. Lanyard yawl overhaul nipperkin lass.";
const SHORT = "Swab aye red ahoy chandler. Jack scourge driver boat fer of yarr red tales.";
const CSS = `
.stc{--u:calc(min(100vw,1920px)/1920);font-family:Inter,sans-serif;color:#fff;background:#030303;overflow-x:hidden}
.stc .sec{position:relative}
.stc .layer{padding:22px 20px 34px}
.stc .ab{display:block}.stc .ab+.ab{margin-top:10px}
.stc .grp>.ab+.ab{margin-top:6px}
.stc .hd{font-family:Outfit,sans-serif;font-weight:700}
.stc .pill{display:inline-block;padding:12px 24px;border-radius:999px;background:${RED};font-weight:600;margin:12px 8px 0 0}
.stc .pill{white-space:nowrap}
.stc .pill.o{background:transparent;border:1px solid #fff}
@media(min-width:1024px){
  .stc .layer{position:absolute;inset:0;padding:0}
  .stc .ab{position:absolute;left:var(--x);top:var(--y);width:var(--w,auto);margin:0!important}
  .stc .ab.c{text-align:center}
  .stc .pill{background:transparent!important;border:0!important;padding:0;border-radius:0;text-align:center}
  .stc .mob{display:none!important}
}
@media(max-width:1023px){.stc .dsk{display:none!important}.stc .ab.c{text-align:center}}
`;
const pos = (x, y, w) => ({ "--x": u(x), "--y": u(y), ...(w ? { "--w": u(w) } : {}) });
function Sec({ id, img, alt, children }) {
  return <section id={id} className="sec"><img src={A(img)} alt={alt} className="block w-full" /><div className="layer">{children}</div></section>;
}
const T = ({ x, y, w, s, min = 13, wt = 400, c, hd, center, up, lh = 1.5, as: Tag = "p", children }) => (
  <Tag className={`ab ${hd ? "hd" : ""} ${center ? "c" : ""} ${up ? "uppercase" : ""}`} style={{ ...pos(x, y, w), fontSize: fs(s, min), fontWeight: hd ? 700 : wt, color: c, lineHeight: lh, letterSpacing: up ? ".3em" : undefined }}>{children}</Tag>
);
const Pill = ({ x, y, w, href = "#tokenomics", o, children }) => (
  <a href={href} className={`ab pill ${o ? "o" : ""}`} style={{ ...pos(x, y, w), fontSize: fs(27, 14) }}>{children}</a>
);
const NAV = [["About", "#about", 1076, 79], ["Tokenomics", "#tokenomics", 1197, 156], ["Roadmap", "#roadmap", 1396, 122]];
const PHASES = [
  ["Q2-2024 Phase:", "The pre-sale phase will take place on one of the DEXs such as ORCA, RADYUM, or JUPITER.", 135, 5654, 5100],
  ["Q3-2024 Phase", "List the STAY coin on at least one or two centralized exchanges such as BINANCE, KUKOIN, BITMART, LATOKEN, BITFINEX, CRYPTO.COM, OKX, COINBASE, MXC, BIT2ME, HOTBIT.", 1101, 6018, 5100],
  ["Q4-2024 Phase:", "Create an animated game to keep the STAY community believing in the meme coin, create a PLAY-to-earn game to earn tokens.", 161, 6485, 5100],
  ["Q1-2025 Phase:", "Launch a marketing campaign with the creation of T-shirts, keychains, water bottles, and swimsuits, all featuring the STAY logo, hold giveaways for the holder community, and gift some T-shirts with the STAY logo.", 1149, 6842, 5100],
  ["Q2-2025 Phase:", "With the holder community established in 2024, create an app for that community to have exercise routines and a diet plan tailored to their desired goals, whether it's fat loss, muscle gain, or simply leading a healthy lifestyle. This exercise and diet routine will last for 30 days, and once those 30 days are completed, they would need to continue holding if they wish to continue enjoying the benefits of STAY FIT.", 185, 7301, 7250],
  ["Q3-2025 Phase:", "With the creation of exercise routines and diets, the Stay and Stay Fit team will sponsor two or three elite athletes to provide them with financial support from the Stay team and allocate a portion of marketing to showcase what Stay Token is capable of.", 1111, 8031, 7250],
  ["Q4-2025 Phase:", " Sponsor the Stay logo at a major sporting event to show the involvement of the STAY team in supporting that sporting event.", 168, 8601, 7250],
  ["Q1-2026 Phase:", "Hold a raffle for 2 tickets to the Champions League final football match of the year 2026.", 1085, 9047, 7250]];
const NUMS = [["01", 5749, 5100], ["02", 6164, 5100], ["03", 6559, 5100], ["03", 7019, 5100], ["03", 7622, 7250], ["03", 8239, 7250], ["03", 8675, 7250], ["03", 9133, 7250]];
const RAFFLE = "Hold a raffle for 2 tickets to the Champions League final football match of the year 2026.";

export default function Staycoin() {
  const [menu, setMenu] = useState(false);
  const [copied, setCopied] = useState(false);
  const addr = "0xf50618dj1k68n168j12ng1723gjajuwbncx";
  return (
    <div className="stc" id="top">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <div className="mob sticky top-0 z-40 flex items-center justify-between px-5 py-3" style={{ background: "#0c0303" }}>
        <a href="#top" className="hd text-xl">STAY<span style={{ color: RED }}>COIN</span></a>
        <button onClick={() => setMenu(!menu)} className="rounded-full px-4 py-1.5 text-sm" style={{ background: RED }}>{menu ? "Close" : "Menu"}</button>
        {menu && <nav className="absolute left-4 right-4 top-full mt-2 grid gap-3 rounded-xl p-5" style={{ background: "#160606" }}>{[...NAV, ["Buy Now", "#exchanges"]].map(([l, h]) => <a key={l} href={h} onClick={() => setMenu(false)}>{l}</a>)}</nav>}
      </div>

      <Sec id="hero" img="s-hero.jpg" alt="Staycoin mascot and NFT cards">
        <div className="dsk">
          {NAV.map(([l, h, x, w]) => <a key={l} href={h} className="ab c hover:text-[#e13122]" style={{ ...pos(x, 67, w), fontSize: fs(27, 12), fontWeight: 600 }}>{l}</a>)}
          <a href="#exchanges" className="ab c" style={{ ...pos(1583, 67, 154), whiteSpace: "nowrap", fontSize: fs(27, 12), fontWeight: 600 }}>Buy Now</a>
        </div>
        <button onClick={() => { try { navigator.clipboard.writeText(addr); } catch (e) {} setCopied(true); }} className="ab c" style={{ ...pos(772, 252, 426), fontSize: fs(21, 11), color: "#fff", background: "transparent", border: 0, cursor: "pointer", overflowWrap: "anywhere" }}>{copied ? "Copied to clipboard" : addr}</button>
        <T as="h1" x={568} y={327} w={784} s={85} min={34} hd center lh={1.15}>Fastest Selling Meme Token</T>
        <T x={643} y={432} w={635} s={27} min={15} center>Measured tender yard mutiny cup gangplank. Tender jolly arrgh deck poop hands arr.</T>
        <div className="text-center lg:text-left"><Pill x={880} y={571} w={160} href="#exchanges">Buy Now</Pill></div>
      </Sec>

      <Sec id="about" img="s-about.jpg" alt="About this project">
        <T x={173} y={1403 - 1260} s={21} min={12} wt={600} c={RED} up>about</T>
        <T as="h2" x={173} y={1467 - 1260} w={700} s={64} min={28} hd lh={1.2}>About This Project</T>
        <T x={173} y={1575 - 1260} w={704} s={27} min={15} lh={1.65}>{PIRATE}</T>
        <div className="grid grid-cols-2 gap-4 lg:block" style={{ marginTop: 16 }}>
          {[["152+", 1081, 1467], ["$1.2M", 1081, 1672], ["152+", 1504, 1467], ["500+", 1504, 1672]].map(([n, x, y], i) => (
            <div key={i} className="grp">
              <T x={x} y={y - 1260} s={64} min={30} hd c={RED} lh={1.2}>{n}</T>
              <T x={x} y={y + 87 - 1260} s={32} min={15}>Burned 24h</T>
            </div>
          ))}
        </div>
      </Sec>

      <Sec id="exchanges" img="s-exch.jpg" alt="Exchanges: Coinbase, Bitstamp, MEXC, Kraken, Jupiter, Raydium, Gate.io, Binance">
        <T x={873} y={2149 - 2050} w={174} s={21} min={12} wt={600} c={RED} center up>exchanges</T>
        <T as="h2" x={326} y={2213 - 2050} w={1269} s={64} min={26} hd center lh={1.2}>We Are Listed On The Following Exchanges</T>
      </Sec>

      <Sec id="nft" img="s-nft.jpg" alt="Staycoin NFT art collection">
        <T x={898} y={3537 - 2880} w={140} s={21} min={12} wt={600} c={RED} center up>roadmap</T>
        <T as="h2" x={563} y={3601 - 2880} w={810} s={64} min={26} hd center lh={1.2}>Staycoin NFT Art Collection</T>
        <T x={417} y={3710 - 2880} w={1101} s={27} min={15} center lh={1.65}>{PIRATE}</T>
        <div className="text-center lg:text-left">
          <Pill x={703} y={3894 - 2880} w={288} href="#nft">View Collection</Pill>
          <Pill x={1001} y={3894 - 2880} w={230} href="#nft" o>Learn More</Pill>
        </div>
      </Sec>

      <Sec id="dex" img="s-dex.jpg" alt="Decentralised exchanges">
        <T as="h2" x={473} y={4339 - 4150} w={975} s={64} min={26} hd center lh={1.2}>We Are Listed On The Following Exchanges</T>
        <T x={473} y={4428 - 4150} w={975} s={27} min={15} center>{SHORT}</T>
        <div className="grid grid-cols-2 gap-3 lg:block" style={{ marginTop: 14 }}>
          {[333, 702, 1071, 1439].map((x) => <a key={x} href="https://app.uniswap.org" className="ab" style={{ ...pos(x, 4690 - 4150), fontSize: fs(27, 15), fontWeight: 600 }}>Uniswap</a>)}
        </div>
      </Sec>

      <section id="roadmap">
        <Sec id="roadmap-1" img="s-road1.jpg" alt="Staycoin roadmap timeline">
          <T x={891} y={5252 - 5100} w={140} s={21} min={12} wt={600} c={RED} center up>roadmap</T>
          <T as="h2" x={473} y={5316 - 5100} w={975} s={64} min={26} hd center lh={1.2}>Staycoin Roadmap</T>
          <T x={473} y={5377 - 5100} w={975} s={27} min={15} center>{SHORT}</T>
          {NUMS.filter((n) => n[2] === 5100).map(([n, y], i) => <T key={i} x={970} y={y - 5100 - 6} w={66} s={32} min={16} hd center>{n}</T>)}
          {PHASES.filter((p) => p[4] === 5100).map(([h, d, x, y]) => (
            <div key={h} className="grp" style={{ marginTop: 18 }}>
              <T as="h3" x={x} y={y - 5100} w={456} s={43} min={22} hd lh={1.2}>{h}</T>
              <T x={x} y={y + 43 - 5100} w={480} s={27} min={15} lh={1.65}>{d}</T>
            </div>
          ))}
        </Sec>
        <Sec id="roadmap-2" img="s-road2.jpg" alt="Staycoin roadmap timeline, 2025–2026">
          {NUMS.filter((n) => n[2] === 7250).map(([n, y], i) => <T key={i} x={970} y={y - 7250 - 6} w={66} s={32} min={16} hd center>{n}</T>)}
          {PHASES.filter((p) => p[4] === 7250).map(([h, d, x, y]) => (
            <div key={h} className="grp" style={{ marginTop: 18 }}>
              <T as="h3" x={x} y={y - 7250} w={456} s={43} min={22} hd lh={1.2}>{h}</T>
              <T x={x} y={y + 43 - 7250} w={480} s={27} min={15} lh={1.65}>{d}</T>
            </div>
          ))}
        </Sec>
      </section>

      <Sec id="tokenomics" img="s-token.jpg" alt="Tokenomics">
        <T x={883} y={9653 - 9500} w={191} s={21} min={12} wt={600} c={RED} center up>tokenomics</T>
        <T as="h2" x={491} y={9717 - 9500} w={975} s={64} min={26} hd center lh={1.2}>Some Staycoin Tokenomics</T>
        <T x={491} y={9778 - 9500} w={975} s={27} min={15} center>{SHORT}</T>
        <div className="grid gap-4 sm:grid-cols-2 lg:block" style={{ marginTop: 16 }}>
          {[["Max Supply", "1,000,000,000 $TAY", 229, 9972], ["Total Supply", "1,000,000,000 $TAY", 229, 10177], ["Total Supply", "10%", 1040, 9975], ["Total Supply", "10%", 1464, 9975]].map(([l, v, x, y], i) => (
            <div key={i} className="grp">
              <T x={x} y={y - 9500} s={32} min={16} wt={700}>{l}</T>
              <T x={x} y={y + 65 - 9500} w={720} s={64} min={24} hd c={RED} lh={1.2}><span style={{ whiteSpace: "nowrap" }}>{v}</span></T>
            </div>
          ))}
        </div>
        <div className="grp" style={{ marginTop: 16 }}>
          <T as="h3" x={229} y={10479 - 9500} w={1284} s={43} min={22} hd lh={1.2}>Q1-2026 Phase:</T>
          <T x={229} y={10521 - 9500} w={1284} s={27} min={15} lh={1.65}>{[RAFFLE, RAFFLE, RAFFLE, RAFFLE].join(" ")}</T>
        </div>
      </Sec>

      <Sec id="contact" img="s-cta.jpg" alt="Stay connected with us">
        <T x={822} y={11812 - 10900} w={276} s={21} min={12} center>Copyright 2024 © Staycoin</T>
      </Sec>
    </div>
  );
}
