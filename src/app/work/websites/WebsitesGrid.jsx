"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { ArrowUpRightIcon, LinkIcon, CheckIcon } from "@heroicons/react/24/outline";
import { industries, industryLabel } from "../data/industries";
import { img } from "../data/photos";

export default function WebsitesGrid({ cards }) {
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const active = params.get("industry") || "all";
  const [copied, setCopied] = useState(false);

  const counts = Object.fromEntries(industries.map((i) => [i.slug, cards.filter((c) => c.industry === i.slug).length]));
  const shown = active === "all" ? cards : cards.filter((c) => c.industry === active);

  const choose = (slug) => {
    const q = slug === "all" ? "" : `?industry=${slug}`;
    router.replace(`${pathname}${q}`, { scroll: false });
    setCopied(false);
  };
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
      <div className="sticky top-[76px] z-30 lg:top-[80px] -mx-5 border-b border-ink/10 bg-paper/95 px-5 py-4 backdrop-blur sm:-mx-8 sm:px-8 lg:-mx-12 lg:px-12">
        <div className="flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none]">
          {[{ slug: "all", label: "All industries" }, ...industries].map((i) => (
            <button
              key={i.slug}
              onClick={() => choose(i.slug)}
              className={`shrink-0 rounded-full px-4 py-2 text-sm font-semibold transition ${active === i.slug ? "bg-bolt text-white" : "bg-white text-ink/70 hover:text-ink"}`}
            >
              {i.label} <span className="opacity-60">{i.slug === "all" ? cards.length : counts[i.slug]}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-ink/60">Showing {shown.length} {active === "all" ? "websites" : `${industryLabel(active)} websites`}</p>
        <button onClick={copy} className="flex items-center gap-2 rounded-full border border-ink/15 bg-white px-4 py-2 text-sm font-semibold hover:border-brand-600">
          {copied ? <CheckIcon className="h-4 w-4 text-brand-600" /> : <LinkIcon className="h-4 w-4" />}
          {copied ? "Link copied" : "Copy link to this filter"}
        </button>
      </div>

      <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((c) => (
          <li key={c.slug} className="group overflow-hidden rounded-[24px] bg-white">
            <Link href={`/work/websites/${c.slug}`} className="block">
              <div className="relative h-56 overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={img(c.photo, 900)} alt={`${c.name} website`} loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-ink">{industryLabel(c.industry)}</span>
                <span className="absolute right-3 top-3 rounded-full bg-ink/70 px-3 py-1 text-xs font-medium text-white backdrop-blur">Concept</span>
                <p className="absolute bottom-4 left-4 right-4 text-2xl font-extrabold tracking-tight text-white">{c.name}</p>
                <span className="absolute bottom-0 left-0 h-1.5 w-full" style={{ background: c.accent }} />
              </div>
            </Link>
            <div className="flex items-center justify-between gap-3 p-5">
              <div className="min-w-0">
                <p className="truncate font-semibold">{c.type}</p>
                <p className="truncate text-sm text-ink/55">{c.city}</p>
              </div>
              <div className="flex shrink-0 gap-2">
                <Link href={`/work/websites/${c.slug}`} className="rounded-full border border-ink/15 px-3.5 py-2 text-xs font-semibold hover:border-brand-600">Case study</Link>
                <a href={`/demos/${c.slug}`} target="_blank" rel="noreferrer" className="flex items-center gap-1 rounded-full bg-bolt px-3.5 py-2 text-xs font-semibold text-white">Live <ArrowUpRightIcon className="h-3 w-3" /></a>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
