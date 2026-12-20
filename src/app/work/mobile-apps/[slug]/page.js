import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeftIcon, CheckIcon } from "@heroicons/react/24/outline";
import WorkHeader, { WorkFooter } from "../../WorkHeader";
import { Phone, HomeScreen, ListScreen, BookScreen } from "../PhoneScreens";
import { apps, getApp } from "../../data/apps";
import { industryLabel } from "../../data/industries";

export function generateStaticParams() {
  return apps.map((a) => ({ slug: a.slug }));
}
export function generateMetadata({ params }) {
  const a = getApp(params.slug);
  return a ? { title: `${a.name} app case study · Muhammad Bilal`, description: a.tagline } : {};
}

const fontName = (stack) => stack.split(",")[0].replace(/"/g, "").replace(" Variable", "");

export default function AppCase({ params }) {
  const a = getApp(params.slug);
  if (!a) notFound();
  const others = apps.filter((x) => x.slug !== a.slug).slice(0, 3);
  const screens = [
    ["Home", "The most important thing is first: the next booking, order or task, with shortcuts underneath.", HomeScreen],
    ["Browse", "Clear lists with prices or status on every row, so choosing takes seconds.", ListScreen],
    ["Book / checkout", "A focused final step with the summary always visible and one big button.", BookScreen],
  ];
  return (
    <main className="min-h-screen bg-paper">
      <WorkHeader />
      <article className="mx-auto max-w-[1400px] px-5 pt-10 sm:px-8 lg:px-12">
        <Link href={`/work/mobile-apps?industry=${a.industry}`} className="inline-flex items-center gap-2 text-sm font-medium text-ink/60 hover:text-ink"><ArrowLeftIcon className="h-4 w-4" /> Mobile apps</Link>
        <div className="mt-6 flex flex-wrap gap-2">
          <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold">{industryLabel(a.industry)}</span>
          <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold">{a.type}</span>
          <span className="rounded-full bg-ink px-3 py-1 text-xs font-semibold text-white">Concept project</span>
        </div>
        <h1 className="mt-5 text-5xl font-extrabold uppercase leading-[0.92] tracking-[-0.03em] sm:text-7xl">{a.name}</h1>
        <p className="mt-4 max-w-2xl text-lg text-ink/70">{a.tagline}</p>

        <section className="mt-10 overflow-hidden rounded-[32px] px-4 py-12" style={{ background: `linear-gradient(160deg, ${a.c.ac}40, ${a.c.bg} 70%)` }}>
          <div className="flex items-end justify-center gap-4 overflow-x-auto sm:gap-8">
            <div className="hidden translate-y-6 sm:block"><Phone><ListScreen a={a} /></Phone></div>
            <Phone><HomeScreen a={a} /></Phone>
            <div className="hidden translate-y-6 md:block"><Phone><BookScreen a={a} /></Phone></div>
          </div>
        </section>

        <section className="grid gap-6 py-14 lg:grid-cols-3">
          <dl className="grid content-start gap-6 rounded-[24px] bg-white p-7">
            {[["Product", `${a.name} (fictional)`], ["Platform", "iOS & Android"], ["My role", "UX research, UI design, prototype"], ["Tools", "Figma, FigJam"], ["Year", "2026"]].map(([k, v]) => (
              <div key={k}><dt className="text-xs font-semibold uppercase tracking-[0.15em] text-ink/45">{k}</dt><dd className="mt-1 font-semibold">{v}</dd></div>
            ))}
          </dl>
          <div className="grid gap-8 lg:col-span-2">
            <div><h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-700">The problem</h2><p className="mt-3 text-2xl font-semibold leading-snug tracking-tight">{a.problem}</p></div>
            <div><h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-700">Who it&apos;s for</h2><p className="mt-3 text-lg text-ink/75">{a.users}</p></div>
            <div className="rounded-[24px] bg-white p-7">
              <h3 className="font-bold">Key features</h3>
              <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">{a.features.map((f) => <li key={f} className="flex items-start gap-2 text-sm"><CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" /> {f}</li>)}</ul>
            </div>
          </div>
        </section>

        <section className="rounded-[28px] bg-white p-7 sm:p-10">
          <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-700">User flow</h2>
          <ol className="mt-6 flex flex-wrap items-center gap-3">
            {a.flow.map((s, i) => (
              <li key={s} className="flex items-center gap-3">
                {i > 0 && <span className="text-ink/30">→</span>}
                <span className="flex items-center gap-2 rounded-full border border-ink/10 px-4 py-2 text-sm font-semibold"><span className="grid h-6 w-6 place-items-center rounded-full text-xs text-white" style={{ background: a.c.ac }}>{i + 1}</span>{s}</span>
              </li>
            ))}
          </ol>
        </section>

        <section className="py-14">
          <h2 className="text-3xl font-extrabold uppercase tracking-[-0.03em] sm:text-4xl">Key screens</h2>
          <div className="mt-8 grid gap-8 md:grid-cols-3">
            {screens.map(([t, d, S]) => (
              <div key={t}>
                <div className="flex justify-center rounded-[28px] py-8" style={{ background: `${a.c.ac}1A` }}><Phone><S a={a} /></Phone></div>
                <h3 className="mt-4 font-bold">{t}</h3>
                <p className="mt-1 text-sm text-ink/60">{d}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="grid gap-6 rounded-[28px] bg-ink p-7 text-white sm:p-10 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-300">Design system</h2>
            <p className="mt-4 text-4xl" style={{ fontFamily: a.font }}>{fontName(a.font)}</p>
            <p className="mt-2 text-sm text-white/60">One typeface across the app, with weight doing the hierarchy.</p>
          </div>
          <div className="grid grid-cols-5 gap-2 sm:gap-3">
            {[["Background", a.c.bg], ["Surface", a.c.sf], ["Text", a.c.ink], ["Muted", a.c.mt], ["Accent", a.c.ac]].map(([n, col]) => (
              <div key={n}><div className="aspect-[3/4] rounded-2xl ring-1 ring-white/15" style={{ background: col }} /><p className="mt-2 text-xs font-semibold">{n}</p><p className="text-[11px] uppercase text-white/55">{col}</p></div>
            ))}
          </div>
        </section>

        <section className="pt-14">
          <h2 className="text-3xl font-extrabold uppercase tracking-[-0.03em]">More app case studies</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            {others.map((o) => (
              <Link key={o.slug} href={`/work/mobile-apps/${o.slug}`} className="rounded-[22px] bg-white p-5 transition hover:shadow-lg">
                <p className="font-bold">{o.name}</p><p className="text-sm text-ink/55">{o.type}</p>
              </Link>
            ))}
          </div>
        </section>
      </article>
      <WorkFooter />
    </main>
  );
}
