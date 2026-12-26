"use client";
import { useState } from "react";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/700.css";
import "@fontsource/inter/800.css";
import "@fontsource/poppins/600.css";
import "@fontsource/poppins/400.css";
import "@fontsource/outfit/400.css";
import "@fontsource/outfit/600.css";
import "@fontsource/outfit/700.css";

// Coded from "Homepage" (Simply Southern Pups) in the Figma file. Photos, cut-out shapes, the script logo,
// badges, bone ratings and card frames are the design captured with its live text hidden; navigation,
// headings, copy, puppy listings, articles, testimonials, newsletter and footer are live code.
const A = (f) => `/live/simply-southern-pups/${f}`;
const u = (n) => `calc(${n} * var(--u))`;
const fs = (n, min) => `max(${min}px, calc(${n} * var(--u)))`;
const NAVY = "#003459";
const DEEP = "#002a48";
const INK = "#00171f";
const GREY = "#667479";
const CSS = `
.ssp{--u:calc(min(100vw,1920px)/1920);font-family:Inter,sans-serif;color:${INK};background:#fdfdfd;overflow-x:hidden}
.ssp .sec{position:relative}
.ssp .layer{padding:22px 20px 34px}
.ssp .ab{display:block}.ssp .ab+.ab{margin-top:10px}
.ssp .grp>.ab+.ab{margin-top:4px}
.ssp .gi{font-family:Outfit,sans-serif}
.ssp .pp{font-family:Poppins,sans-serif}
.ssp .pill{display:inline-block;padding:12px 26px;border-radius:999px;font-weight:500;margin:12px 8px 0 0;white-space:nowrap}
.ssp .pill.n{background:${NAVY};color:#fdfdfd}
.ssp .pill.o{border:1.5px solid ${NAVY};color:${NAVY}}
.ssp .card{background:#fff;border-radius:12px;padding:12px;box-shadow:0 4px 18px rgba(0,0,0,.06)}
.ssp .sub{background:${NAVY}}
@media(min-width:1024px){
  .ssp .layer{position:absolute;inset:0;padding:0}
  .ssp .ab{position:absolute;left:var(--x);top:var(--y);width:var(--w,auto);margin:0!important}
  .ssp .ab.c{text-align:center}.ssp .ab.r{text-align:right}
  .ssp .pill{background:transparent!important;border:0!important;padding:0;border-radius:0}
  .ssp .card{background:transparent;padding:0;box-shadow:none;border-radius:0}
  .ssp .sub{background:transparent}
  .ssp .mob{display:none!important}
  .ssp .nwd{white-space:nowrap}
}
@media(max-width:1023px){.ssp .dsk{display:none!important}.ssp .ab.c,.ssp .ab.r{text-align:left}}
`;
const pos = (x, y, w) => ({ "--x": u(x), "--y": u(y), ...(w ? { "--w": u(w) } : {}) });
function Sec({ id, img, alt, bg, children }) {
  return <section id={id} className="sec" style={{ background: bg }}><img src={A(img)} alt={alt} className="block w-full" /><div className="layer">{children}</div></section>;
}
const T = ({ x, y, w, s, min = 13, wt = 400, c, f, center, right, lh = 1.45, nw, as: Tag = "p", children }) => (
  <Tag className={`ab ${f || ""} ${center ? "c" : ""} ${right ? "r" : ""} ${nw ? "nwd" : ""}`} style={{ ...pos(x, y, w), fontSize: fs(s, min), fontWeight: wt, color: c, lineHeight: lh }}>{children}</Tag>
);
const NAV = [["Home", "#top", 660], ["Contact Info", "#footer", 784]];
const CATS = [["All Designer Breeds", 233], ["All Doodle Breeds", 619], ["All Purebred Breeds", 1004], ["All Designer Breeds", 1389]];
const PETS = [
  ["MO231 - Pomeranian White", "Male", "6.900.000 VND", 195, 2279, 2377], ["MO502 - Poodle Tiny Yellow", "Female", "3.900.000 VND", 595, 2279, 2398],
  ["MO102 - Poodle Tiny Sepia", "Male", "4.000.000 VND", 995, 2279, 2377], ["MO512 - Alaskan Malamute Grey", "Male", "8.900.000 VND", 1395, 2279, 2377],
  ["MO231 - Pembroke Corgi Cream", "Male", "7.900.000 VND", 195, 2810, 2908], ["MO502 - Pembroke Corgi Tricolor", "Female", "9.000.000 VND", 595, 2810, 2928],
  ["MO231 - Pomeranian White", "Female", "6.500.000 VND", 995, 2810, 2928], ["MO512 - Poodle Tiny Dairy Cow", "Male", "5.000.000 VND", 1395, 2810, 2908]];
