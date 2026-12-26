"use client";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import "@fontsource/bebas-neue/400.css";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";

// Coded from the "Frame 3" Africa Soccer Zone Figma design. Section artwork (players, flags,
// cards, stadium photos) is the design itself, captured from the file with the text hidden;
// every label, number, tab, vote and countdown is live code on top. Phones get native
// lists for the data tables. Desktop follows the 1920px canvas via --u.
const A = (f) => `/live/soccer-zone/${f}`;
const G = "#00a047";
const u = (n) => `calc(${n} * var(--u))`;
const fs = (n, min) => `max(${min}px, calc(${n} * var(--u)))`;
const BB = { fontFamily: "'Bebas Neue', 'Reckoner', sans-serif", fontWeight: 400, lineHeight: 1, letterSpacing: "0.01em" };
const CSS = `
.sz{--u:calc(min(100vw,1920px)/1920);font-family:Inter,system-ui,sans-serif;color:#100f0f;background:#fff;overflow-x:hidden}
.sz .sec{position:relative}
.sz .layer{padding:22px 18px 34px}
.sz .ab{display:block}.sz .ab+.ab{margin-top:14px}
@media(min-width:1024px){
  .sz .layer{position:absolute;inset:0;padding:0}
  .sz .ab{position:absolute;left:var(--x);top:var(--y);width:var(--w,auto);margin:0!important}
  .sz .ab.c{left:0;right:0;text-align:center}
  .sz .mob{display:none!important}
}
@media(max-width:1023px){.sz .ab.c{text-align:center}.sz .dsk{display:none!important}}
`;
const pos = (x, y, w) => ({ "--x": u(x), "--y": u(y), ...(w ? { "--w": u(w) } : {}) });
function Sec({ id, img, alt, children, deskOnlyImg }) {
  return <section id={id} className="sec"><img src={A(img)} alt={alt} className={`w-full ${deskOnlyImg ? "hidden lg:block" : "block"}`} /><div className="layer">{children}</div></section>;
}
function useCountdown() {
  const [t, setT] = useState(3 * 86400 + 12 * 3600 + 43 * 60 + 14);
  useEffect(() => { const i = setInterval(() => setT((v) => (v > 0 ? v - 1 : 0)), 1000); return () => clearInterval(i); }, []);
  const p = (n) => String(n).padStart(2, "0");
  return [p(Math.floor(t / 86400)), p(Math.floor((t % 86400) / 3600)), p(Math.floor((t % 3600) / 60)), p(t % 60)];
}

const FIX = [["Argentina", "1 - 2", "Italy", "18 December 2022"], ["Portugal", "2 - 3", "Belgium", "18 December 2022"], ["Ghana", "1 - 3", "Brazil", "17 December 2022"], ["Uruguay", "2 - 2", "Poland", "17 December 2022"], ["Spain", "3 - 3", "Czech", "16 December 2022"]];
const PLAYERS = [["George Weah", 200], ["Samuel Eto'o", 200], ["Didier Drogba", 200], ["Mohamed Salah", 200]];
const TEAMS = [["Marlins", 14, 3, 1, 35, "wwwww"], ["Eagles", 13, 3, 2, 32, "wwwlw"], ["Bluebirds", 13, 3, 3, 30, "wlwww"], ["Kangaroos", 12, 4, 3, 28, "lwwww"], ["Feyenoord", 11, 4, 4, 27, "wwwlw"], ["Blackburn", 11, 4, 6, 25, "lwwlw"]];
const NEWS = [["Signs of Arsenal getting stronger in the Premier League", "The victory over Wolves provided a comfortable distance for Arsenal at the top of the Premier League standings"], ["Erling Haaland Leads Premier League Top Scorers 2022", "Until the competition break in facing the 2022 World Cup in Qatar, Haaland is still the top scorer or top scorer for the 2022/2023 Premier League temporarily."], ["Chelsea were humiliated 1-4 at Brighton headquarters", "Chelsea were humiliated by losing with a big score of 1-4 when they visited Brighton headquarters in Matchday 14 of the English Premier League at the Amex Stadium on Saturday night"], ["Garnacho led Manchester United to beat Fulham", "Midfielder Christian Eriksen not only put United ahead in the 14th minute but also scored his first goal for United since joining the Red Devils last summer."]];
const FIXTABS = ["Latest Match", "Coming Match", "Pre-season", "Live Games", "Fun Football"];
const NEWSTABS = ["All News", "Hot News", "Transfer"];

