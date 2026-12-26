"use client";
import { useState } from "react";
import "@fontsource/bebas-neue/400.css";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/inter/700.css";

// Coded from "1920w light" (Martinez Cart Inc) in the Figma file. Photography, logo, texture, pills,
// divider lines, the outlined "coffee carts" marquee, brand badges and icons are the design itself
// captured with text hidden; every heading, paragraph, button label, link and contact detail is live code.
const A = (f) => `/live/martinez-cart/${f}`;
const u = (n) => `calc(${n} * var(--u))`;
const fs = (n, min) => `max(${min}px, calc(${n} * var(--u)))`;
const RED = "#9f000d";
const CSS = `
.mtz{--u:calc(min(100vw,1920px)/1920);font-family:'SF Pro Display',-apple-system,Inter,sans-serif;color:#fff;background:#1b1b1b;overflow-x:hidden}
.mtz .sec{position:relative}
.mtz .layer{padding:24px 20px 36px;background:#1b1b1b}
.mtz .ab{display:block}.mtz .ab+.ab{margin-top:12px}
.mtz .grp>.ab+.ab{margin-top:6px}
.mtz .bb{font-family:'Bebas Neue',sans-serif;font-weight:400;text-transform:uppercase;letter-spacing:.012em}
.mtz .btn{display:inline-block;padding:10px 22px;margin:14px 8px 0 0;background:${RED};color:#fff}
.mtz .btn.l{background:rgba(255,255,255,.7);color:${RED}}
@media(min-width:1024px){
  .mtz .layer{position:absolute;inset:0;padding:0;background:transparent}
  .mtz .ab{position:absolute;left:var(--x);top:var(--y);width:var(--w,auto);margin:0!important}
  .mtz .ab.c{text-align:center}
  .mtz .btn{padding:0;background:transparent!important;text-align:center}
  .mtz .mob{display:none!important}
}
@media(max-width:1023px){.mtz .dsk{display:none!important}.mtz .ab.c{text-align:center}}
`;
const pos = (x, y, w) => ({ "--x": u(x), "--y": u(y), ...(w ? { "--w": u(w) } : {}) });
function Sec({ id, img, alt, children }) {
  return <section id={id} className="sec"><img src={A(img)} alt={alt} className="block w-full" /><div className="layer">{children}</div></section>;
}
// Bebas display text
const B = ({ x, y, w, s, min = 24, c = "#fff", center, lh = 1, as: Tag = "p", children }) => (
  <Tag className={`ab bb ${center ? "c" : ""}`} style={{ ...pos(w && center ? x - w * 0.04 : x, y, w ? w * 1.08 : w), fontSize: fs(s, min), color: c, lineHeight: lh }}>{children}</Tag>
);
// SF/Inter text
const T = ({ x, y, w, s, min = 13, wt = 400, center, up, lh = 1.45, c = "#fff", children }) => (
  <p className={`ab ${center ? "c" : ""} ${up ? "uppercase" : ""}`} style={{ ...pos(x, y, w), fontSize: fs(s, min), fontWeight: wt, lineHeight: lh, color: c, letterSpacing: up ? ".06em" : ".01em" }}>{children}</p>
);
const Btn = ({ x, y, w, href = "#contact", light, children }) => (
  <a href={href} className={`ab bb btn ${light ? "l" : ""}`} style={{ ...pos(x, y - 2, w), fontSize: fs(22, 16), lineHeight: 1.2, color: light ? RED : "#fff" }}>{children}</a>
);
const NAV = [["Home", "#top", 177], ["About Us", "#about", 327], ["Services", "#services", 477], ["Projects", "#projects", 627], ["Products", "#inventory", 1126], ["Financing", "#contact", 1276], ["Contact us", "#contact", 1426], ["Build your Truck", "#contact", 1576]];
const STEPS = [["01", "Food Trailers for Sale", 191, "Where it all began — inspired by bold southern flavor traditions. Born from a love for soulful cooking, our story starts in a small family kitchen. Generations of southern spirit and spice live on in every blend we create."], ["02", "Build Your Own Truck", 736, "Every batch is blended with care, using time-honored methods and premium ingredients. We source only the finest herbs and spices to ensure unmatched quality. Each jar represents our dedication to excellence and flavor authenticity."], ["03", "Reparing", 1282, "We believe great seasoning should elevate every meal — simple, versatile, unforgettable. Our blends are designed to complement, not overpower, every ingredient. It’s not just about taste — it’s about creating memorable cooking moments."]];
const WHY = [["Years of Experience", 5843, "Benefit from our extensive industry experience. With years of expertise, we bring a wealth of knowledge to every project. Trust us to direct the intricacies of creating high-quality and functional mobile food truck that align with your idea."], ["Good Quality Trucks", 6001, "We take pride in delivering quality. Our food trucks, trailers, and carts are made with accuracy and attention to detail. Expect durable, efficient, and visually appealing mobile culinary solutions that lift your business and attract your customers."], ["Affordable Price", 6159, "Quality doesn't have to break the bank. Martinez Cart Inc offers competitive and affordable pricing without compromising on workmanship. Our goal is to make your food truck dreams a reality without stretching your budget. Choose us for cost-effective solutions without sacrificing quality or style."]];
const INV = [["Food Truck GST-G16HA", 184, "Introducing the Food Trailer GST-G16HA, a masterpiece from Martinez Cart Inc. Designed with precision and innovation, this trailer is a culinary marvel. Equipped with state-of-the-art features, it’s the perfect blend of functionality and style. Lift your food business with this sleek and efficient trailer that ensures a delightful experience for both chefs and customers alike."], ["Food Trailer GST-B26HB", 592, "Martinez Cart Inc presents the Food Trailer GST-B26HB – a game-changer in the world of mobile culinary ventures. This trailer redefines convenience and versatility, providing ample space for your culinary creations. From its ergonomic design to its durable build, the GST-B26HB is engineered to exceed expectations."], ["Food Trailer GST-C27IC", 1000, "Get the potential of your culinary ambitions with the Food Trailer GST-C27IC by Martinez Cart Inc. This trailer is a fusion of ingenuity and functionality, offering a dynamic space for your gastronomic creations. Its innovative design ensures an efficient workflow, making it a chef’s dream on wheels."], ["Food Trailer GST-D28JD", 1408, "Get on a culinary journey with the Food Trailer GST-D28JD from Martinez Cart Inc. This trailer is a masterpiece of design and engineering, created to cater to the unique needs of passionate food entrepreneurs. With its spacious interior and cutting-edge features, the GST-D28JD sets the stage for success."]];
const FNAV = [["Home", 344], ["About Us", 494], ["Services", 644], ["Projects", 794], ["Products", 944], ["Financing", 1094], ["Contactus", 1244], ["Built your Truck", 1394]];

