"use client";
import { useState } from "react";
import "@fontsource/dm-serif-display/400.css";
import "@fontsource/dm-sans/400.css";
import "@fontsource/dm-sans/500.css";
import "@fontsource/dm-sans/700.css";

// Coded from "Life is Hard: Marriage is Easy" in the Figma file. Book covers, gold rings, gradients,
// portraits, buttons and icons are the design captured with its text hidden; navigation, headings, book
// copy, author bio, features, stats, testimonial, newsletter strip and footer are live code.
const A = (f) => `/live/life-is-hard/${f}`;
const u = (n) => `calc(${n} * var(--u))`;
const fs = (n, min) => `max(${min}px, calc(${n} * var(--u)))`;
const INK = "#222222";
const CSS = `
.lih{--u:calc(min(100vw,1920px)/1920);font-family:'DM Sans',sans-serif;color:${INK};background:#fbf2dd;overflow-x:hidden}
.lih .sec{position:relative}
.lih .layer{padding:22px 20px 34px}
.lih .ab{display:block}.lih .ab+.ab{margin-top:10px}
.lih .grp>.ab+.ab{margin-top:6px}
.lih .sf{font-family:'DM Serif Display',serif;font-weight:400}
.lih .pill{display:inline-block;padding:12px 24px;border-radius:999px;background:#fff;font-weight:700;margin-top:12px}
.lih .pp p+p{margin-top:0}
@media(min-width:1024px){
  .lih .layer{position:absolute;inset:0;padding:0}
  .lih .ab{position:absolute;left:var(--x);top:var(--y);width:var(--w,auto);margin:0!important}
  .lih .ab.c{text-align:center}
  .lih .pill{background:transparent!important;padding:0;border-radius:0}
  .lih .mob{display:none!important}
}
@media(max-width:1023px){.lih .dsk{display:none!important}.lih .ab.c{text-align:center}.lih .gold{background:#e3b56f}.lih .dark{background:#d9a55a;color:#fff}}
`;
const pos = (x, y, w) => ({ "--x": u(x), "--y": u(y), ...(w ? { "--w": u(w) } : {}) });
function Sec({ id, img, alt, cls = "", children }) {
  return <section id={id} className={`sec ${cls}`}><img src={A(img)} alt={alt} className="block w-full" /><div className="layer">{children}</div></section>;
}
const T = ({ x, y, w, s, min = 13, wt = 400, c, center, lh = 1.5, as: Tag = "p", cls = "", children }) => (
  <Tag className={`ab ${center ? "c" : ""} ${cls}`} style={{ ...pos(x, y, w), fontSize: fs(s, min), fontWeight: wt, color: c, lineHeight: lh }}>{children}</Tag>
);
const H = ({ x, y, w, s = 67, min = 30, center, children, as = "h2", lh = 1.2 }) => <T as={as} x={x} y={y} w={w} s={s} min={min} center={center} lh={lh} cls="sf">{children}</T>;
const NAV = [["Home", "#top", 490, 700], ["About", "#about", 619], ["Author", "#author", 746], ["Preview", "#preview", 881], ["Contact", "#contact", 1024]];
const ABOUT = ["Through thought-provoking scenarios, personal stories, and biblical references, the author illustrates how spiritual alignment, emotional maturity, and faith-based decision-making can lead couples toward lasting happiness. The narrative addresses critical issues such as selfish mindsets, infidelity, and emotional disconnection while highlighting the transformative power of God's teachings.",
  "Ultimately, the book serves as both a spiritual guide and a relationship manual, encouraging couples to build their marriages on faith, mutual respect, and divine wisdom for a lifetime of partnership and purpose.",
  "Life is Hard: Marriage is Easy; explores the spiritual and practical dynamics of marriage through a Christian perspective, emphasizing that a God-centered marriage is designed to be harmonious and fulfilling. The book challenges common misconceptions that marriage is inherently difficult by introducing \"The Holy Trinity of Marriage\" — Truth, Choice, and Love — as the foundational principles for a successful marital bond.",
  "Through thought-provoking scenarios, personal stories, and biblical references, the author illustrates how spiritual alignment, emotional maturity, and faith-based decision-making can lead couples toward lasting happiness. The narrative addresses critical issues such as selfish mindsets, infidelity, and emotional disconnection while highlighting the transformative power of God's teachings.",
  "Ultimately, the book serves as both a spiritual guide and a relationship manual, encouraging couples to build their marriages on faith, mutual respect, and divine wisdom for a lifetime of partnership and purpose."];
