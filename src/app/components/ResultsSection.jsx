import Image from "next/image";
import { ArrowUpRightIcon } from "@heroicons/react/24/outline";
import Reveal from "./Reveal";
import { services } from "../data";

const ResultsSection = () => {
  return (
    <section id="services" className="mx-auto max-w-[1400px] px-5 pb-16 sm:px-8 lg:px-12 lg:pb-24">
      <div className="grid gap-4 lg:grid-cols-12">
        {/* Heading + stats */}
        <Reveal className="flex flex-col justify-between rounded-[28px] bg-white p-7 sm:p-10 lg:col-span-5 lg:row-span-2">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-700">✦ What I do</p>
            <h2 className="mt-5 text-4xl font-extrabold uppercase leading-[0.95] tracking-[-0.03em] sm:text-5xl">
              Focused on <span className="bolt-text">design</span> that delivers results
            </h2>
          </div>
          <div className="mt-10 grid grid-cols-2 gap-4">
            <div className="rounded-2xl bg-paper p-5">
              <p className="text-4xl font-extrabold tracking-tight">4+</p>
              <p className="mt-1 text-sm text-ink/60">Years designing products</p>
            </div>
            <div className="rounded-2xl bg-paper p-5">
              <p className="text-4xl font-extrabold tracking-tight">18</p>
              <p className="mt-1 text-sm text-ink/60">Projects in this portfolio</p>
            </div>
          </div>
        </Reveal>

        {/* Services card on the bolt gradient */}
        <Reveal delay={0.05} className="bolt-panel grain relative overflow-hidden rounded-[28px] p-7 text-white sm:p-10 lg:col-span-4">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/80">Services</p>
          <ul className="mt-5 divide-y divide-white/20">
            {services.map((s) => (
              <li key={s} className="flex items-center justify-between py-3 text-lg font-semibold">
                {s}
                <ArrowUpRightIcon className="h-4 w-4 opacity-70" />
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.1} className="relative min-h-[260px] overflow-hidden rounded-[28px] lg:col-span-3">
          <Image src="/images/work/19.webp" alt="Homestead Connect app design" fill sizes="(min-width:1024px) 25vw, 100vw" className="object-cover" />
        </Reveal>

        <Reveal delay={0.1} className="relative min-h-[260px] overflow-hidden rounded-[28px] lg:col-span-4">
          <Image src="/images/work/28.webp" alt="AT Care healthcare app design" fill sizes="(min-width:1024px) 33vw, 100vw" className="object-cover" />
        </Reveal>

        <Reveal delay={0.15} className="flex flex-col justify-between rounded-[28px] bg-ink p-7 text-white lg:col-span-3">
          <p className="font-serif text-3xl italic leading-tight text-brand-200">
            &ldquo;Good design is invisible. It just works.&rdquo;
          </p>
          <a href="#work" className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-brand-300">
            Browse my work <ArrowUpRightIcon className="h-4 w-4" />
          </a>
        </Reveal>
      </div>
    </section>
  );
};

export default ResultsSection;
