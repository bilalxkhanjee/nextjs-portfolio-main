import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRightIcon, ArrowLeftIcon, CheckIcon } from "@heroicons/react/24/outline";
import WorkHeader, { WorkFooter } from "../../WorkHeader";
import DeviceMockups from "./DeviceMockups";
import CaseDock from "./CaseDock";
import { sites, getSite } from "../../data/sites";
import { industryLabel } from "../../data/industries";
import { img } from "../../data/photos";

export function generateStaticParams() {
  return sites.map((s) => ({ slug: s.slug }));
}

export function generateMetadata({ params }) {
  const s = getSite(params.slug);
  if (!s) return {};
  return { title: `${s.name} website case study · Muhammad Bilal`, description: `Concept website for a ${s.type.toLowerCase()}: ${s.hero.title}` };
}

const fontName = (stack) => stack.split(",")[0].replace(/"/g, "").replace(" Variable", "");

export default function CaseStudy({ params }) {
  const s = getSite(params.slug);
  if (!s) notFound();
  const cs = s.caseStudy;
  const i = sites.findIndex((x) => x.slug === s.slug);
  const next = sites[(i + 1) % sites.length];
  const related = sites.filter((x) => x.industry === s.industry && x.slug !== s.slug).slice(0, 3);
  const palette = [["Background", s.theme.bg], ["Surface", s.theme.sf], ["Text", s.theme.ink], ["Muted", s.theme.mt], ["Accent", s.theme.ac]];

  return (
    <main className="min-h-screen bg-paper">
      <WorkHeader />
      <article>
        <section id="overview" className="mx-auto max-w-[1400px] scroll-mt-24 px-5 pt-10 sm:px-8 lg:px-12">
          <Link href={`/work/websites?industry=${s.industry}`} className="inline-flex items-center gap-2 text-sm font-medium text-ink/60 hover:text-ink">
            <ArrowLeftIcon className="h-4 w-4" /> {industryLabel(s.industry)} websites
          </Link>
          <div className="mt-6 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div>
              <div className="flex flex-wrap gap-2">
                <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold">{industryLabel(s.industry)}</span>
                <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold">{s.type}</span>
                <span className="rounded-full bg-ink px-3 py-1 text-xs font-semibold text-white">Concept project</span>
              </div>
              <h1 className="mt-5 text-5xl font-extrabold uppercase leading-[0.92] tracking-[-0.03em] sm:text-7xl">{s.name}</h1>
              <p className="mt-4 max-w-2xl text-lg text-ink/70">{s.hero.title} A website concept for a {s.type.toLowerCase()} in {s.city}.</p>
            </div>
            <div className="flex shrink-0 flex-wrap gap-3">
              <a href={`/demos/${s.slug}`} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-bolt px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-brand-700/20">
                View website <ArrowUpRightIcon className="h-4 w-4" />
              </a>
            </div>
          </div>
        </section>

        <section id="preview" className="mx-auto mt-12 max-w-[1400px] scroll-mt-24 px-3 sm:px-6 lg:px-12">
          <div className="rounded-[32px] px-4 pb-16 pt-10 sm:px-10" style={{ background: `linear-gradient(135deg, ${s.theme.ac}22, ${s.theme.bg})` }}>
            <DeviceMockups slug={s.slug} name={s.name} />
          </div>
          <p className="mt-3 text-center text-xs text-ink/50">Live preview of the site. Open it full screen with “View website”.</p>
        </section>

        <section id="details" className="mx-auto grid max-w-[1400px] scroll-mt-24 gap-10 px-5 py-16 sm:px-8 lg:grid-cols-3 lg:px-12">
          <dl className="grid content-start gap-6 rounded-[24px] bg-white p-7">
            {[["Client", `${s.name} (fictional)`], ["Industry", industryLabel(s.industry)], ["My role", cs.role], ["Tools", cs.tools.join(", ")], ["Year", "2026"]].map(([k, v]) => (
              <div key={k}><dt className="text-xs font-semibold uppercase tracking-[0.15em] text-ink/45">{k}</dt><dd className="mt-1 font-semibold">{v}</dd></div>
            ))}
          </dl>
          <div className="grid gap-10 lg:col-span-2">
            <div>
              <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-700">The challenge</h2>
              <p className="mt-3 text-2xl font-semibold leading-snug tracking-tight">{cs.challenge}</p>
            </div>
            <div>
              <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-700">The solution</h2>
              <p className="mt-3 text-lg leading-relaxed text-ink/75">{cs.solution}</p>
            </div>
            <div className="grid gap-6 sm:grid-cols-2">
              <div className="rounded-[24px] bg-white p-7">
                <h3 className="font-bold">What I built</h3>
                <ul className="mt-4 grid gap-2.5">
                  {cs.features.map((f) => <li key={f} className="flex items-start gap-2 text-sm"><CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" /> {f}</li>)}
                </ul>
              </div>
              <div className="rounded-[24px] bg-white p-7">
                <h3 className="font-bold">Sections</h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {cs.pages.map((p) => <span key={p} className="rounded-full bg-paper px-3 py-1.5 text-sm">{p}</span>)}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="design" className="mx-auto max-w-[1400px] scroll-mt-24 px-5 sm:px-8 lg:px-12">
          <div className="grid gap-6 rounded-[28px] bg-ink p-7 text-white sm:p-10 lg:grid-cols-[1fr_1.4fr]">
            <div>
              <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-300">Design system</h2>
              <p className="mt-4 text-4xl leading-none" style={{ fontFamily: s.theme.hf }}>{fontName(s.theme.hf)}</p>
              <p className="mt-2 text-sm text-white/60">Headings</p>
              <p className="mt-5 text-xl" style={{ fontFamily: s.theme.bf }}>{fontName(s.theme.bf)}</p>
              <p className="mt-1 text-sm text-white/60">Body text</p>
            </div>
            <div className="grid grid-cols-5 gap-2 sm:gap-3">
              {palette.map(([n, c]) => (
                <div key={n}>
                  <div className="aspect-[3/4] rounded-2xl ring-1 ring-white/15" style={{ background: c }} />
                  <p className="mt-2 text-xs font-semibold">{n}</p>
                  <p className="text-[11px] uppercase text-white/55">{c}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="gallery" className="mx-auto max-w-[1400px] scroll-mt-24 px-5 py-16 sm:px-8 lg:px-12">
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {s.photos.map((p, k) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img key={k} src={img(p, 700)} alt="" loading="lazy" className="h-48 w-full rounded-[20px] object-cover sm:h-64" />
            ))}
          </div>
          <p className="mt-3 text-xs text-ink/50">Photography used in the site, from Unsplash.</p>
        </section>

        {related.length > 0 && (
          <section className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
            <div className="flex items-end justify-between gap-4">
              <h2 className="text-3xl font-extrabold uppercase tracking-[-0.03em] sm:text-4xl">More {industryLabel(s.industry)}</h2>
              <Link href={`/work/websites/${next.slug}`} className="text-sm font-semibold text-brand-700">Next project →</Link>
            </div>
            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              {related.map((r) => (
                <Link key={r.slug} href={`/work/websites/${r.slug}`} className="group overflow-hidden rounded-[22px] bg-white">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={img(r.photos[0], 700)} alt="" loading="lazy" className="h-44 w-full object-cover transition duration-700 group-hover:scale-105" />
                  <div className="p-4"><p className="font-bold">{r.name}</p><p className="text-sm text-ink/55">{r.type}</p></div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </article>
      <div className="h-24" />
      <CaseDock slug={s.slug} next={{ slug: next.slug }} tabs={[["overview", "Overview"], ["preview", "Preview"], ["details", "Details"], ["design", "Font & Color"], ["gallery", "Photos"]]} />
      <WorkFooter />
    </main>
  );
}