export default function MartinezCart() {
  const [menu, setMenu] = useState(false);
  return (
    <div className="mtz" id="top">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <div className="mob sticky top-0 z-40 flex items-center justify-between px-5 py-3" style={{ background: "#111" }}>
        <a href="#top" className="bb text-2xl">Martinez Cart Inc</a>
        <button onClick={() => setMenu(!menu)} className="border border-white px-4 py-1.5 text-sm">{menu ? "Close" : "Menu"}</button>
        {menu && <nav className="absolute left-4 right-4 top-full mt-2 grid gap-3 p-5" style={{ background: RED }}>{NAV.map(([l, h]) => <a key={l} href={h} onClick={() => setMenu(false)}>{l}</a>)}</nav>}
      </div>

      <Sec id="hero" img="s-hero.jpg" alt="Hand-painted Martinez food truck">
        <div className="dsk">{NAV.map(([l, h, x]) => <a key={l} href={h} className="ab c uppercase hover:opacity-80" style={{ ...pos(x, 64, l.length > 12 ? 185 : 140), fontSize: fs(16, 11), fontWeight: 700, letterSpacing: ".06em", textAlign: "center" }}>{l}</a>)}</div>
        <T x={731} y={310} w={460} s={22} min={14} wt={700} center up>Welcome Martinez Cart Inc</T>
        <B as="h1" x={265} y={352} w={1391} s={100} min={40} lh={0.86} center>Martinez Cart Inc – Your Trusted<br />Source for Food Carts Near Me</B>
        <p className="ab c" style={{ ...pos(354, 529, 1214), fontSize: fs(16, 13), fontWeight: 700, lineHeight: 1.6, letterSpacing: ".03em", textTransform: "capitalize" }}>Martinez Cart Inc is your go-to basis for food carts near me, premium Martinez trailers, and high-quality food trailers and trucks. Whether you’re starting fresh or expanding, we offer the best solutions. Buy food trailers designed for durability and efficiency. Our Martinez trailers provide reliability and long-term performance. Looking for food carts near me? We have the perfect selection for you. Buy food trailers today and elevate your business. Trust Martinez trailers for excellence in food trailers and trucks. When searching for food carts near me, choose us for top-tier food trailers and trucks!</p>
        <div className="text-center lg:text-left">
          <Btn x={745} y={703} w={205} href="#services">Get Started</Btn>
          <Btn x={970} y={703} w={205} href="#about" light>HOw IT Works</Btn>
        </div>
      </Sec>

      <Sec id="services" img="s-steps.jpg" alt="We are offering coffee carts">
        <div className="grid gap-6 lg:block">
          {STEPS.map(([n, t, x, d]) => (
            <div key={n} className="grp border border-red-700 p-4 lg:border-0 lg:p-0">
              <B x={x} y={1331 - 1009} s={136} min={56}>{n}</B>
              <B as="h3" x={x} y={1459 - 1009} w={430} s={56} min={30}>{t}</B>
              <T x={x} y={1522 - 1009} w={417} s={19} min={14}>{d}</T>
            </div>
          ))}
        </div>
      </Sec>

      <Sec id="about" img="s-about.jpg" alt="Tacos El Villegas trailer built by Martinez Cart">
        <T x={1026} y={1961 - 1820} s={22} min={14} wt={700} up>About Us</T>
        <B as="h2" x={1026} y={2015 - 1820} w={690} s={80} min={36} lh={1.2}>Inspiring Your Culinary Entrepreneurial Spirit Since 2006</B>
        <T x={1026} y={2298 - 1820} w={690} s={19} min={14}>Martinez Cart Inc, a family-owned enterprise, emerged in 2006 in Los Angeles as a realization of a genuine dream. Over the years, our journey has seen its share of victories and challenges, yet we persevered with unwavering determination. Specializing in creating top-tier food trucks, trailers, and carts, our commitment goes beyond providing a service – we bring dreams to life on wheels. Inspiring the industry standard, we transform visions into mobile culinary experiences, embodying the spirit of innovation and culinary excellence.</T>
        <div className="flex gap-10 lg:block">
          <div className="grp"><B x={1059} y={2556 - 1820} w={120} s={75} min={40}>18+</B><T x={1026} y={2626 - 1820} w={220} s={16} min={11} up>Years Experience</T></div>
          <div className="grp"><B x={1232} y={2556 - 1820} w={190} s={75} min={40} center>100 +</B><T x={1232} y={2626 - 1820} w={260} s={16} min={11} up>Completed Projects</T></div>
        </div>
        <Btn x={1026} y={2710 - 1820} w={206} href="#projects" light>Read More</Btn>
      </Sec>

      <Sec id="svc-title" img="s-svc.jpg" alt="Our services">
        <T x={872} y={2895 - 2840} w={177} s={22} min={14} wt={700} center up>Our Services</T>
        <B as="h2" x={485} y={2944 - 2840} w={951} s={100} min={38} center>Traverse, Built, Encourage</B>
      </Sec>

      <Sec id="builds" img="s-grid.jpg" alt="Food trucks, trailers and carts we build">
        <T x={85} y={3350 - 3093} w={470} s={22} min={14} center>Upgrade your culinary journey with Martinez Cart Inc&apos;s Mobile Kitchens.</T>
        <div className="text-center lg:text-left"><Btn x={216} y={3449 - 3093} w={206} href="#inventory" light>View More</Btn></div>
        <div className="grid grid-cols-2 gap-3 lg:block" style={{ marginTop: 14 }}>
          <B x={769} y={3374 - 3093} w={382} s={100} min={30} center>Food Truck</B>
          <B x={1383} y={3374 - 3093} w={435} s={100} min={30} center>Food Trailer</B>
          <B x={220} y={4013 - 3093} w={199} s={100} min={30} center>Carts</B>
          <B x={754} y={3890 - 3093} w={412} s={100} min={30} lh={1.1} center>Health<br />Department<br />Expertise</B>
          <B x={1423} y={3946 - 3093} w={354} s={100} min={30} lh={1.1} center>Licenses &amp;<br />Permits</B>
        </div>
      </Sec>

      <Sec id="projects" img="s-proj.jpg" alt="Martinez Carts project gallery">
        <T x={167} y={4466 - 4375} s={22} min={14} wt={700} up>Our Projects</T>
        <B as="h2" x={167} y={4515 - 4375} w={700} s={100} min={38}>Martinez Carts inc</B>
        <Btn x={1524} y={4525 - 4375} w={206} href="#projects" light>All Projects</Btn>
      </Sec>

      <Sec id="why" img="s-why.jpg" alt="Why choose Martinez Cart Inc">
        <B as="h2" x={981} y={5522 - 5436} w={560} s={100} min={38}>Why Choose Us</B>
        <T x={981} y={5631 - 5436} w={530} s={20} min={14} wt={500}>At Martinez Cart Inc, we stand out as your premier choice for food trucks, trailers, and carts. Our commitment to excellence and customer satisfaction makes us the preferred partner for turning culinary dreams into mobile reality. Here’s why you should choose us:</T>
        {WHY.map(([t, y, d]) => (
          <div key={t} className="grp" style={{ marginTop: 14 }}>
            <T x={1021} y={y - 5436} w={527} s={20} min={15} wt={500}>{t}</T>
            <T x={981} y={y + 38 - 5436} w={567} s={16} min={13}>{d}</T>
          </div>
        ))}
      </Sec>

      <Sec id="intro" img="s-intro.jpg" alt="La Villa 805 food truck">
        <T x={868} y={6575 - 6397} w={186} s={22} min={14} wt={700} center up>Introduction</T>
        <B as="h2" x={481} y={6624 - 6397} w={960} s={100} min={38} lh={0.83} center>Build, Cook, Enjoy It&apos;s That Simple With Us</B>
        <T x={408} y={6819 - 6397} w={1105} s={22} min={14} center>We specialize in creating food trucks, trailers, and carts that describe mobile dining experiences. From sleek designs to functional layouts, each unit is created to upgrade your culinary idea.</T>
        <div className="text-center lg:text-left">
          <Btn x={745} y={6921 - 6397} w={205} href="#contact">Get Started</Btn>
          <Btn x={970} y={6921 - 6397} w={205} href="#contact" light>Contact Us</Btn>
        </div>
      </Sec>

      <Sec id="inventory" img="s-inv.jpg" alt="Inventory of food trucks and trailers">
        <T x={892} y={7242 - 7131} w={139} s={22} min={14} wt={700} center up>Inventory</T>
        <B as="h2" x={505} y={7291 - 7131} w={913} s={100} min={38} lh={0.86} center>We Use the Latest Build Technology</B>
        <div className="grid gap-5 sm:grid-cols-2 lg:block" style={{ marginTop: 14 }}>
          {INV.map(([t, x, d]) => (
            <div key={t} className="grp">
              <B as="h3" x={x} y={7739 - 7131} w={331} s={42} min={24}>{t}</B>
              <T x={x} y={7786 - 7131} w={331} s={14} min={13} lh={1.5}>{d}</T>
            </div>
          ))}
        </div>
      </Sec>

      <Sec id="reviews" img="s-rev.jpg" alt="Client reviews">
        <T x={906} y={8185 - 8086} w={108} s={22} min={14} wt={700} center up>Reviews</T>
        <B as="h2" x={357} y={8234 - 8086} w={1206} s={100} min={38} center>What Client Say About Our Service</B>
        <T x={408} y={8349 - 8086} w={1105} s={22} min={14} center>&quot;Excellent work by Martinez Cart Inc in designing and building my food truck. They effortlessly brought my ideas to life, and the detailing is remarkable. The functionality of the food truck they created has significantly boosted my business.&quot;</T>
        <B x={357} y={8463 - 8086} w={1206} s={37} min={22} center>JAmes anderson</B>
      </Sec>

      <Sec id="brands" img="s-brands.jpg" alt="Our brands">
        <B as="h2" x={28} y={9016 - 8956} w={1864} s={75} min={34} center>Our Brands</B>
      </Sec>

      <Sec id="contact" img="s-cta.jpg" alt="Contact Martinez Cart Inc">
        <B as="h2" x={475} y={9517 - 9338} w={970} s={100} min={38} lh={0.86} center>What are you waiting for? Contact us right now</B>
        <div className="text-center lg:text-left">
          <Btn x={745} y={9746 - 9338} w={205} href="tel:6264064153">Free Quote</Btn>
          <Btn x={970} y={9746 - 9338} w={205} href="mailto:Martinezfoodtruck@gmail.com" light>Contact Us</Btn>
        </div>
      </Sec>

      <Sec id="footer" img="s-foot.jpg" alt="Martinez Cart Inc footer">
        <div className="grid grid-cols-2 gap-4 lg:block">
          <div className="grp">
            {[["Facebook", 10110], ["Twitter (X)", 10196], ["Instagram", 10286]].map(([l, y]) => <a key={l} href="#top" className="ab hover:underline" style={{ ...pos(237, y - 9900), fontSize: fs(19, 14) }}>{l}</a>)}
          </div>
          <div className="grp">
            <a href="tel:6264064153" className="ab" style={{ ...pos(1488, 10105 - 9900), fontSize: fs(19, 14) }}>(626) 406-4153</a>
            <a href="mailto:Martinezfoodtruck@gmail.com" className="ab" style={{ ...pos(1488, 10192 - 9900), fontSize: fs(19, 13) }}>Martinezfoodtruck@gmail.com</a>
            <p className="ab" style={{ ...pos(1488, 10274 - 9900, 290), fontSize: fs(19, 14), lineHeight: 1 }}>2118 Lee AveSouth El Monte, CA 91733</p>
          </div>
        </div>
        <div className="flex flex-wrap gap-x-4 gap-y-2 lg:block" style={{ marginTop: 16 }}>
          {FNAV.map(([l, x]) => <a key={l} href="#top" className="ab c uppercase" style={{ ...pos(x, 10377 - 9900, l.length > 12 ? 182 : 140), fontSize: fs(16, 11), fontWeight: 700, letterSpacing: ".06em", margin: 0 }}>{l}</a>)}
        </div>
        <T x={640} y={10450 - 9900} w={640} s={18} min={12} wt={500} center>Copyright © 2025 MARTINEZ CART INC - All Rights Reserved.</T>
      </Sec>
    </div>
  );
}
