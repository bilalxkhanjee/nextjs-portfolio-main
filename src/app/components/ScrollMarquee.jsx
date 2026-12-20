"use client";
import { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";

// Two huge serif rows that slide in opposite directions as you scroll (zyntersoft.com "we build brands that grow").
const Row = ({ items, x }) => (
  <motion.div style={{ x }} className="flex w-max items-center gap-[4vw] whitespace-nowrap will-change-transform">
    {[...items, ...items, ...items].map(([a, b], i) => (
      <span key={i} className="flex items-center gap-[4vw]">
        <span className="font-serif text-[15vw] leading-[1.05] tracking-[-0.01em] text-ink sm:text-[11vw] lg:text-[8.5vw]">
          {a} <em className="bolt-text pr-[0.06em]">{b}</em>
        </span>
        <span className="text-[4vw] text-brand-600 lg:text-[2.5vw]" aria-hidden="true">✦</span>
      </span>
    ))}
  </motion.div>
);

export default function ScrollMarquee() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const p = useSpring(scrollYProgress, { stiffness: 80, damping: 25, mass: 0.4 });
  const x1 = useTransform(p, [0, 1], ["-5%", "-40%"]);
  const x2 = useTransform(p, [0, 1], ["-40%", "-5%"]);
  return (
    <section ref={ref} aria-label="I design products that grow" className="overflow-hidden py-14 lg:py-24">
      <Row x={x1} items={[["I design products", "that grow"]]} />
      <Row x={x2} items={[["get", "noticed"], ["get", "chosen"]]} />
    </section>
  );
}
