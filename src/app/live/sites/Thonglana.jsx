"use client";
import { useState } from "react";
import "@fontsource/inter/400.css";
import "@fontsource/inter/600.css";
import "@fontsource/inter/700.css";
import "@fontsource/inter/800.css";
import "@fontsource/public-sans/400.css";
import "@fontsource/public-sans/600.css";
import "@fontsource/public-sans/700.css";

// Coded from "Thonglana v1 Dark" in the Figma file. Bunny renders, glows, donut chart, browser-window
// mockups, NFT grid, video frame, timeline and the two-colour headings are the design captured with its
// live text hidden; navigation, copy, tokenomics rows, steps, roadmap phases, FAQ and footer are live code.
const A = (f) => `/live/thonglana/${f}`;
const u = (n) => `calc(${n} * var(--u))`;
const fs = (n, min) => `max(${min}px, calc(${n} * var(--u)))`;
const PINK = "#e21d5b";
const LOREM = "Nisi et volutpat pulvinar purus. Consequat sit mauris eget sed feugiat. Tellus non ut nibh eleifend maecenas erat. Non eu nisl ultrices condimentum eu laoreet mauris. Egestas pellentesque in aliquam velit facilisis vestibulum.";
const LOREM_S = "Nisi et volutpat pulvinar purus. Consequat sit mauris eget sed feugiat. Tellus non ut nibh eleifend maecenas erat.";
const CSS = `
.thg{--u:calc(min(100vw,1920px)/1920);font-family:Inter,sans-serif;color:#fff;background:#0c0820;overflow-x:hidden}
.thg .sec{position:relative}
.thg .layer{padding:22px 20px 34px}
.thg .ab{display:block}.thg .ab+.ab{margin-top:10px}
.thg .grp>.ab+.ab{margin-top:6px}
.thg .row>.ab+.ab{margin-top:0}
.thg .ps{font-family:'Public Sans',sans-serif}
.thg .pill{display:inline-flex;align-items:center;gap:8px;padding:12px 24px;border-radius:999px;border:1px solid ${PINK};font-weight:600;margin-top:12px;white-space:nowrap}
.thg .pill.f{background:${PINK};border-color:${PINK}}
.thg .pill.tg{background:#2a9fe0;border-color:#2a9fe0}
.thg .faq{background:#151030;border-radius:14px;padding:16px 18px}
.thg .faq+.faq{margin-top:10px}
@media(min-width:1024px){
  .thg .layer{position:absolute;inset:0;padding:0}
  .thg .ab{position:absolute;left:var(--x);top:var(--y);width:var(--w,auto);margin:0!important}
  .thg .ab.c{text-align:center}.thg .ab.r{text-align:right}
  .thg .pill{background:transparent!important;border:0!important;padding:0;border-radius:0;justify-content:flex-start}
  .thg .faq{background:transparent;padding:0}
  .thg .mob{display:none!important}
  .thg .nwd{white-space:nowrap}
}
@media(max-width:1023px){.thg .dsk{display:none!important}.thg .ab.c{text-align:center}}
`;
const pos = (x, y, w) => ({ "--x": u(x), "--y": u(y), ...(w ? { "--w": u(w) } : {}) });
function Sec({ id, img, alt, children }) {
  return <section id={id} className="sec"><img src={A(img)} alt={alt} className="block w-full" /><div className="layer">{children}</div></section>;
}
const T = ({ x, y, w, s, min = 13, wt = 400, ps, center, right, lh = 1.5, nw, as: Tag = "p", children }) => (
  <Tag className={`ab ${ps ? "ps" : ""} ${center ? "c" : ""} ${right ? "r" : ""} ${nw ? "nwd" : ""}`} style={{ ...pos(x, y, w), fontSize: fs(s, min), fontWeight: wt, lineHeight: lh }}>{children}</Tag>
);
const Arrow = () => <span aria-hidden className="lg:hidden">→</span>;
const NAV = [["Home", "#top", 734], ["About", "#about", 835], ["roadmap", "#roadmap", 938], ["FAQs", "#faq", 1080]];
const STEPS = [
  ["Open a Phantom Wallet Account", "Start by opening a Phantom Wallet account. If you don't have one, you can easily set it up. Phantom is a user-friendly Solana wallet available as a browser extension.", 159, 4596, 4725],
  ["Visit the Fluxbeam Swap Platform:", "Go to https://fluxbeam.xyz/app/swap. This platform allows you to swap various tokens, including $TLana. The user interface is intuitive and engaging.", 704, 4596, 4725],
  ["Alternative Platform -  :", "Alternatively, you can use https://jup.ag for the $TLana swap. Choose the platform that suits your preferences for a more enjoyable experience.", 1248, 4596, 4672],
  ["Connect Your Phantom Wallet:", "Once on the swap platform, connect your Phantom Wallet to the website. This ensures that you can securely access your Solana assets for the swap.", 159, 5696, 5825],
  ["Use Solana to Swap for $TLana:", "Deposit Solana into your connected wallet, and then use it to swap for $TLana. Follow the on-screen instructions to complete the transaction. The process is designed to be interactive and entertaining.", 704, 5696, 5825],
  ["Have Fun with Your $TLana:", "Congratulations! You've successfully swapped Solana for $TLana. Now, you can have fun exploring the possibilities and features that come with $TLana.", 1248, 5696, 5825]];
