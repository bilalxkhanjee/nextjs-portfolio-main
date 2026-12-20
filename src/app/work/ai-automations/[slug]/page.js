import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeftIcon } from "@heroicons/react/24/outline";
import WorkHeader, { WorkFooter } from "../../WorkHeader";
import FlowDiagram, { MiniFlow } from "../FlowDiagram";
import JsonPanel from "./JsonPanel";
import { automations, getAutomation } from "../../data/automations";
import { toN8n, flow, appsUsed, NODES } from "../../data/n8n";
import { industryLabel } from "../../data/industries";

export function generateStaticParams() {
  return automations.map((a) => ({ slug: a.slug }));
}

export function generateMetadata({ params }) {
  const a = getAutomation(params.slug);
  if (!a) return {};
  return { title: `${a.title} · n8n automation by Muhammad Bilal`, description: a.summary };
}

const label = (ind) => (ind === "tech" ? "SaaS & General" : industryLabel(ind));

export default function AutomationPage({ params }) {
  const a = getAutomation(params.slug);
  if (!a) notFound();
  const f = flow(a);
  const json = JSON.stringify(toN8n(a), null, 2);
  const apps = appsUsed(a);
  const related = automations.filter((x) => x.industry === a.industry && x.slug !== a.slug).slice(0, 3);
  const steps = [...f.main, ...(f.cond ? [{ kind: "if", label: `Checks: ${f.cond}` }] : []), ...f.branch.yes.map((s) => ({ ...s, label: `If yes: ${s.label}` })), ...f.branch.no.map((s) => ({ ...s, label: `If no: ${s.label}` }))];

  return (
    <main className="min-h-screen bg-paper">
      <WorkHeader />
      <article className="mx-auto max-w-[1400px] px-5 pt-10 sm:px-8 lg:px-12">
        <Link href={`/work/ai-automations?industry=${a.industry}`} className="inline-flex items-center gap-2 text-sm font-medium text-ink/60 hover:text-ink">
          <ArrowLeftIcon className="h-4 w-4" /> {label(a.industry)} automations
        </Link>
        <div className="mt-6 flex flex-wrap gap-2">
          <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold">{label(a.industry)}</span>
          <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold">n8n workflow</span>
          <span className="rounded-full bg-ink px-3 py-1 text-xs font-semibold text-white">Concept project</span>
        </div>
        <h1 className="mt-5 max-w-4xl text-4xl font-extrabold uppercase leading-[0.95] tracking-[-0.03em] sm:text-6xl">{a.title}</h1>
        <p className="mt-4 max-w-2xl text-lg text-ink/70">{a.summary}</p>

        <section className="mt-10">
          <FlowDiagram flow={f} />
          <p className="mt-3 text-xs text-ink/50">Workflow diagram. ⚡ marks the trigger that starts it.</p>
        </section>

        <section className="grid gap-6 py-14 lg:grid-cols-3">
          <div className="rounded-[24px] bg-white p-7">
            <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-700">The problem</h2>
            <p className="mt-3 text-xl font-semibold leading-snug tracking-tight">{a.problem}</p>
            <h2 className="mt-8 text-xs font-semibold uppercase tracking-[0.2em] text-brand-700">Apps it connects</h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {apps.map((x) => <span key={x} className="rounded-full bg-paper px-3 py-1.5 text-sm font-medium">{x}</span>)}
            </div>
          </div>
          <div className="rounded-[24px] bg-white p-7 lg:col-span-2">
            <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-700">How it works, step by step</h2>
            <ol className="mt-5 grid gap-3">
              {steps.map((s, i) => (
                <li key={i} className="flex items-center gap-4 rounded-2xl border border-ink/10 px-4 py-3">
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg text-[11px] font-extrabold text-white" style={{ background: NODES[s.kind].color }}>{i + 1}</span>
                  <span className="font-medium">{s.label}</span>
                  <span className="ml-auto hidden text-xs text-ink/45 sm:block">{NODES[s.kind].app}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="grid gap-6 lg:grid-cols-[1fr_1.6fr]">
          <div className="rounded-[24px] bg-white p-7">
            <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-700">Use it yourself</h2>
            <ol className="mt-4 grid gap-3 text-sm">
              {[
                "Copy the JSON or download the file.",
                "In n8n, open a new workflow and paste with Ctrl/Cmd + V, or use ⋯ → Import from file.",
                `Connect your own accounts (${apps.slice(0, 3).join(", ") || "the apps used"}) in each node.`,
                "Replace the placeholder links and sheet names, run a test, then activate.",
              ].map((t, i) => (
                <li key={i} className="flex gap-3"><span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-bolt text-xs font-bold text-white">{i + 1}</span>{t}</li>
              ))}
            </ol>
            <p className="mt-6 rounded-2xl bg-paper p-4 text-xs text-ink/60">No credentials are included. Want it set up and tested on your accounts? That&apos;s what I do. Get in touch below.</p>
          </div>
          <JsonPanel json={json} slug={a.slug} />
        </section>

        {related.length > 0 && (
          <section className="pt-16">
            <h2 className="text-3xl font-extrabold uppercase tracking-[-0.03em]">More for {label(a.industry)}</h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              {related.map((r) => (
                <Link key={r.slug} href={`/work/ai-automations/${r.slug}`} className="rounded-[22px] bg-white p-5 transition hover:shadow-lg">
                  <p className="font-bold">{r.title}</p>
                  <p className="mt-1 text-sm text-ink/55">{r.summary}</p>
                  <div className="mt-4"><MiniFlow flow={flow(r)} /></div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </article>
      <WorkFooter />
    </main>
  );
}
