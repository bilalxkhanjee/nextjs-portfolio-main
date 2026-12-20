import { Suspense } from "react";
import WorkHeader, { WorkFooter } from "../WorkHeader";
import AutomationsGrid from "./AutomationsGrid";
import { workflows } from "../data/workflows";

export const metadata = {
  title: "n8n AI automations by industry · Muhammad Bilal",
  description: "52 n8n workflows with AI agents for clinics, restaurants, salons, real estate, trades, e-commerce and SaaS, each with an editor view and importable JSON.",
};

export default function AutomationsPage() {
  const total = workflows.reduce((s, w) => s + w.nodeCount, 0);
  const cards = workflows.map((w) => ({ slug: w.slug, title: w.title, industry: w.industry, summary: w.summary, pattern: w.pattern, nodeCount: w.nodeCount, aiCount: w.aiCount, apps: w.apps.map((a) => a.icon), graph: { slug: w.slug, title: w.title, nodes: w.nodes.map(({ k, n, x, y, p }) => ({ k, n, x, y, ...(["switch", "classifier"].includes(k) ? { p } : {}) })), links: w.links, subs: w.subs, notes: [] } }));
  return (
    <main className="min-h-screen bg-paper">
      <WorkHeader />
      <section className="mx-auto max-w-[1400px] px-5 pb-6 pt-14 sm:px-8 lg:px-12">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-700">✦ AI automations · n8n</p>
        <h1 className="mt-5 max-w-5xl text-5xl font-extrabold uppercase leading-[0.92] tracking-[-0.03em] sm:text-7xl">
          {workflows.length} workflows, <span className="bolt-text">{total.toLocaleString()} nodes</span>
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-ink/70">Production-style n8n workflows with AI agents, memory, tools, branches and error alerts. Open any one to see it in the editor, watch it run, and copy the JSON to import it.</p>
      </section>
      <Suspense fallback={<div className="h-96" />}>
        <AutomationsGrid cards={cards} />
      </Suspense>
      <WorkFooter />
    </main>
  );
}