const ROWS = [["11% Team", "1,500"], ["24% Liquidity", "$1,500,000"], ["10% Marketing", "$200,000"], ["53% Seed Round", "$3,000,000"], ["11% Team", "$1,500,000"], ["11% Team", "$3,000,000"]];
const HODL = ["Engage your interstellar glutes and embark on the HODL journey! HODL Thong Lana like a crypto warrior, and watch the community grow strong.", "Hodl-a-Thon events: Participate in epic HODL challenges, where the most dedicated Thong Lana HODLers earn special edition NFTs and other delightful surprises."];
const PHASES = [
  ["🚀 Phase 1: Meme Genesis 🚀", 339, 509, 9472, 9386, ["Launch Thong Lana into the meme universe! Create and share Thong Lana memes that break the internet and bring laughter to every corner of the crypto space.", "Monthly Meme Contests: Get ready to flex your creative muscles and win exclusive Thong Lana prizes for the most hilarious memes."]],
  ["💎 Phase 2: HODL Nirvana 💎", 339, 499, 9803, 9717, HODL],
  ["💎 Phase 2: HODL Nirvana 💎", 339, 499, 10134, 10048, HODL],
  ["👙 Phase 3: Thong Lana Merch Mania 👙", 138, 699, 10465, 10378, ["Dive into the Thong Lana Merch Emporium! Deck yourself out in Thong Lana-themed gear, from cheeky thongs to Lana Sweatshirts.", "Limited Edition Drops: Be on the lookout for exclusive Thong Lana merch drops. Grab them fast – they disappear quicker than a thong on a sexy and hot summer day!"]],
  ["🌟 Phase 4: Thong Lana Army Stars 🌟", 138, 670, 10814, 10709, ["Assemble the Thong Lana Army! Share photos wearing Thong Lana merch, and Hodl $TLana and get rewarded a ranking based on your activity level on TG and the tokens you hold.", "Monthly Thong Lana Fashion Shows: Strut your Thong Lana style on the virtual runway. The most fabulous showcases win coveted titles like \"Thong Royalty.\""]],
  ["🌐 Phase 5: Utility Unleashed 🌐", 138, 557, 11108, 11077, ["Activate Thong Lana's Ai powers! Explore and engage in real-world applications, making Thong Lana more than just a crypto meme."]],
  ["🔥 Phase 6: The Great Burning Bonanza 🔥", 138, 748, 11385, 11299, ["Ignite the fire of utility by burning! Utilize Thong Lana's features to burn tokens, reducing supply and adding scarcity.", "Special Burning Events: Participate in events where burning Thong Lana tokens unlocks exclusive rewards and benefits for the entire community."]],
  ["🏰 Phase 7: Thong Lana Valhalla 🏰", 138, 608, 11734, 11630, ["Reach the mythical Thong Lana Valhalla – a realm of prosperity and abundance for the dedicated Thong Lana warriors.", "Valhalla Achievements: Achieve legendary status by unlocking Valhalla achievements. Bragging rights and exclusive rewards await those who conquer the Thong Lana Valhalla!"]],
  ["🌎 Phase 8: Global Brand Ascension 🌎", 138, 717, 12083, 11997, ["List Thong Lana on major exchanges worldwide! Watch Thong Lana become a global sensation and an essential part of the crypto landscape.", "World Tour Meet-ups: Organize and attend Thong Lana meet-ups around the globe. Connect with fellow Thong Lana enthusiasts and celebrate the cheeky revolution!"]]];
