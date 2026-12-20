import Image from "next/image";
import { AcademicCapIcon, CheckBadgeIcon } from "@heroicons/react/24/outline";
import Reveal from "./Reveal";
import { contact } from "../data";

const Sparkle = ({ className = "" }) => (
  <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
    <path
      d="M24 2v44M2 24h44M8.4 8.4l31.2 31.2M39.6 8.4 8.4 39.6"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
    />
  </svg>
);

const ImpactSection = () => {
  return (
    <section id="about" className="mx-auto max-w-[1400px] px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
      <div className="grid items-end gap-10 lg:grid-cols-12">
        <Reveal className="lg:col-span-7">
          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-brand-700">
            ✦ About me
          </p>
          <h2 className="text-5xl font-extrabold uppercase leading-[0.92] tracking-[-0.03em] sm:text-6xl lg:text-[88px]">
            My impact
            <br />
            through <span className="bolt-text">user</span>
            <br />
            <span className="bolt-text">experience</span>
          </h2>
        </Reveal>

        <Reveal delay={0.1} className="flex items-end gap-6 lg:col-span-5 lg:justify-end">
          <Sparkle className="mb-4 hidden h-12 w-12 shrink-0 text-brand-600 sm:block" />
          <div className="relative h-56 w-full max-w-[300px] overflow-hidden rounded-3xl sm:h-64">
            <Image
              src="/images/work/14.webp"
              alt="Freelancing platform app design"
              fill
              sizes="300px"
              className="object-cover"
            />
            <span className="absolute bottom-3 left-3 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-brand-800">
              Freelancing Platform — Mobile app
            </span>
          </div>
        </Reveal>
      </div>

      <div className="mt-14 grid gap-10 border-t border-ink/10 pt-10 lg:grid-cols-12">
        <Reveal className="lg:col-span-6">
          <p className="text-lg leading-relaxed text-ink/80 sm:text-xl">
            I&apos;m Muhammad Bilal, a UI/UX designer and developer from Karachi with 4+ years of
            experience. I turn ideas into intuitive, good-looking products, from the first
            wireframe to the live build. I also run{" "}
            <a href={contact.agency} target="_blank" rel="noreferrer" className="font-semibold text-brand-700 underline decoration-brand-300 underline-offset-4">
              Zynter Soft
            </a>
            , where I design, develop and automate for clients worldwide.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#contact" className="rounded-full bg-bolt px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-brand-700/20 transition hover:brightness-110">
              Hire me
            </a>
            <a href={contact.cv} target="_blank" rel="noreferrer" className="rounded-full border border-ink/15 px-6 py-3 text-sm font-semibold transition hover:border-brand-600 hover:text-brand-700">
              Download CV
            </a>
          </div>
        </Reveal>

        <Reveal delay={0.1} className="grid gap-4 sm:grid-cols-2 lg:col-span-6">
          <div className="rounded-3xl bg-white p-6">
            <AcademicCapIcon className="h-7 w-7 text-brand-600" />
            <p className="mt-4 font-semibold">BS Computer Science</p>
            <p className="mt-1 text-sm text-ink/60">Sindh Madressatul Islam University · 2020–2024</p>
          </div>
          <div className="rounded-3xl bg-white p-6">
            <CheckBadgeIcon className="h-7 w-7 text-brand-600" />
            <p className="mt-4 font-semibold">Graphic Designer</p>
            <p className="mt-1 text-sm text-ink/60">Saylani Welfare Trust · 2020</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default ImpactSection;
