"use client";
import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowsPointingOutIcon, ArrowUpRightIcon } from "@heroicons/react/24/outline";
import ImageModal from "./ImageModel";
import Reveal from "./Reveal";
import Link from "next/link";
import { projects } from "../data";
import { sites } from "../work/data/sites";
import { img } from "../work/data/photos";
import { industryLabel } from "../work/data/industries";

// Featured website concepts: the first site from six different industries.
const featured = ["healthcare", "restaurants", "beauty", "real-estate", "home-services", "tech", "fitness"]
  .map((ind) => sites.find((x) => x.industry === ind))
  .filter(Boolean)
  .map((x) => ({ id: x.slug, title: x.name, description: `${x.type} website concept · ${industryLabel(x.industry)}`, photo: img(x.photos[0], 900), href: `/work/websites/${x.slug}`, tag: "Website" }));
const apps = projects.map((p) => ({ ...p, tag: "Mobile app" }));
const filters = ["All", "Website", "Mobile app"];

const ProjectsSection = ({ only }) => {
  const [tag, setTag] = useState(only || "All");
  const [open, setOpen] = useState(null);
  const all = only === "Mobile app" ? apps : [...featured.slice(0, 3), ...apps.slice(0, 3), ...featured.slice(3, 6), ...apps.slice(3), ...featured.slice(6)];
  const shown = all.filter((p) => tag === "All" || p.tag === tag);

  return (
    <section id="work" className="px-2 sm:px-3">
      <div className="rounded-[28px] bg-ink px-5 py-16 text-white sm:px-8 lg:px-12 lg:py-24">
        <div className="mx-auto max-w-[1400px]">
          <Reveal className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-300">✦ Portfolio</p>
              <h2 className="mt-5 text-5xl font-extrabold uppercase leading-[0.92] tracking-[-0.03em] sm:text-6xl lg:text-[80px]">
                Selected <span className="bolt-text">work</span>
              </h2>
            </div>
            {!only && <div className="flex gap-1 self-start rounded-full bg-white/5 p-1 ring-1 ring-white/10 md:self-auto">
              {filters.map((f) => (
                <button
                  key={f}
                  onClick={() => setTag(f)}
                  className={`rounded-full px-5 py-2 text-sm font-semibold transition ${
                    tag === f ? "bg-bolt text-white" : "text-white/60 hover:text-white"
                  }`}
                >
                  {f === "All" ? f : `${f}s`}
                </button>
              ))}
            </div>}
          </Reveal>

          <motion.ul layout className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {shown.map((p) => (
                <motion.li
                  layout
                  key={p.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.35 }}
                >
                  {(() => {
                    const inner = (
                      <>
                        <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-white/5">
                          {p.photo ? (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img src={p.photo} alt={`${p.title} website concept`} loading="lazy" className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-[1.04]" />
                          ) : (
                            <Image src={p.image} alt={`${p.title} app design`} fill sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw" className="object-cover transition duration-700 group-hover:scale-[1.04]" />
                          )}
                          <span className="absolute inset-0 bg-brand-900/0 transition group-hover:bg-brand-900/40" />
                          <span className="absolute right-3 top-3 grid h-10 w-10 place-items-center rounded-full bg-white text-brand-800 opacity-0 transition group-hover:opacity-100">
                            {p.href ? <ArrowUpRightIcon className="h-4 w-4" /> : <ArrowsPointingOutIcon className="h-4 w-4" />}
                          </span>
                          <span className="absolute left-3 top-3 rounded-full bg-ink/70 px-3 py-1 text-xs font-medium backdrop-blur">{p.tag}</span>
                        </div>
                        <h3 className="mt-4 text-lg font-semibold">{p.title}</h3>
                        <p className="mt-1 text-sm text-white/55">{p.description}</p>
                      </>
                    );
                    return p.href ? (
                      <Link href={p.href} className="group block">{inner}</Link>
                    ) : (
                      <button onClick={() => setOpen(p)} className="group block w-full text-left" aria-label={`Open ${p.title}`}>{inner}</button>
                    );
                  })()}
                </motion.li>
              ))}
            </AnimatePresence>
          </motion.ul>
          <div className="mt-14 flex justify-center">
            {!only && <a href="/work" className="rounded-full bg-bolt px-7 py-3.5 text-sm font-semibold text-white">Explore all work by service &amp; industry →</a>}
          </div>
        </div>
      </div>
      <ImageModal isOpen={!!open} closeModal={() => setOpen(null)} project={open} />
    </section>
  );
};

export default ProjectsSection;
