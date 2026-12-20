"use client";
import Image from "next/image";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRightIcon } from "@heroicons/react/24/outline";
import SiteNav from "./SiteNav";
import { contact } from "../data";
import { sites } from "../work/data/sites";
import { img } from "../work/data/photos";

const latest = sites[0];

const ease = [0.22, 1, 0.36, 1];

const HeroSection = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const portraitY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const nameY = useTransform(scrollYProgress, [0, 1], ["0%", "-35%"]);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0.2]);
  return (
    <section ref={ref} id="top" className="p-2 sm:p-3">
      <div className="bolt-panel grain relative flex min-h-[720px] flex-col overflow-hidden rounded-[28px] text-white lg:min-h-[calc(100vh-24px)] lg:max-h-[980px]">
        <SiteNav />
        <div className="h-16 lg:h-20" aria-hidden="true" />

        {/* Top row: intro + floating project card */}
        <div className="relative z-30 grid gap-6 px-5 pt-10 sm:px-8 lg:grid-cols-12 lg:px-10 lg:pt-14">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease }}
            className="lg:col-span-4"
          >
            <span className="glass inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-medium">
              <span className="h-2 w-2 rounded-full bg-white shadow-[0_0_0_4px_rgba(255,255,255,0.25)]" />
              Available for new projects
            </span>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/90 sm:text-base">
              I design and build clean, conversion-focused websites and apps for startups and
              growing brands.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              <a
                href="#work"
                className="rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-brand-800 transition hover:bg-brand-50"
              >
                See my work
              </a>
              <a
                href={contact.cv}
                target="_blank"
                rel="noreferrer"
                className="glass rounded-full px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-white/25"
              >
                Download CV
              </a>
            </div>
          </motion.div>

          <motion.a
            href={`/work/websites/${latest.slug}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25, ease }}
            className="glass sheen group hidden w-60 justify-self-end rounded-2xl p-2 lg:col-span-3 lg:col-start-10 lg:block"
          >
            <div className="relative h-36 overflow-hidden rounded-xl">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={img(latest.photos[0], 500)} alt={`${latest.name} website concept`} className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105" />
            </div>
            <div className="flex items-center justify-between px-1.5 pb-1 pt-2.5">
              <div>
                <p className="text-[11px] uppercase tracking-widest text-white/70">Latest work</p>
                <p className="text-sm font-semibold">{latest.name}</p>
              </div>
              <span className="grid h-8 w-8 place-items-center rounded-full bg-white text-brand-800">
                <ArrowUpRightIcon className="h-4 w-4" />
              </span>
            </div>
          </motion.a>
        </div>

        {/* Portrait */}
        <motion.div style={{ y: portraitY }} className="pointer-events-none absolute inset-0 z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.1, ease }}
          className="pointer-events-none absolute inset-x-0 bottom-0 z-10 mx-auto h-[52%] w-[min(100%,440px)] sm:h-[60%] sm:w-[560px] lg:left-[38%] lg:right-auto lg:mx-0 lg:h-[80%] lg:w-[760px]"
        >
          <Image
            src="/images/bilal-portrait.webp"
            alt="Muhammad Bilal"
            fill
            priority
            sizes="(min-width: 1024px) 760px, 560px"
            className="object-contain object-bottom drop-shadow-[0_30px_60px_rgba(1,29,28,0.45)]"
          />
        </motion.div>
        </motion.div>

        {/* Name */}
        <motion.div style={{ y: nameY, opacity: fade }} className="relative z-20 mt-auto px-4 pb-4 sm:px-8 lg:px-10 lg:pb-6">
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mb-2 text-xs font-medium uppercase tracking-[0.3em] text-white/85 sm:text-sm"
          >
            UI/UX Designer &amp; Developer
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.2, ease }}
            className="select-none text-[25vw] font-extrabold uppercase leading-[0.78] tracking-[-0.035em] text-white lg:text-[19vw] 2xl:text-[300px]"
          >
            Bilal
          </motion.h1>
        </motion.div>

        {/* Bottom-right founder card */}
        <motion.a
          href="#contact"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5, ease }}
          className="absolute bottom-6 right-6 z-30 hidden items-center gap-3 rounded-2xl glass sheen p-2.5 pr-3 transition hover:bg-white/20 md:flex lg:bottom-8 lg:right-10"
        >
          <span className="relative h-11 w-11 overflow-hidden rounded-xl">
            <Image src="/images/bilal-avatar.webp" alt="" fill sizes="44px" className="object-cover" />
          </span>
          <span className="pr-2">
            <span className="block text-sm font-semibold">Muhammad Bilal</span>
            <span className="block text-xs text-white/70">Founder, Zynter Soft</span>
          </span>
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-white text-brand-800">
            <ArrowUpRightIcon className="h-4 w-4" />
          </span>
        </motion.a>
      </div>
    </section>
  );
};

export default HeroSection;