const BIO = ["Kerry Michael St. Martin is an innovative, dynamic Man of God. He is considered an anomaly and enigma by current societal standards. His humility and unorthodox ministry bless everyone he encounters. His greatest ministry is to his family, where he is passionately faithful to his lovely wife of 22 years and a devout and loving father to his son and daughter.",
  "In addition to Kerry's joy of spreading the gospel of Jesus wherever he goes, Kerry is the creator, founder, and CEO of World One International, an emerging media technology corporation. Kerry is known for being an influential powerhouse of knowledge and wisdom in the technology industry and discipleship of Jesus. He is a Christ Ambassador who daily demonstrates the motto, \"If you have not read your bible, you just did when you encounter me.\" Kerry's passion for living his life with integrity, encouraging others, and his unique blend of reaching the heart of people and leading them to truth is where Kerry shines.",
  "Kerry is excited to share the message God gifted him with the world: to vitalize marriages and create kingdom families. \"It's time we walk in God's truth, not the world's.\""];
const FEATS = [["Buku ini cocok untuk seorang yang ingin memperdalam front-end development agar tidak hanya sekadar Bootstrap", 4397], ["Buku ini ditulis berdasarkan dari dokumentasi Tailwind CSS langsung, agar meminimalisir terjadinya miskonsepsi", 4504], ["Sangat ramah untuk back-end developer yang phobia terhadap CSS dan mudah dipahami bagi UI designer", 4611], ["Studi kasus membangun sebuah website responsive dengan Tailwind CSS tanpa ngoding CSS", 4717]];
const COLS = [["PRODUCTS", 980, ["Courses", "Books", "Freebies", "Classes"]], ["COMPANY", 1248, ["About Us", "Contact", "Privacy Policy", "Terms of Service", "Help"]], ["GET IN TOUCH", 1516, ["Twitter", "Facebook", "Dribbble"]]];

