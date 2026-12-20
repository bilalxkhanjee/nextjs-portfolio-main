import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeftIcon } from "@heroicons/react/24/outline";
import WorkHeader, { WorkFooter } from "../../WorkHeader";
import N8nEditor from "../N8nEditor";
import JsonPanel from "./JsonPanel";
import { workflows, getWorkflow, workflowJson } from "../../data/workflows";
import { BRAND } from "../../data/brandIcons";
import { industryLabel } from "../../data/industries";

export function generateStaticParams() {
  return workflows.map((w) => ({ slug: w.slug }));
}

export function generateMetadata({ params }) {
  const w = getWorkflow(params.slug);
  if (!w) return {};
  return { title: `${w.title} · n8n workflow by Muhammad Bilal`, description: w.summary };
}

const label = (ind) => (ind === "tech" ? "SaaS & Tech" : industryLabel(ind));

export default function WorkflowPage({ params }) {
  const w = getWorkflow(params.slug);
  if (!w) notFound();
  const json = JSON.stringify(workflowJson(w), null, 2);
  const related = workflows.filter((x) => x.industry === w.industry && x.slug !== w.slug).slice(0, 3);
  const sections = (w.notes || []).map((n) => {
    const [head, ...body] = n.text.split("\n");
    return { head: head.replace(/^#+\s*/, ""), body: body.join(" ") };
  });
  // the editor component receives plain data only
  const graph = { slug: w.slug, title: w.title, industryLabel: label(w.industry), pattern: w.pattern, nodes: w.nodes, links: w.links, subs: w.subs, notes: w.notes, nodeCount: w.nodeCount };

  return (
    <main className="min-h-screen bg-paper">
      <WorkHeader />
      <article className="mx-auto max-w-[1500px] px-5 pt-10 sm:px-8 lg:px-12">
        <Link href={`/work/ai-automations?industry=${w.industry}`} className="inline-flex items-center gap-2 text-sm font-medium text-ink/60 hover:text-ink">
          <ArrowLeftIcon className="h-4 w-4" /> {label(w.industry)} automations
        </Link>
        <div className="mt-6 grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:items-end">
          <div>
            <div className="flex flex-wrap gap-2">
              <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold">{label(w.industry)}</span>
              <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold">{w.pattern}</span>
              <span className="rounded-full bg-ink px-3 py-1 text-xs font-semibold text-white">Concept workflow</span>
            </div>
            <h1 className="mt-5 max-w-4xl text-4xl font-extrabold leading-[0.98] tracking-[-0.03em] sm:text-6xl">{w.title}</h1>
            <p className="mt-4 max-w-2xl text-lg text-ink/70">{w.summary}</p>
          </div>
          <dl className="grid grid-cols-3 gap-3">
            {[[w.nodeCount, "nodes"], [w.aiCount, "AI steps"], [w.apps.length, "apps"]].map(([n, l]) => (
              <div key={l} className="rounded-2xl bg-white p-4">
                <dt className="sr-only">{l}</dt>
                <dd className="text-3xl font-extrabold tracking-tight">{n}</dd>
                <p className="text-sm text-ink/55">{l}</p>
              </div>
            ))}
          </dl>
        </div>

        <section className="mt-10">
          <N8nEditor w={graph} />
        </section>

        <section className="grid gap-6 py-14 lg:grid-cols-3">
          <div className="rounded-[24px] bg-white p-7">
            <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-700">The problem</h2>
            <p className="mt-3 text-xl font-semibold leading-snug tracking-tight">{w.problem}</p>
            <h2 className="mt-8 text-xs font-semibold uppercase tracking-[0.2em] text-brand-700">The result</h2>
            <p className="mt-3 text-ink/75">{w.outcome}</p>
          </div>
          <div className="rounded-[24px] bg-white p-7 lg:col-span-2">
            <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-700">How it works</h2>
            <ol className="mt-5 grid gap-4 sm:grid-cols-2">
              {sections.map((s, i) => (
                <li key={i} className="rounded-2xl bg-paper p-5">
                  <p className="font-bold">{s.head}</p>
                  {s.body && <p className="mt-1.5 text-sm text-ink/65">{s.body}</p>}
                </li>
              ))}
            </ol>
            <h2 className="mt-8 text-xs font-semibold uppercase tracking-[0.2em] text-brand-700">Apps you connect</h2>
            <ul className="mt-4 flex flex-wrap gap-2">
              {w.apps.map((a) => {
                const b = BRAND[a.icon.slice(3)];
                return (
                  <li key={a.icon} className="flex items-center gap-2 rounded-full border border-ink/10 bg-white py-1.5 pl-2 pr-3 text-sm font-medium">
                    {b && <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d={b.p} fill={["#FFFFFF", "#000000"].includes(b.c.toUpperCase()) ? "#111" : b.c} /></svg>}
                    {a.name}
                  </li>
                );
              })}
            </ul>
          </div>
        </section>

        <section className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
          <JsonPanel json={json} slug={w.slug} />
          <div className="rounded-[24px] bg-white p-7">
            <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-700">Use it yourself</h2>
            <ol className="mt-4 grid gap-3 text-sm text-ink/75">
              <li><b>1.</b> Copy the JSON, or download the file.</li>
              <li><b>2.</b> In n8n, open a new workflow and paste with Ctrl/⌘ + V, or use <i>Import from file</i>.</li>
              <li><b>3.</b> Open each app node and connect your own account. No credentials are included.</li>
              <li><b>4.</b> Edit the prompts and messages to match your business, then test and switch it to Active.</li>
            </ol>
            <p className="mt-5 rounded-2xl bg-paper p-4 text-sm text-ink/65">Want this set up and running for your business? I build and maintain n8n automations like this one.</p>
          </div>
        </section>

        {related.length > 0 && (
          <section className="pt-14">
            <h2 className="text-3xl font-extrabold tracking-[-0.03em]">More for {label(w.industry)}</h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              {related.map((r) => (
                <Link key={r.slug} href={`/work/ai-automations/${r.slug}`} className="rounded-[22px] bg-white p-5 transition hover:shadow-lg">
                  <p className="text-xs font-semibold text-brand-700">{r.pattern} · {r.nodeCount} nodes</p>
                  <p className="mt-2 font-bold leading-snug">{r.title}</p>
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