const ANSWER = "We are a passionate team of developers and educators who like many people, write every day, sometimes all day! Good English writing skills not only power all of today’s digital communication";
const FAQS = [["How I can use this product?", 191, 12716], ["Who can benefit from this token?", 191, 13034], ["Do you have mobile application as well?", 191, 13160], ["Who can benefit from the product?", 1008, 12716], ["What is thonglana?", 1008, 12842], ["Is this a token?", 1008, 12967], ["Is this a token?", 1008, 13093]];
const COLS = [["quicklinks", 915, ["Home", "our solutions", "fAQs", "Blogs"]], ["company", 1239, ["privacy policy", "terms & conditions", "Resources"]], ["quicklinks", 1622, ["Home", "our solutions", "fAQs", "Blogs"]]];
const ADDR = "THG1aNa7oKenAddre55SoLanaMeMeC0in";

export default function Thonglana() {
  const [menu, setMenu] = useState(false);
  const [open, setOpen] = useState(0);
  const [copied, setCopied] = useState(false);
  const copy = () => { try { navigator.clipboard.writeText(ADDR); } catch (e) {} setCopied(true); };
  return (
    <div className="thg" id="top">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <div className="mob sticky top-0 z-40 flex items-center justify-between px-5 py-3" style={{ background: "#0c0820" }}>
        <a href="#top" className="text-xl font-extrabold">Thonglana</a>
        <button onClick={() => setMenu(!menu)} className="rounded-full px-4 py-1.5 text-sm font-semibold" style={{ background: PINK }}>{menu ? "Close" : "Menu"}</button>
        {menu && <nav className="absolute left-4 right-4 top-full mt-2 grid gap-3 rounded-xl p-5" style={{ background: "#151030" }}>{[...NAV, ["Whitepaper", "#about"], ["Get Token", "#buy"]].map(([l, h]) => <a key={l} href={h} className="capitalize" onClick={() => setMenu(false)}>{l}</a>)}</nav>}
      </div>

      <Sec id="hero" img="s-hero.jpg" alt="Thonglana token hero with three bunny NFTs">
        <div className="dsk">
          {NAV.map(([l, h, x]) => <a key={l} href={h} className="ab capitalize hover:text-[#e21d5b]" style={{ ...pos(x, 47), fontSize: fs(24, 11), fontWeight: 600 }}>{l}</a>)}
          <a href="#about" className="ab" style={{ ...pos(1319, 47), fontSize: fs(24, 11), fontWeight: 600 }}>Whitepaper</a>
          <a href="#buy" className="ab" style={{ ...pos(1599, 47), fontSize: fs(24, 11), fontWeight: 600 }}>Get Token</a>
        </div>
        <h1 className="sr-only">Thonglana token — a new meme token straight from the metaverse</h1>
      </Sec>

      <Sec id="about" img="s-about.jpg" alt="What thonglana actually is">
        <T x={159} y={1911 - 1600} w={775} s={27} min={15} lh={1.6}>{LOREM}</T>
        <a href="#buy" className="ab pill" style={{ ...pos(202, 2119 - 1600), fontSize: fs(24, 14) }}>Learn more <Arrow /></a>
      </Sec>

      <Sec id="tokenomics" img="s-token.jpg" alt="Tokenomics donut chart, total $50,000,000">
        <T x={573} y={2604 - 2400} w={775} s={27} min={15} center lh={1.6}>{LOREM_S}</T>
        <div style={{ marginTop: 14 }}>
          {ROWS.map(([l, v], i) => (
            <div key={i} className="row flex justify-between border-b border-white/10 py-2 lg:block lg:border-0 lg:p-0">
              <span className="ab ps" style={{ ...pos(961, 2764 + i * 115 - 2400), fontSize: fs(32, 15), fontWeight: 600 }}>{l}</span>
              <span className="ab ps r" style={{ ...pos(1361, 2764 + i * 115 - 2400, 300), fontSize: fs(32, 15), fontWeight: 600 }}>{v}</span>
            </div>
          ))}
        </div>
      </Sec>

      <Sec id="buy" img="s-buy.jpg" alt="How to buy Thonglana token: Phantom, Fluxbeam, Jupiter and swap screens">
        <T x={573} y={3752 - 3500} w={775} s={27} min={15} center lh={1.6}>{LOREM_S}</T>
        {STEPS.map(([h, d, x, y, yb], i) => (
          <div key={i} className="grp" style={{ marginTop: 18 }}>
            <T as="h3" x={x} y={y - 3500} w={513} s={43} min={20} wt={800} center lh={1.2}>{h.replace(/\b[a-z]/g, (c) => c.toUpperCase())}</T>
            <T x={x} y={yb - 3500} w={513} s={27} min={14} center lh={1.6}>{d}</T>
          </div>
        ))}
        <div className="text-center lg:text-left">
          <button onClick={copy} className="ab pill f c" style={{ ...pos(800, 6161 - 3500, 320), fontSize: fs(24, 14), color: "#fff", justifyContent: "center", cursor: "pointer" }}>{copied ? "Address copied" : "Copy Token Address"}</button>
        </div>
      </Sec>

      <Sec id="more" img="s-more.jpg" alt="Grid of Thonglana bunny NFTs">
        <T as="h2" x={980} y={6602 - 6350} w={780} s={75} min={28} wt={800} lh={1.2}>Some more content</T>
        <T x={980} y={6709 - 6350} w={780} s={27} min={15} lh={1.6}>{LOREM}</T>
        <a href="#video" className="ab pill" style={{ ...pos(1023, 6918 - 6350), fontSize: fs(24, 14) }}>Learn more <Arrow /></a>
      </Sec>

      <Sec id="video" img="s-video.jpg" alt="Watch our video">
        <T x={573} y={7466 - 7250} w={775} s={27} min={15} center lh={1.6}>{LOREM_S}</T>
      </Sec>

      <Sec id="community" img="s-tg.jpg" alt="Be a part of our amazing telegram community">
        <div className="text-center lg:text-left"><a href="https://telegram.org" className="ab pill tg" style={{ ...pos(1436, 8648 - 8350), fontSize: fs(21, 14), fontWeight: 700 }}>join Telegram</a></div>
      </Sec>

      <Sec id="roadmap" img="s-road.jpg" alt="Thonglana roadmap timeline">
        <T as="h2" x={581} y={9065 - 8950} w={759} s={75} min={28} wt={800} center nw lh={1.2}>Thonglana Roadmap</T>
        <T x={459} y={9172 - 8950} w={1002} s={27} min={15} center lh={1.6}>{"Remember, Thong Lana isn't just a cryptocurrency; it's a lifestyle, a community, and a journey that promises endless laughs and prosperity. Strap on your cheekiest thong and join the Thong Lana adventure! 🍑💫 #ThongLanaRevolution"}</T>
        {PHASES.map(([h, x, w, y, yb, body], i) => (
          <div key={i} className="grp" style={{ marginTop: 20 }}>
            <T as="h3" x={x} y={y - 8950} w={w} s={36} min={18} wt={800} right nw lh={1.3}>{h}</T>
            <div className="ab ps" style={{ ...pos(1039, yb - 8950, 743), fontSize: fs(27, 14), fontWeight: 600, lineHeight: 1.6 }}>{body.map((p, j) => <p key={j}>{p}</p>)}</div>
          </div>
        ))}
      </Sec>

      <Sec id="faq" img="s-faq.jpg" alt="Frequently asked questions">
        <T x={573} y={12555 - 12300} w={775} s={27} min={15} center lh={1.6}>{LOREM_S}</T>
        <div style={{ marginTop: 16 }}>
          {FAQS.map(([q, x, y], i) => (
            <div key={i} className="faq">
              <button onClick={() => setOpen(open === i ? -1 : i)} className="ab ps text-left nwd" style={{ ...pos(x, y - 12300, 620), fontSize: fs(32, 15), fontWeight: 600, background: "none", border: 0, color: "#fff", cursor: "pointer" }}>{q}</button>
              {(i === 0 || open === i) && <p className={`ab ps ${i === 0 ? "" : "lg:hidden"}`} style={{ ...pos(191, 12788 - 12300, 721), fontSize: fs(27, 14), lineHeight: 1.6, opacity: 0.85 }}>{ANSWER}</p>}
            </div>
          ))}
        </div>
      </Sec>

      <Sec id="footer" img="s-foot.jpg" alt="Thonglana footer">
        <T x={160} y={13479 - 13300} w={568} s={24} min={14} ps lh={1.6}>AI-powered guidance and feedback for educators and students to build better writing skills, quicker.</T>
        <div className="grid grid-cols-3 gap-3 lg:block" style={{ marginTop: 16 }}>
          {COLS.map(([h, x, ls], i) => (
            <div key={i} className="grp">
              <T x={x} y={13419 - 13300} s={27} min={15} wt={700} ps>{h.replace(/^./, (c) => c.toUpperCase())}</T>
              {ls.map((l, j) => <a key={j} href="#top" className="ab ps" style={{ ...pos(x, 13471 + j * 46.5 - 13300), fontSize: fs(21, 13), fontWeight: 600 }}>{l === "fAQs" ? "FAQs" : l.replace(/\b[a-z]/g, (c) => c.toUpperCase())}</a>)}
            </div>
          ))}
        </div>
        <T x={707} y={13721 - 13300} w={506} s={21} min={12} wt={600} ps center>Copyright © 2024 Thonglana. All Rights Reserved.</T>
      </Sec>
    </div>
  );
}