export default function LifeIsHard() {
  const [menu, setMenu] = useState(false);
  return (
    <div className="lih" id="top">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <div className="mob sticky top-0 z-40 flex items-center justify-between px-5 py-3" style={{ background: "#d89c55" }}>
        <a href="#top" className="sf text-lg text-white">Life is Hard</a>
        <button onClick={() => setMenu(!menu)} className="rounded-full bg-white px-4 py-1.5 text-sm font-bold">{menu ? "Close" : "Menu"}</button>
        {menu && <nav className="absolute left-4 right-4 top-full mt-2 grid gap-3 rounded-xl bg-white p-5 shadow-lg">{[...NAV, ["Download", "#news"]].map(([l, h]) => <a key={l} href={h} onClick={() => setMenu(false)}>{l}</a>)}</nav>}
      </div>

      <Sec id="hero" img="s-hero.jpg" alt="Life is Hard: Marriage is Easy book cover with gold rings" cls="gold">
        <div className="dsk">
          {NAV.map(([l, h, x, w]) => <a key={l} href={h} className="ab hover:underline" style={{ ...pos(x, 104), fontSize: fs(21, 12), fontWeight: w || 400 }}>{l}</a>)}
          <a href="#news" className="ab" style={{ ...pos(1590, 102), fontSize: fs(24, 13), fontWeight: 700, color: "#272d3e" }}>Download</a>
        </div>
        <H as="h1" x={173} y={344 - 18} w={780} s={100} min={38} lh={1.37}>Life is Hard:<br />Marriage is Easy</H>
        <T x={173} y={645} w={740} s={21} min={14} lh={2}>explores the spiritual and practical dynamics of marriage through a Christian perspective, emphasizing that a God-centered marriage is designed to be harmonious and fulfilling.  The book challenges common misconceptions that marriage is inherently difficult by introducing &quot;The Holy Trinity of Marriage&quot; — Truth, Choice, and Love — as the foundational principles for a successful marital bond.</T>
        <a href="#news" className="ab pill" style={{ ...pos(233, 1001), fontSize: fs(21, 14) }}>Purchase</a>
      </Sec>

      <Sec id="about" img="s-book.jpg" alt="About the book">
        <H x={560} y={1715 - 1650} w={800} center>About the Book:</H>
        <div className="ab pp" style={{ ...pos(175, 1831 - 1650, 1572), fontSize: fs(24, 14), lineHeight: 2.23 }}>{ABOUT.map((p, i) => <p key={i}>{p}</p>)}</div>
      </Sec>

      <Sec id="author" img="s-author.jpg" alt="Kerry Michael St. Martin" cls="gold">
        <H x={173} y={2944 - 2796} w={560}>About the Author:</H>
        <T as="h3" x={173} y={3594 - 2796} w={560} s={47} min={24} lh={1.2} cls="sf">Kerry Michael St. Martin</T>
        <div className="ab pp" style={{ ...pos(769, 2931 - 2796, 1031), fontSize: fs(24, 14), lineHeight: 2.2 }}>{BIO.map((p, i) => <p key={i}>{p}</p>)}</div>
      </Sec>

      <Sec id="features" img="s-feat.jpg" alt="Book features and stats">
        <H x={173} y={4098 - 3791} w={400}>Features:</H>
        <T x={173} y={4216 - 3791} w={767} s={24} min={14} c="#272d3e" lh={1.77}>&quot;Buku itu seperti cermin: kalau yang berkaca padanya adalah seorang yang bodoh, engkau tak bisa berharap yang terpantul adalah seorang yang jenius.&quot; - J.K Rowling</T>
        {FEATS.map(([t, y]) => <T key={y} x={240} y={y - 3791} w={700} s={21} min={14} c="#272d3e" lh={1.9}>{t}</T>)}
        <div className="flex justify-around lg:block" style={{ marginTop: 16 }}>
          {[["19", "Awards", 1051, 1037], ["253", "Pruchases", 1332, 1321], ["60", "Lorem", 1631, 1631]].map(([n, l, nx, lx]) => (
            <div key={l} className="grp text-center">
              <T x={nx} y={4741 - 3791} s={40} min={24} wt={700} lh={1.2}>{n}</T>
              <T x={lx} y={4794 - 3791} s={19} min={12}>{l}</T>
            </div>
          ))}
        </div>
      </Sec>

      <Sec id="preview" img="s-horizon.jpg" alt="Book page previews">
        <H x={700} y={5138 - 5000} w={520} center>On the Horzion:</H>
        <T x={575} y={5256 - 5000} w={769} s={24} min={14} c="#272d3e" center lh={1.7}>Klik pada gambar halaman di sebelah kanan buku untuk melihat lebih detail halaman buku tersebut dan membaca isinya.</T>
        <T x={173} y={6214 - 5000} w={1281} s={32} min={17} wt={700} c="#272d3e" lh={1.3}>Life is Hard - Marriage is Easy Podcast Overview of the Book Deeper dive into the interested topics of the Book Guests&apos; Question and Answer Section</T>
      </Sec>

      <Sec id="testimonials" img="s-testi.jpg" alt="Reader testimonial" cls="gold">
        <T x={306} y={7391 - 6400} s={27} min={16} wt={700} cls="uppercase">Jon Doe</T>
        <a href="mailto:jondoe123@gmail.com" className="ab" style={{ ...pos(306, 7428 - 6400), fontSize: fs(21, 13) }}>jondoe123@gmail.com</a>
        <H x={981} y={6899 - 6400} w={700}>Testemonials:</H>
        <T x={981} y={7016 - 6400} w={764} s={21} min={14} lh={2.05}>“Halo, saya Nauval. Mungkin nama ini terdengar asing di telinga kamu. Namun, kedepannya saya berharap nama ini tidak lagi terdengar asing di telinga kamu sebagai orang yang rajin berbagi hal-hal baik untuk masyarakat, khususnya dalam ilmu komputer. Saya seorang web developer yang masuk kategori apa-aja-dikerjain-selagi-ada-manfaat-nya. Meski begitu, saya lebih senang fokus di front-end development, karena --menurut saya-- ini lebih sederhana saja. Di front-end development pada dasarnya hanya perlu menguasai tiga bahasa: HTML, CSS, dan JavaScript. Sudah jelas ini sederhana, yang bikin ribet itu kamu sendiri, sudah tau kamu cocoknya pake jQuery, malah maksa pake React.”</T>
      </Sec>

      <Sec id="news" img="s-news.jpg" alt="Newspaper and purchase">
        <H x={660} y={7988 - 7850} w={600} center>Newspaper:</H>
        <T x={709} y={8106 - 7850} w={500} s={24} min={14} c="#272d3e" center lh={1.7}>Otak Kita butuh asupan nutrisi juga, tidak hanya perut saja.</T>
        <div className="text-center lg:text-left"><a href="#contact" className="ab pill" style={{ ...pos(992, 8278 - 7850), fontSize: fs(21, 14), background: "#e3b56f" }}>Beli Sekarang</a></div>
      </Sec>

      <Sec id="contact" img="s-foot.jpg" alt="Footer" cls="dark">
        <T x={172} y={8624 - 8500} w={700} s={35} min={20} wt={500} c="#fff" lh={1.3}>Sudah siap meningkatkan skill kamu?</T>
        <T x={172} y={8696 - 8500} w={767} s={24} min={14} wt={500} c="#fff">Mulai belajar hari ini di Multinity, atau dapatkan jawaban atas<br />pertanyaan kamu di halaman bantuan.</T>
        <div className="flex gap-3 lg:block" style={{ marginTop: 12 }}>
          <a href="#contact" className="ab pill" style={{ ...pos(1262, 8689 - 8500), fontSize: fs(21, 14), color: "#f4f7ff", background: INK, margin: 0 }}>Pusat Bantuan</a>
          <a href="#contact" className="ab pill" style={{ ...pos(1573, 8689 - 8500), fontSize: fs(21, 14), margin: 0 }}>Mendaftar</a>
        </div>
        <T x={172} y={9004 - 8500} s={24} min={16} wt={700} c="#fff">The Malaka</T>
        <T x={172} y={9055 - 8500} w={767} s={21} min={14} c="#fff">Malaka adalah situs penyedia kursus ilmu komputer berbahasa Indonesia, mulai dari pengembangan hingga desain grafis.</T>
        <div className="grid grid-cols-3 gap-4 lg:block" style={{ marginTop: 16 }}>
          {COLS.map(([h, x, items]) => (
            <div key={h} className="grp">
              <T x={x} y={8917 - 8500} s={19} min={12} wt={700} c="#fff">{h}</T>
              {items.map((l, i) => <a key={l} href="#top" className="ab text-white/75 hover:underline" style={{ ...pos(x, 8968 + i * 48.6 - 8500), fontSize: fs(21, 13) }}>{l}</a>)}
            </div>
          ))}
        </div>
        <T x={785} y={9335 - 8500} w={349} s={16} min={11} wt={700} c="rgba(255,255,255,.45)" center>COPYRIGHT © 2022 — DESIGN NAUVAL</T>
      </Sec>
    </div>
  );
}