function Tabs({ items, xs, y, act, set, white }) {
  return (<>
    {items.map((t, k) => <button key={t} onClick={() => set(k)} className="ab dsk transition hover:text-[#00a047]" style={{ ...pos(xs[k], y), fontSize: fs(24.9, 14), fontWeight: act === k ? 500 : 400, color: act === k ? (white ? "#fff" : "#100f0f") : "#a4a4a4" }}>{t}</button>)}
    <div className="mob flex gap-4 overflow-x-auto pb-2 text-[14px]">{items.map((t, k) => <button key={t} onClick={() => set(k)} className={`shrink-0 border-b-2 pb-1 ${act === k ? "border-[#00a047] font-medium" : "border-transparent text-[#a4a4a4]"}`}>{t}</button>)}</div>
  </>);
}

export default function SoccerZone() {
  const cd = useCountdown();
  const [vote, setVote] = useState(null);
  const [fixTab, setFixTab] = useState(0);
  const [newsTab, setNewsTab] = useState(0);
  const [menu, setMenu] = useState(false);
  const nig = vote === "n" ? 81 : vote === "a" ? 79 : 80;
  const cdBlock = (xs, y, ly, size, lsize) => cd.map((v, k) => (
    <div key={k} className="ab dsk text-center text-white" style={pos(xs[k], y, 60)}>
      <p className="font-medium" style={{ fontSize: fs(size, 14) }}>{v}</p>
      <p style={{ fontSize: fs(lsize, 10), marginTop: u(ly) }}>{["Day", "Hours", "Minutes", "Seconds"][k]}</p>
    </div>
  ));
  return (
    <div className="sz">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <Sec id="top" img="s-hero.jpg" alt="Nigeria player in a green kit on a dark background">
        <a href="#footer" className="ab dsk rounded-full font-medium text-black" style={{ ...pos(1517, 76), fontSize: fs(18, 13) }}>Contact Us</a>
        <button aria-label="Menu" onClick={() => setMenu(!menu)} className="ab rounded-full dsk" style={{ ...pos(1704, 70, 56), height: u(56) }} />
        <AnimatePresence>{menu && <motion.nav initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="absolute right-[calc(160*var(--u))] top-[calc(140*var(--u))] z-40 hidden min-w-[220px] gap-1 rounded-2xl bg-white p-3 text-[15px] shadow-2xl lg:grid">{["Fixtures", "Highlights", "Top Players", "Teams", "News"].map((l, k) => <a key={l} href={["#fixtures", "#highlights", "#players", "#teams", "#news"][k]} onClick={() => setMenu(false)} className="rounded-lg px-3 py-2 hover:bg-[#eef9f2]">{l}</a>)}</motion.nav>}</AnimatePresence>
        <motion.h1 initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="ab c text-white" style={{ ...pos(0, 184), ...BB, fontSize: fs(160, 52) }}>Detailed Soccer Match<br /><span style={{ color: G }}>Stats &amp; Ranking</span></motion.h1>
        <div className="ab dsk text-white" style={pos(1554, 363)}><p style={{ ...BB, fontSize: fs(75.9, 30) }}>200k+</p><p style={{ ...BB, fontSize: fs(48, 20) }}>Athlete &amp; Coaches</p></div>
        <p className="ab dsk font-semibold text-white" style={{ ...pos(1373, 659, 365), fontSize: fs(24.3, 14), textAlign: "center" }}>Upcoming Match</p>
        {cdBlock([1404, 1483, 1562, 1641], 709, 6, 23.8, 14.3)}
        <p className="ab dsk font-semibold capitalize text-white" style={{ ...pos(1373, 775, 365), fontSize: fs(18, 12), textAlign: "center" }}>vote for your favorite team</p>
        <div className="ab dsk text-center text-white" style={pos(1446, 862, 220)}><p className="font-medium" style={{ fontSize: fs(15.2, 11) }}>Nigeria vs Algeria</p><p style={{ fontSize: fs(11.9, 9), marginTop: u(6) }}>Sunday, 21 January 2026</p></div>
        {[["n", 1362], ["a", 1656]].map(([t, x]) => <button key={t} onClick={() => setVote(t)} className="ab dsk rounded-[6px] font-semibold text-white transition hover:brightness-110" style={{ ...pos(x, 916, 112), height: u(36), fontSize: fs(20, 12), background: vote === t ? "#00c257" : "transparent" }}>{vote === t ? "Voted ✓" : "Vote"}</button>)}
        <div className="ab dsk" style={{ ...pos(1374, 973, 390) }}><div className="flex items-center justify-between rounded-full px-3 text-white" style={{ height: u(24), fontSize: fs(14, 10), background: `linear-gradient(90deg,${G} ${nig}%,rgba(255,255,255,.12) ${nig}%)` }}><span className="pl-[38%]">Nigeria</span><span>{nig}%</span></div></div>
        <div className="ab dsk" style={{ ...pos(1374, 1007, 390) }}><div className="flex items-center justify-between rounded-full px-3 text-white" style={{ height: u(24), fontSize: fs(14, 10), background: `linear-gradient(90deg,${G} ${100 - nig}%,rgba(255,255,255,.12) ${100 - nig}%)` }}><span className="pl-[38%]">Algeria</span><span>{100 - nig}%</span></div></div>
        <div className="mob mt-4 rounded-2xl bg-[#1d2a24] p-4 text-center text-white">
          <p className="font-semibold">Upcoming Match · Nigeria vs Algeria</p>
          <p className="mt-2 text-[22px] font-medium">{cd.join(" : ")}</p>
          <div className="mt-3 flex justify-center gap-3">{[["n", "Nigeria"], ["a", "Algeria"]].map(([t, l]) => <button key={t} onClick={() => setVote(t)} className="rounded-md px-4 py-2 text-[14px] font-semibold" style={{ background: vote === t ? "#00c257" : G }}>{vote === t ? `${l} ✓` : `Vote ${l}`}</button>)}</div>
          <p className="mt-2 text-[13px] opacity-80">Nigeria {nig}% · Algeria {100 - nig}%</p>
        </div>
      </Sec>

      <Sec img="s-match.jpg" alt="Drogba and Salah on a CAF match card with live stats">
        <div className="ab text-center text-white" style={pos(160, 248, 1108)}>
          <p className="font-medium" style={{ fontSize: fs(27.3, 16) }}>Nigeria vs Algeria</p>
          <p style={{ fontSize: fs(21.3, 13), marginTop: u(8) }}>Sunday, 21 January 2026</p>
        </div>
        {cdBlock([492, 592, 693, 793], 343, 6, 30.4, 18.2)}
        <div className="ab text-center" style={pos(1302, 110, 458)}><p className="font-semibold" style={{ fontSize: fs(24.3, 16) }}>Live Match</p><p className="font-medium" style={{ color: "#096a00", fontSize: fs(21.3, 14), marginTop: u(8) }}>62 : 24</p></div>
        <p className="ab dsk text-center font-semibold" style={{ ...pos(1302, 231, 458), color: G, fontSize: fs(27.3, 16) }}>2 - 2</p>
        {[["Shoot on Target", 320, 7, 3], ["Shoot", 412, 12, 7], ["Fouls", 503, 7, 3]].map(([l, y, a, b]) => (
          <div key={l} className="ab dsk" style={pos(1336, y, 391)}>
            <p className="text-center font-medium" style={{ fontSize: fs(21.3, 13) }}>{l}</p>
            <div className="flex justify-between font-semibold" style={{ fontSize: fs(21.3, 13), marginTop: u(4) }}><span style={{ color: "#5742a9", opacity: String(a).length > 1 ? 1 : 0 }}>{a}</span><span style={{ color: "#560617", opacity: String(b).length > 1 ? 1 : 0 }}>{b}</span></div>
          </div>
        ))}
        <p className="mob text-center text-[14px]">Live 62:24 · <b style={{ color: G }}>2 - 2</b> · Shots 12–7 · On target 7–3</p>
      </Sec>

      <Sec id="fixtures" img="s-fix.jpg" alt="Fixtures table with country flags" deskOnlyImg>
        <h2 className="ab c" style={{ ...pos(0, 88), ...BB, fontSize: fs(70, 34) }}>⚽ Fixtures &amp; Results</h2>
        <Tabs items={FIXTABS} xs={[184, 402, 635, 832, 1031]} y={187} act={fixTab} set={setFixTab} />
        {FIX.map(([a, s, b, d], k) => (
          <div key={a} className="dsk">
            <p className="ab font-medium" style={{ ...pos(279, 324 + k * 100.5), fontSize: fs(24.9, 13) }}>{a}</p>
            <p className="ab text-center font-semibold" style={{ ...pos(515, 326 + k * 100.5, 100), color: G, fontSize: fs(21.7, 12) }}>{s}</p>
            <p className="ab text-right font-medium" style={{ ...pos(664, 324 + k * 100.5, 192), fontSize: fs(24.9, 13) }}>{b}</p>
            <p className="ab font-medium" style={{ ...pos(1085, 326 + k * 100.5), color: G, fontSize: fs(21.7, 12) }}>Full - Time</p>
            <p className="ab" style={{ ...pos(1357, 326 + k * 100.5), color: "#636363", fontSize: fs(21.7, 12) }}>{d}</p>
          </div>
        ))}
        <ul className="mob mt-3 grid gap-2">{FIX.map(([a, s, b, d], k) => (
          <li key={a} className="grid grid-cols-[1fr_auto_1fr] items-center gap-2 rounded-xl bg-[#fafafa] p-3 text-[14px]">
            <span className="flex items-center gap-2"><img src={A(`f${k}a.jpg`)} alt="" className="h-7 w-7 rounded-full" />{a}</span>
            <span className="rounded-full bg-[#e6f6ec] px-3 py-1 font-semibold" style={{ color: G }}>{s}</span>
            <span className="flex items-center justify-end gap-2">{b}<img src={A(`f${k}b.jpg`)} alt="" className="h-7 w-7 rounded-full" /></span>
            <span className="col-span-3 text-[12px] text-[#636363]">Full - Time · {d}</span>
          </li>))}</ul>
      </Sec>

      <Sec id="highlights" img="s-high.jpg" alt="Match highlight videos from stadiums">
        <h2 className="ab c text-white" style={{ ...pos(0, 94), ...BB, fontSize: fs(70, 34) }}>match <span style={{ color: G }}>highlights</span></h2>
        <p className="ab dsk font-medium text-white" style={{ ...pos(523, 777, 560), fontSize: fs(21.7, 13) }}>Lorem Ipsum Is Simply Dummy Text Of The Printing And Typesetting Industry</p>
      </Sec>

      <Sec id="players" img="s-players.jpg" alt="Top African football players" deskOnlyImg>
        <h2 className="ab c" style={{ ...pos(0, 69), ...BB, fontSize: fs(70, 34), color: "#141414" }}>🏆 Top Players</h2>
        {[["Players List", 172], ["Goals", 1027], ["Ranking", 1582]].map(([l, x]) => <p key={l} className="ab dsk" style={{ ...pos(x, 180), fontSize: fs(24.9, 13), color: l === "Players List" ? "#636363" : "#100f0f" }}>{l}</p>)}
        {PLAYERS.map(([n, g], k) => (
          <div key={n} className="dsk">
            <p className="ab" style={{ ...pos(k === 0 ? 403 : k === 1 ? 399 : k === 2 ? 388 : 375, 314 + k * 199.6), ...BB, fontSize: fs(40, 18), color: "#141414" }}>{n}</p>
            <p className="ab" style={{ ...pos(1037, 313 + k * 199.6), fontSize: fs(24.9, 13) }}>{g}</p>
            <p className="ab" style={{ ...pos(1644, 306 + k * 199.6), ...BB, fontSize: fs(45, 20) }}>{k + 1}</p>
          </div>
        ))}
        <ul className="mob mt-3 grid gap-2">{PLAYERS.map(([n, g], k) => <li key={n} className="flex items-center gap-3 rounded-xl bg-[#fafafa] p-2 pr-4"><img src={A(`pl${k}.jpg`)} alt={n} className="h-16 w-14 object-contain" /><span className="flex-1" style={{ ...BB, fontSize: 22 }}>{n}</span><span className="text-[13px] text-[#636363]">{g} goals</span><span className="ml-3" style={{ ...BB, fontSize: 26 }}>{k + 1}</span></li>)}</ul>
      </Sec>

      <Sec id="teams" img="s-teams.jpg" alt="Team standings over a stadium background" deskOnlyImg>
        <h2 className="ab c lg:text-white" style={{ ...pos(0, 113), ...BB, fontSize: fs(70, 34) }}>🏆 Teams Statistics</h2>
        {[["Club", 172], ["W", 949], ["D", 1042], ["L", 1136], ["Point", 1229], ["Last Match", 1459]].map(([l, x]) => <p key={l} className="ab dsk text-white" style={{ ...pos(x, 224), fontSize: fs(24.9, 13) }}>{l}</p>)}
        {TEAMS.map(([n, w, d, l, p], k) => (
          <div key={n} className="dsk">{[[n, 295, 500], [w, 951], [p, 1230]].map(([v, x, wt], j) => <p key={j} className="ab" style={{ ...pos(x, 314 + k * 111.8), fontSize: fs(24.9, 13), fontWeight: wt || 400 }}>{v}</p>)}</div>
        ))}
        <div className="mob mt-3 overflow-x-auto"><table className="w-full text-[13px]"><thead><tr className="text-left text-[#636363]"><th className="py-2">Club</th><th>W</th><th>D</th><th>L</th><th>Pts</th><th>Form</th></tr></thead><tbody>{TEAMS.map(([n, w, d, l, p, f], k) => <tr key={n} className={k < 4 ? "bg-[#e6f6ec]" : "bg-[#ffe4e8]"}><td className="flex items-center gap-2 py-2 pl-2"><img src={A(`club${k}.jpg`)} alt="" className="h-6 w-6" />{n}</td><td>{w}</td><td>{d}</td><td>{l}</td><td className="font-semibold">{p}</td><td>{f.split("").map((c, i) => <span key={i} className={c === "w" ? "text-[#00a047]" : "text-[#e3001b]"}>●</span>)}</td></tr>)}</tbody></table></div>
      </Sec>

      <Sec id="news" img="s-news.jpg" alt="Football news photos" deskOnlyImg>
        <h2 className="ab c" style={{ ...pos(0, 113), ...BB, fontSize: fs(70, 34), color: "#141414" }}>📰 All News and Transfer Today</h2>
        <Tabs items={NEWSTABS} xs={[183, 349, 528]} y={212} act={newsTab} set={setNewsTab} />
        {NEWS.map(([t, d], k) => (
          <a key={t} href="#news" className="ab dsk group" style={pos([160, 567, 972, 1379][k], 641, 380)}>
            <p className="font-semibold" style={{ color: G, fontSize: fs(18.6, 11) }}>PREMIER LEAGUE</p>
            <p className="font-medium leading-[1.4] transition group-hover:text-[#00a047]" style={{ fontSize: fs(24.9, 13), marginTop: u(16) }}>{t}</p>
            <p className="line-clamp-2 leading-[1.45]" style={{ color: "#636363", fontSize: fs(21.7, 12), marginTop: u(14) }}>{d}</p>
          </a>
        ))}
        <div className="mob mt-3 grid gap-4 sm:grid-cols-2">{NEWS.map(([t, d], k) => <a key={t} href="#news"><img src={A(`news${k}.jpg`)} alt="" className="w-full rounded-xl object-cover" style={{ aspectRatio: "379/272" }} /><p className="mt-2 text-[12px] font-semibold" style={{ color: G }}>PREMIER LEAGUE</p><p className="mt-1 font-medium">{t}</p><p className="mt-1 line-clamp-2 text-[13px] text-[#636363]">{d}</p></a>)}</div>
      </Sec>

      <Sec id="footer" img="s-foot.jpg" alt="">
        <p className="ab text-white" style={{ ...pos(160, 321, 450), fontSize: fs(18, 14) }}>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry&apos;s standard</p>
        {[["Quick Links", 672, [["Home", "About", "Livescores", "News", "Videos", "Statistics"], ["Competitions", "Gaming", "Rankings", "Poll", "Contact"]]], ["Useful Links", 1102, [["Privacy Policy", "Terms & Conditions"]]]].map(([h, x, cols]) => (
          <div key={h} className="ab text-white" style={pos(x, 139, 380)}>
            <p className="font-medium" style={{ fontSize: fs(24.9, 17) }}>{h}</p>
            <div className="flex" style={{ gap: u(52), marginTop: u(22) }}>{cols.map((c, i) => <ul key={i} className="grid font-medium" style={{ gap: u(14), fontSize: fs(17.8, 13) }}>{c.map((l) => <li key={l}><a href="#top" className="hover:text-[#7ff0ad]">{l}</a></li>)}</ul>)}</div>
          </div>
        ))}
        <div className="ab text-white" style={pos(1452, 139, 330)}>
          <p className="font-medium" style={{ fontSize: fs(24.9, 17) }}>Contact Info</p>
          <ul className="grid font-medium lg:pl-[calc(26*var(--u))]" style={{ gap: u(28), marginTop: u(26), fontSize: fs(17.8, 13) }}><li><a href="mailto:info@webmail.com">INFO@WEBMAIL.COM</a></li><li><a href="tel:123456789">123-456-789</a></li><li>USA</li></ul>
        </div>
        <p className="ab c text-white" style={{ ...pos(0, 546), fontSize: fs(18, 12) }}>Copyright @ 2026 <b>Africa Soccer Zone</b> . all rights reserved</p>
      </Sec>
    </div>
  );
}
