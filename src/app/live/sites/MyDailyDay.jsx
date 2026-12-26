"use client";
import { useState } from "react";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/inter/700.css";
import "@fontsource/unbounded/600.css";

// Coded from "My Daily Day" in the Figma file. Logo, crypto ticker, ad banners, welcome lettering,
// avatars, reactions, post photo, poll, pagination, team photo and icons are the design itself captured
// with text hidden; navigation, intro copy, action buttons, filters, posts, sidebar widgets, login,
// newsletter and footer are live code.
const A = (f) => `/live/my-daily-day/${f}`;
const u = (n) => `calc(${n} * var(--u))`;
const fs = (n, min) => `max(${min}px, calc(${n} * var(--u)))`;
const BLUE = "#58c8f2";
const LOREM = "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.";
const CSS = `
.mdd{--u:calc(min(100vw,1920px)/1920);font-family:Inter,sans-serif;color:#14171a;background:#fff;overflow-x:hidden}
.mdd .sec{position:relative}
.mdd .layer{padding:20px 18px 30px}
.mdd .ab{display:block}.mdd .ab+.ab{margin-top:10px}
.mdd .grp>.ab+.ab{margin-top:6px}
.mdd .chip{display:inline-block;padding:8px 16px;border:1px solid ${BLUE};border-radius:999px;color:${BLUE};margin:4px 6px 0 0}
.mdd .btn{display:inline-block;padding:10px 18px;border-radius:999px;background:${BLUE};color:#fff;margin:6px 6px 0 0}
@media(min-width:1024px){
  .mdd .layer{position:absolute;inset:0;padding:0}
  .mdd .ab{position:absolute;left:var(--x);top:var(--y);width:var(--w,auto);margin:0!important}
  .mdd .ab.c{text-align:center}
  .mdd .chip,.mdd .btn{padding:0;border:0;border-radius:0;background:transparent;margin:0}
  .mdd .mob{display:none!important}
}
@media(max-width:1023px){.mdd .dsk{display:none!important}.mdd .ab.c{text-align:center}}
`;
const pos = (x, y, w) => ({ "--x": u(x), "--y": u(y), ...(w ? { "--w": u(w) } : {}) });
function Sec({ id, img, alt, children }) {
  return <section id={id} className="sec"><img src={A(img)} alt={alt} className="block w-full" /><div className="layer">{children}</div></section>;
}
const T = ({ x, y, w, s, min = 13, wt = 400, c, center, lh = 1.5, as: Tag = "p", children }) => (
  <Tag className={`ab ${center ? "c" : ""}`} style={{ ...pos(x, y, w), fontSize: fs(s, min), fontWeight: wt, color: c, lineHeight: lh }}>{children}</Tag>
);
const L = ({ x, y, w, s = 20, min = 13, wt = 600, c = "#fff", cls = "btn", href = "#feed", children }) => (
  <a href={href} className={`ab ${cls}`} style={{ ...pos(x, y, w), fontSize: fs(s, min), fontWeight: wt, color: c, lineHeight: 1.2 }}>{children}</a>
);
const NAV = [["Home", 575], ["Blog", 671], ["Spiritual", 753], ["Relations", 893], ["Health", 1043], ["Day", 1168], ["Mood", 1268]];
const POSTS = [["Laura Newcombe", 1195, 950], ["Brooklyn Simmons", 1594, 950], ["Wade Warren", 2569, 2500], ["Dianne Russell", 2968, 2500], ["Albert Flores", 3367, 2500]];
const TABS = [["Recent posts", 185, "#fff"], ["Most Answered", 373], ["Answer", 585], ["No Answer", 722], ["Most Visited", 890], ["Most Voted", 1073]];
const TAGS = [["Mental Post Test", 1243, 2771], ["Happy Mood", 1462, 2771], ["Blessings", 1243, 2835], ["Yoga", 1393, 2835], ["Health Test", 1501, 2835], ["Angry Test", 1243, 2899], ["Prayer", 1406, 2899]];

function Post({ name, y, base }) {
  return (
    <article className="grp rounded-xl p-4 shadow-sm lg:rounded-none lg:p-0 lg:shadow-none" style={{ marginTop: 14 }}>
      <T x={276} y={y - base} s={20} min={15} wt={600}>{name}</T>
      <T as="h3" x={193} y={y + 74 - base} w={934} s={24} min={17} wt={600}>Lorem Ipsum</T>
      <T x={193} y={y + 120 - base} w={934} s={20} min={14} lh={1.5}>{LOREM}</T>
    </article>
  );
}