const POSTS = [
  ["What is a Pomeranian? How to Identify Pomeranian Dogs", "The Pomeranian, also known as the Pomeranian (Pom dog), is always in the top of the cutest pets. Not only that, the small, lovely, smart, friendly, and skillful circus dog breed.", 195, 208, 5857],
  ["Dog Diet You Need To Know", "Dividing a dog's diet may seem simple at first, but there are some rules you should know so that your dog can easily absorb the nutrients in the diet. For those who are just starting to raise dogs, especially newborn puppies with relatively weak resistance.", 728, 741, 5833],
  ["Why Dogs Bite and Destroy Furniture and How to Prevent It Effectively", "Dog bites are common during development. However, no one wants to see their furniture or important items being bitten by a dog.", 1261, 1275, 5857]];
const HAPPY = [["Anna & Tobby", "Amazing Products & Delivery on time.", 324, 253, 300, 331, 6638, 6696, 582, 6736], ["Christine & Tom", "Love the overall Shpping experience!", 814, 290, 803, 326, 6642, 6704, 1105, 6741], ["Sindy & Kitch", "Kitch is love food from the pup-hub", 1338, 243, 1302, 313, 6638, 6702, 1599, 6739]];

export default function SimplySouthernPups() {
  const [menu, setMenu] = useState(false);
  const [q, setQ] = useState("");
  const [sub, setSub] = useState(false);
  const pets = PETS.filter((p) => !q || p[0].toLowerCase().includes(q.toLowerCase()));
  return (
    <div className="ssp" id="top">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <div className="mob sticky top-0 z-40 flex items-center justify-between px-5 py-3" style={{ background: NAVY, color: "#fff" }}>
        <a href="#top" className="gi text-lg font-semibold">Simply Southern Pups</a>
        <button onClick={() => setMenu(!menu)} className="rounded-full bg-white px-4 py-1.5 text-sm font-semibold" style={{ color: NAVY }}>{menu ? "Close" : "Menu"}</button>
        {menu && <nav className="absolute left-4 right-4 top-full mt-2 grid gap-3 rounded-xl bg-white p-5 shadow-lg" style={{ color: NAVY }}>{[...NAV, ["Explore Breeds", "#breeds"], ["Available Puppies", "#puppies"]].map(([l, h]) => <a key={l} href={h} onClick={() => setMenu(false)}>{l}</a>)}</nav>}
      </div>

      <Sec id="hero" img="s-hero.jpg" alt="Woman hugging a golden retriever — Simply Southern Pups" bg="#fceed5">
        <div className="dsk">
          <p className="ab nwd" style={{ ...pos(245, 9), fontSize: fs(21, 10), fontWeight: 500, color: "#fff" }}>Upto 30% OFF - Limited Time <a href="#puppies" className="underline">Learn More</a></p>
          <a href="tel:8038306109" className="ab nwd" style={{ ...pos(876, 9), fontSize: fs(21, 10), fontWeight: 500, color: "#fff" }}>803-830-6109 (Call / Text)</a>
          <p className="ab nwd" style={{ ...pos(1323, 9), fontSize: fs(21, 10), fontWeight: 500, color: "#fff" }}>Pickup / Delivery</p>
          {NAV.map(([l, h, x]) => <a key={l} href={h} className="ab nwd" style={{ ...pos(x, 104), fontSize: fs(21, 10), fontWeight: 700, color: NAVY }}>{l}</a>)}
          <a href="#breeds" className="ab" style={{ ...pos(970, 106), fontSize: fs(21, 10), fontWeight: 700, color: DEEP }}>Menu</a>
          <input value={q} onChange={(e) => setQ(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter") document.getElementById("puppies")?.scrollIntoView({ behavior: "smooth" }); }} placeholder="Explore Breed" aria-label="Search breeds" className="ab bg-transparent outline-none" style={{ ...pos(1150, 98, 300), fontSize: fs(19, 10), color: INK, height: u(40) }} />
          <a href="#puppies" className="ab c nwd" style={{ ...pos(1486, 112, 260), fontSize: fs(21, 10), fontWeight: 700, color: "#fdfdfd" }}>Available Puppies</a>
        </div>
        <T as="h1" x={173} y={240} w={720} s={80} min={32} wt={700} c={DEEP} lh={1.2}>Get Your Family<br />A New Member</T>
        <T x={173} y={448} w={668} s={21} min={14} c="#242b33" lh={1.55}>At Simply Southern Pups strive to provide South Carolina&apos;s premier puppy adoption experience. We appreciate and celebrate the difference our puppies can make in the quality of one’s life.</T>
        <div>
          <a href="#guide" className="ab pill o gi" style={{ ...pos(211, 608), fontSize: fs(21, 14), fontWeight: 600 }}>View Intro</a>
          <a href="#breeds" className="ab pill n gi" style={{ ...pos(339, 608), fontSize: fs(21, 14), fontWeight: 600, color: NAVY }}><span className="lg:hidden" style={{ color: "#fff" }}>Explore Now</span></a>
        </div>
      </Sec>

      <Sec id="breeds" img="s-cats.jpg" alt="Puppy breed categories">
        <T as="h2" x={191} y={1007 - 926} w={700} s={53} min={26} wt={700} c={NAVY} nw lh={1.2}>Puppy Breed Catergories</T>
        <div className="grid grid-cols-2 gap-3 lg:block" style={{ marginTop: 12 }}>
          {CATS.map(([l, x], i) => (
            <div key={i} className="grp">
              <T as="h3" x={x} y={1519 - 926} w={290} s={27} min={14} wt={600} f="pp" c="#000" nw>{l}</T>
              <T x={x} y={1562 - 926} s={21} min={12} f="pp" c="#000">84 Puppies</T>
            </div>
          ))}
        </div>
      </Sec>

      <Sec id="puppies" img="s-pets.jpg" alt="Puppies available — Pomeranian, Poodle, Malamute and Corgi">
        <T x={173} y={1775 - 1700} s={21} min={13} wt={500} f="gi" c="#000">Whats New?</T>
        <T as="h2" x={173} y={1810 - 1700} w={600} s={32} min={20} wt={700} f="gi" c={NAVY} nw>Take A Look At Some Of Our Pets</T>
        <a href="#puppies" className="ab gi nwd" style={{ ...pos(1583, 1822 - 1700), fontSize: fs(19, 13), fontWeight: 600, color: NAVY }}>View More</a>
        {q && <p className="ab gi" style={{ ...pos(800, 1815 - 1700), fontSize: fs(19, 13), color: GREY }}>{pets.length} match{pets.length === 1 ? "" : "es"} for “{q}”</p>}
        <div className="grid grid-cols-2 gap-3 lg:block" style={{ marginTop: 14 }}>
          {PETS.map(([n, g, p, x, y, py], i) => (
            <div key={i} className="card grp" style={{ opacity: !q || pets.includes(PETS[i]) ? 1 : 0.25, transition: "opacity .3s" }}>
              <T as="h3" x={x} y={y - 1700} w={355} s={21} min={13} wt={700} f="gi" c={INK} lh={1.3}>{n}</T>
              <T x={x} y={2346 + (y - 2279) - 1700} w={355} s={16} min={11} f="gi" c={GREY} nw>Gene: {g} &nbsp;•&nbsp; Age: 02 months</T>
              <T x={x} y={py - 1700} w={355} s={19} min={12} wt={700} f="gi" c={INK}>{p}</T>
            </div>
          ))}
        </div>
      </Sec>

      <Sec id="certified" img="s-ofa.jpg" alt="Best of South Carolina nominee badge">
        <T as="h2" x={1096} y={3095 - 3000} w={541} s={47} min={22} wt={700} c={NAVY} right lh={1.2}>99% Of Breeding Parents OFA Certified</T>
        <T x={1096} y={3223 - 3000} w={541} s={16} min={13} c="#242b33" right lh={1.55}>OFA testing is an essential component of responsible dog breeding practices. It provides valuable insights into the orthopedic health of breeding dogs, allowing breeders to make informed decisions to improve the well-being of their individual dogs and the overall health of the breed. These tests contribute to the prevention and mitigation of hereditary conditions, promoting a healthier and more resilient canine population.</T>
      </Sec>

      <Sec id="guide" img="s-guide.jpg" alt="Pomeranian puppy running on grass">
        <T as="h2" x={199} y={3581 - 3480} w={1523} s={69} min={26} wt={700} c={NAVY} center lh={1.2}>Guide For Future Puppy Owners</T>
      </Sec>

      <Sec id="guarantee" img="s-guar.jpg" alt="Puppies with a guarantee badge">
        <T as="h2" x={293} y={4802 - 4450} w={519} s={53} min={24} wt={700} c={NAVY} nw lh={1.2}>Puppies With A</T>
        <T x={293} y={4870 - 4450} w={452} s={72} min={30} wt={800} c={NAVY} nw lh={1.1}>GUARANTEE</T>
        <T x={287} y={4968 - 4450} w={525} s={16} min={13} c="#242b33" lh={1.55}>The health of your new family member is our primary concern. We take all necessary precautions from vet inspection of our pups to their parents requirement to pass annual exams. If there’s something undiscoverable at 8 weeks of age that later comes up as hereditary or congenital, you’re covered. We stand behind our pups with up to a 10 Year guarantee.</T>
      </Sec>

      <Sec id="knowledge" img="s-know.jpg" alt="Pet knowledge articles">
        <T x={173} y={5289 - 5150} s={21} min={13} wt={500} f="gi" c="#000">You Already Know ?</T>
        <T as="h2" x={173} y={5324 - 5150} w={400} s={32} min={20} wt={700} f="gi" c={NAVY} nw>Useful Pet Knowledge</T>
        <a href="#knowledge" className="ab gi nwd" style={{ ...pos(1583, 5336 - 5150), fontSize: fs(19, 13), fontWeight: 600, color: NAVY }}>View More</a>
        <div className="grid gap-3 lg:block" style={{ marginTop: 14 }}>
          {POSTS.map(([t, d, x, cx, dy]) => (
            <article key={t} className="card grp">
              <span className="ab gi nwd" style={{ ...pos(cx, 5764 - 5150), fontSize: fs(13, 11), fontWeight: 600, color: "#fdfdfd", background: "#00a7e7", borderRadius: 99, padding: "0 6px", width: "fit-content" }}><span className="lg:bg-transparent">Pet Knowledge</span></span>
              <T as="h3" x={x} y={5801 - 5150} w={464} s={21} min={14} wt={700} f="gi" c={INK} lh={1.3}>{t}</T>
              <T x={x} y={dy - 5150} w={464} s={19} min={13} f="gi" c="#242b33" lh={1.3}>{d}</T>
            </article>
          ))}
        </div>
      </Sec>

      <Sec id="happy" img="s-happy.jpg" alt="Happy customers with their dogs">
        <T as="h2" x={287} y={6111 - 6104} w={322} s={37} min={20} wt={700} f="gi" c="#000" nw>Happy Customer</T>
        <div className="grid gap-3 lg:block" style={{ marginTop: 12 }}>
          {HAPPY.map(([n, qt, nx, nw2, qx, qw, ny, qy, rx, ry]) => (
            <div key={n} className="grp rounded-xl p-3 lg:rounded-none lg:p-0" style={{ background: NAVY }}>
              <T as="h3" x={nx} y={ny - 6104} w={nw2 + 20} s={37} min={18} wt={700} c="#f7dba7" nw>{n}</T>
              <T x={qx} y={qy - 6104} w={qw + 20} s={19} min={13} c="#fff" nw>{qt}</T>
              <T x={rx} y={ry - 6104} s={19} min={12} c="#fff" nw>4.2/5</T>
            </div>
          ))}
        </div>
      </Sec>

      <Sec id="explore" img="s-explore.jpg" alt="">
        <div className="text-center lg:text-left"><a href="#puppies" className="ab pill n c" style={{ ...pos(840, 7000 - 6950, 220), fontSize: fs(21, 14), color: "#fff", borderRadius: 4 }}>Explore More</a></div>
      </Sec>

      <Sec id="footer" img="s-foot.jpg" alt="Simply Southern Pups footer" bg="#fceed5">
        <T x={216} y={7258 - 7109} w={519} s={32} min={18} wt={700} c="#fdfdfd" lh={1.35}><span className="sub inline lg:inline-block" style={{ padding: 0 }}>Register Now So You Don&apos;t Miss Our Programs</span></T>
        <form onSubmit={(e) => { e.preventDefault(); setSub(true); }} className="ab items-center gap-3" style={{ ...pos(800, 7276 - 7109, 900), display: "flex" }}>
          <input type="email" required placeholder={sub ? "Thanks — you're on the list!" : "Enter your Email"} aria-label="Email" className="min-w-0 flex-1 rounded-lg border border-gray-300 bg-white px-3 py-2 outline-none lg:border-0 lg:bg-transparent" style={{ fontSize: fs(19, 13), color: INK }} />
          <button type="submit" className="sub rounded-lg px-4 py-2 text-white" style={{ fontSize: fs(21, 13), fontWeight: 500, minWidth: u(210) }}>Subcribe Now</button>
        </form>
        <div className="flex flex-wrap gap-4 lg:block" style={{ marginTop: 14 }}>
          {[["Home", "#top", 173], ["Category", "#breeds", 313], ["About", "#certified", 487], ["Contact", "#footer", 628]].map(([l, h, x]) => <a key={l} href={h} className="ab" style={{ ...pos(x, 7450 - 7109), fontSize: fs(21, 13), fontWeight: 500, color: INK }}>{l}</a>)}
        </div>
        <T x={173} y={7602 - 7109} s={19} min={12} c={GREY} nw>© 2022 Simply Southern Pups. All rights reserved.</T>
        <a href="#footer" className="ab" style={{ ...pos(1444, 7602 - 7109), fontSize: fs(19, 12), color: GREY }}>Terms of Service</a>
        <a href="#footer" className="ab" style={{ ...pos(1650, 7602 - 7109), fontSize: fs(19, 12), color: GREY }}>Privacy Policy</a>
      </Sec>
    </div>
  );
}
