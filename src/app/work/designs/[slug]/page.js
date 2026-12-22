import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeftIcon, ArrowUpRightIcon } from "@heroicons/react/24/outline";
import WorkHeader, { WorkFooter } from "../../WorkHeader";
import CaseDock from "../../websites/[slug]/CaseDock";
import DesignCard from "../DesignCard";
import { designs, getDesign } from "../../data/designs";

export function generateStaticParams() {
  return designs.map((d) => ({ slug: d.slug }));
}

export function generateMetadata({ params }) {
  const d = getDesign(params.slug);
  if (!d) return {};
  return { title: `${d.name} website design · Muhammad Bilal`, description: `${d.name}: ${d.tag.toLowerCase()} website designed in Figma by Muhammad Bilal.` };
}

export default function DesignPage({ params }) {
  const d = getDesign(params.slug);
  if (!d) notFound();
  const i = designs.findIndex((x) => x.slug === d.slug);
  const next = designs[(i + 1) % designs.length];
  const more = [1, 2, 3].map((k) => designs[(i + k * 7) % designs.length]).filter((x) => x.slug !== d.slug);
  const screens = Math.max(1, Math.round(d.h / 480));

  return (
    <main className="min-h-screen bg-paper">
      <WorkHeader />
      <article>
        <section id="overview" className="mx-auto max-w-[1400px] scroll-mt-24 px-5 pt-10 sm:px-8 lg:px-12">
          <Link href="/work/websites#designs" className="inline-flex items-center gap-2 text-sm font-medium text-ink/60 hover:text-ink">
            <ArrowLeftIcon className="h-4 w-4" /> All website designs
          </Link>
          <div className="mt-6 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div>
              <div className="flex flex-wrap gap-2">
                <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold">{d.tag}</span>
                <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold">Figma</span>
                <span className="rounded-full bg-ink px-3 py-1 text-xs font-semibold text-white">Client design</span>
              </div>
              <h1 className="mt-5 text-5xl font-extrabold uppercase leading-[0.92] tracking-[-0.03em] sm:text-7xl">{d.name}</h1>
              <p className="mt-4 max-w-2xl text-lg text-ink/70">Full desktop homepage designed in Figma: layout, type, imagery and every section from header to footer.</p>
            </div>
            <a href={d.live || d.src} target="_blank" rel="noreferrer" className="inline-flex shrink-0 items-center gap-2 self-start rounded-full bg-bolt px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-brand-700/20 lg:self-auto">
              {d.live ? "Visit live site" : "Open full page"} <ArrowUpRightIcon className="h-4 w-4" />
            </a>
          </div>
          <dl className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {[["Type", d.tag], ["Tool", "Figma"], ["Canvas", "1920px desktop"], ["Length", `${screens} screens`]].map(([k, v]) => (
              <div key={k} className="rounded-[18px] bg-white p-4">
                <dt className="text-xs font-semibold uppercase tracking-[0.15em] text-ink/50">{k}</dt>
                <dd className="mt-1 text-base font-bold">{v}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section id="design" className="mx-auto mt-10 max-w-[1400px] scroll-mt-24 px-3 sm:px-6 lg:px-12">
          <div className="rounded-[32px] bg-[#E9ECEF] px-3 pb-10 pt-8 sm:px-10 sm:pt-12">
            <div className="mx-auto max-w-[1100px] overflow-hidden rounded-[14px] bg-white shadow-[0_40px_90px_-30px_rgba(0,0,0,.45)] ring-1 ring-black/5">
              <div className="flex h-9 items-center gap-2 border-b border-black/5 bg-[#F6F7F8] px-4">
                <span className="h-3 w-3 rounded-full bg-[#FF5F57]" /><span className="h-3 w-3 rounded-full bg-[#FEBC2E]" /><span className="h-3 w-3 rounded-full bg-[#28C840]" />
                <span className="mx-auto hidden h-5 w-72 items-center justify-center rounded-md bg-black/[.05] text-[11px] text-ink/50 sm:flex">{d.slug.replace(/-/g, "")}.com</span>
              </div>
              <img src={d.src} alt={`${d.name} full website design`} width={768} height={d.h} className="block h-auto w-full" />
            </div>
          </div>
        </section>

        <section id="more" className="mx-auto mt-20 max-w-[1400px] scroll-mt-24 px-5 sm:px-8 lg:px-12">
          <div className="flex items-end justify-between gap-4">
            <h2 className="text-3xl font-extrabold uppercase tracking-[-0.02em] sm:text-4xl">More designs</h2>
            <Link href={`/work/designs/${next.slug}`} className="text-sm font-semibold text-brand-700">Next: {next.name} →</Link>
          </div>
          <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {more.map((x) => <DesignCard key={x.slug} d={x} />)}
          </ul>
        </section>
      </article>
      <div className="h-24" />
      <CaseDock slug={d.slug} base="/work/designs" next={{ slug: next.slug }} visit={d.live || d.src} visitLabel={d.live ? "Visit Site" : "Full page"} tabs={[["overview", "Overview"], ["design", "Design"], ["more", "More work"]]} />
      <WorkFooter />
    </main>
  );
}