export default function MyDailyDay() {
  const [menu, setMenu] = useState(false);
  const [joined, setJoined] = useState(false);
  return (
    <div className="mdd" id="top">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <div className="mob sticky top-0 z-40 flex items-center justify-between bg-white px-5 py-3 shadow-sm">
        <a href="#top" className="font-semibold" style={{ color: BLUE }}>My Daily Day</a>
        <button onClick={() => setMenu(!menu)} className="rounded-full px-4 py-1.5 text-sm text-white" style={{ background: BLUE }}>{menu ? "Close" : "Menu"}</button>
        {menu && <nav className="absolute left-4 right-4 top-full mt-2 grid gap-3 rounded-xl bg-white p-5 shadow-lg">{[...NAV.map(([l]) => l), "Log In", "Sign Up"].map((l) => <a key={l} href="#feed" onClick={() => setMenu(false)}>{l}</a>)}</nav>}
      </div>

      <Sec id="hero" img="s-top.jpg" alt="My Daily Day — place your ad, welcome banner">
        <div className="dsk">
          {NAV.map(([l, x]) => <a key={l} href="#feed" className="ab hover:text-[#58c8f2]" style={{ ...pos(x, 61), fontSize: fs(20, 12), color: "#797979" }}>{l}</a>)}
          <a href="#login" className="ab" style={{ ...pos(1467, 57), fontSize: fs(20, 12), color: "#797979" }}>Log In</a>
          <a href="#login" className="ab c" style={{ ...pos(1625, 61, 75), fontSize: fs(20, 12), color: "#fff" }}>Sign Up</a>
        </div>
        <div className="ab c" style={{ ...pos(300, 734, 1321), fontSize: fs(22, 15), lineHeight: 1.5, color: "#242424" }}>
          <p>Welcome to My Daily Day – a place to share and connect over life experience. Our mission is simple: to inspire, motivate and empower you to live your best life.</p>
          <p style={{ marginTop: ".55em" }}>Our platform is a place where people from all walks of life can come together to share their stories, experience, and insights. Whether you&apos;re looking for advice, inspiration, or just a good read, we&apos;ve got you covered.</p>
          <p style={{ marginTop: ".55em" }}>Here are a few of our latest posts that we think you&apos;ll love:</p>
        </div>
      </Sec>

      <Sec id="feed" img="s-feed1.jpg" alt="Latest posts and sidebar">
        <div className="flex flex-wrap lg:block">
          <label className="ab" style={{ ...pos(229, 992 - 950, 260) }}><span className="sr-only">Search</span><input placeholder="Search" className="w-full rounded-full border border-gray-400 px-4 py-2 lg:border-0 lg:bg-transparent lg:p-0 lg:outline-none" style={{ fontSize: fs(22, 14), color: "#242424" }} /></label>
          <L x={636} y={992 - 950} w={177} s={22} min={14} wt={500}>Post A Comment</L>
          <L x={1039} y={992 - 950} w={162} s={22} min={14} wt={500}>Ask A Question</L>
          <L x={1442} y={992 - 950} w={280} s={22} min={14} wt={500}>Share Your Experience</L>
        </div>
        <div className="flex flex-wrap lg:block" style={{ marginTop: 8 }}>
          {TABS.map(([l, x, c]) => <a key={l} href="#feed" className="ab chip" style={{ ...pos(x, 1086 - 950), fontSize: fs(19, 13), fontWeight: 600, color: c || BLUE, background: c ? BLUE : undefined }}>{l}</a>)}
        </div>
        {POSTS.slice(0, 2).map(([n, y, b]) => <Post key={n} name={n} y={y} base={b} />)}
        <aside className="grp" style={{ marginTop: 20 }}>
          <T as="h4" x={1218} y={1187 - 950} w={509} s={24} min={17} wt={600}>Refer A Friend</T>
          <L x={1297} y={1281 - 950} s={20} min={14} href="https://www.facebook.com/sharer/sharer.php?u=https://mydailyday.com">Share via Facebook</L>
          <L x={1297} y={1384 - 950} s={20} min={14} href="https://twitter.com/intent/tweet?url=https://mydailyday.com">Share via Twitter</L>
          <T as="h4" x={1218} y={1518 - 950} w={509} s={24} min={17} wt={600}>Portal</T>
          {[["Coming Soon", 1611], ["Coming Soon", 1715], ["Best Polls", 1819], ["How was your day?", 1922]].map(([l, y]) => <T key={y} x={1297} y={y - 950} s={20} min={14} wt={600} c="#151515">{l}</T>)}
          <T as="h4" x={1218} y={2056 - 950} w={509} s={24} min={17} wt={600}><span id="login">Login</span></T>
          <label className="ab flex items-center gap-2" style={{ ...pos(1253, 2308 - 950), fontSize: fs(20, 13), fontWeight: 600, color: "#18bbf9" }}><input type="checkbox" className="lg:opacity-0" /> Remember Me</label>
          <button onClick={() => setJoined(true)} className="ab btn" style={{ ...pos(1446, 2368 - 950), fontSize: fs(20, 14), fontWeight: 500, color: "#fff", cursor: "pointer" }}>{joined ? "Welcome!" : "Login"}</button>
          <a href="#login" className="ab c underline" style={{ ...pos(1218, 2437 - 950, 509), fontSize: fs(20, 13), color: "#18bbf9" }}>Forgot Your Password?</a>
        </aside>
      </Sec>

      <Sec id="more" img="s-feed2.jpg" alt="More posts, tags, newsletter and a poll">
        <aside className="grp">
          <T as="h4" x={1218} y={0} w={509} s={24} min={17} wt={600} center>Not Having An Account?</T>
          <L x={1446} y={2568 - 2500} s={20} min={14} wt={500} href="#login">Register</L>
          <T as="h4" x={1218} y={2699 - 2500} w={509} s={24} min={17} wt={600}>Tags</T>
          <div className="flex flex-wrap lg:block">
            {TAGS.map(([l, x, y]) => <a key={l} href="#feed" className="ab chip" style={{ ...pos(x, y - 2500), fontSize: fs(20, 13), color: "#18bbf9" }}>{l}</a>)}
          </div>
          <T as="h4" x={1252} y={3048 - 2500} w={442} s={45} min={24} wt={600} c="#fff" center lh={1.25}><span style={{ fontFamily: "Unbounded,sans-serif" }}>Subscribe To Our Newsletter</span></T>
        </aside>
        {POSTS.slice(2).map(([n, y, b]) => <Post key={n} name={n} y={y} base={b} />)}
      </Sec>

      <Sec id="community" img="s-team.jpg" alt="Friends standing arm in arm" />

      <Sec id="footer" img="s-foot.jpg" alt="My Daily Day footer">
        <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:block">
          <div className="grp">
            <T as="h4" x={704} y={4934 - 4835} s={28} min={17} wt={700}>Quick Links</T>
            {NAV.map(([l], i) => <a key={l} href="#feed" className="ab hover:text-[#18bbf9]" style={{ ...pos(704, 5005 + i * 40 - 4835), fontSize: fs(18, 13), color: "#242424" }}>{l}</a>)}
          </div>
          <div className="grp">
            <T as="h4" x={1027} y={4934 - 4835} s={28} min={17} wt={700}>Useful Links</T>
            {["Terms And Conditions", "Privacy Policy", "FAQ’s"].map((l, i) => <a key={l} href="#top" className="ab hover:text-[#18bbf9]" style={{ ...pos(1027, 5005 + i * 46 - 4835), fontSize: fs(18, 13) }}>{l}</a>)}
          </div>
          <div className="grp">
            <T as="h4" x={1376} y={4934 - 4835} s={28} min={17} wt={700}>Contact Info</T>
            <a href="mailto:info@mydailyday.com" className="ab" style={{ ...pos(1438, 5019 - 4835), fontSize: fs(19, 13) }}>info@mydailyday.com</a>
            <T x={1438} y={5106 - 4835} w={340} s={19} min={13}>PO BOX 3721 ELIZABETH NJ 07207</T>
          </div>
        </div>
        <T x={660} y={5382 - 4835} w={600} s={18} min={12} c="#fff6f5" center>Copyright © 2025 My Daily Day - All Rights Reserved.</T>
      </Sec>
    </div>
  );
}
