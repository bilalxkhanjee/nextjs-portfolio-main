"use client";
import Image from "next/image";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

// "How I work": dark-glass pill cards that stack as you scroll, over a moving wave (zyntersoft.com "how we build").
const steps = [
  ["01", "idea", "discovery", "A short call to understand your business, users and goals.", "/images/work/17.webp"],
  ["02", "clear", "planning", "Sitemap, user flows and a timeline you can hold me to.", "/images/work/23.webp"],
  ["03", "user-first", "design", "Wireframes, then polished UI in Figma, tested with real users.", "/images/work/32.webp"],
  ["04", "fast", "build", "Responsive Next.js or Webflow build, with automations wired in.", "/images/work/28.webp"],
  ["05", "tested", "launch", "QA on every device, launch, and support after go-live.", "/images/work/35.webp"],
];

function Card({ step, i, total, progress }) {
  const [n, a, b, text, img] = step;
  const start = i / total;
  const scale = useTransform(progress, [start, 1], [1, 1 - (total - i) * 0.035]);
  return (
    <div className="sticky" style={{ top: `calc(14vh + ${i * 22}px)` }}>
      <motion.article style={{ scale }} className="glass-ink sheen origin-top mb-[8vh] flex items-center gap-5 rounded-[999px] p-3 pl-8 text-white sm:gap-8 sm:pl-12 lg:p-4 lg:pl-14">
        <div className="min-w-0 flex-1 py-4">
          <p className="text-sm text-white/55">{n}</p>
          <h3 className="mt-1 text-[26px] leading-[1.05] sm:text-[34px]">
            <em className="font-serif text-[1.1em] font-normal">{a}</em>
            <br />
            <span className="font-medium tracking-[-0.02em]">{b}</span>
          </h3>
          <p className="mt-3 hidden max-w-xs text-sm text-white/65 sm:block">{text}</p>
        </div>
        <div className="relative h-28 w-36 shrink-0 overflow-hidden rounded-[999px] sm:h-40 sm:w-64 lg:h-48 lg:w-80">
          <Image src={img} alt="" fill sizes="320px" className="object-cover" />
        </div>
      </motion.article>
    </div>
  );
}

export default function ProcessSection() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const waveX = useTransform(scrollYProgress, [0, 1], ["0%", "-30%"]);
  return (
    <section ref={ref} id="process" className="relative overflow-clip mx-auto max-w-[1400px] px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
      {/* wave shape behind the glass */}
      <div className="pointer-events-none sticky top-[12vh] -z-0 h-0" aria-hidden="true">
        <motion.svg style={{ x: waveX }} viewBox="0 0 2400 600" className="absolute left-[-10%] top-0 h-[70vh] w-[170%] text-brand-200/70" fill="none">
          <path d="M0 300c150 0 150-250 300-250s150 500 300 500 150-500 300-500 150 500 300 500 150-500 300-500 150 500 300 500 150-500 300-500 150 250 300 250" stroke="currentColor" strokeWidth="140" strokeLinecap="round" />
        </motion.svg>
      </div>
      <div className="relative grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-[38vh]">
            <h2 className="text-5xl leading-[0.95] tracking-[-0.03em] sm:text-6xl lg:text-7xl">
              how
              <br />
              <em className="font-serif font-normal">I work</em>
            </h2>
            <div className="mt-8 hidden h-24 w-24 [perspective:600px] lg:block" aria-hidden="true">
              <svg viewBox="0 0 24 24" className="spin3d h-full w-full drop-shadow-[0_18px_30px_rgba(0,128,123,0.35)]"><defs><linearGradient id="pbolt" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#85BCB7" /><stop offset=".45" stopColor="#178C86" /><stop offset="1" stopColor="#024C4B" /></linearGradient></defs><path d="M14 1 4 14h7l-2 9 11-14h-7l1-8z" fill="url(#pbolt)" /></svg>
            </div>
            <p className="mt-5 max-w-xs text-ink/65">Five clear steps from first call to launch, so you always know what happens next.</p>
          </div>
        </div>
        <div className="lg:col-span-8">
          {steps.map((s, i) => <Card key={s[0]} step={s} i={i} total={steps.length} progress={scrollYProgress} />)}
        </div>
      </div>
    </section>
  );
}
