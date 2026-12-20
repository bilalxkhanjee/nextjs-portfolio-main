import { Suspense } from "react";
import WorkHeader, { WorkFooter } from "../WorkHeader";
import AutomationsGrid from "./AutomationsGrid";
import { automations } from "../data/automations";
import { flow, appsUsed } from "../data/n8n";

export const metadata = {
  title: "AI automations by industry · Muhammad Bilal",
  description: "n8n AI automations for clinics, restaurants, salons, real estate, trades, e-commerce and more, each with a diagram and importable JSON.",
};

export default function AutomationsPage() {
  const cards = automations.map((a) => ({ slug: a.slug, title: a.title, industry: a.industry, summary: a.summary, flow: flow(a), apps: appsUsed(a) }));
  return (
    <main className="min-h-screen bg-paper">
      <WorkHeader />
      <section className="mx-auto max-w-[1400px] px-5 pb-6 pt-14 sm:px-8 lg:px-12">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-700">✦ AI automations</p>
        <h1 className="mt-5 max-w-4xl text-5xl font-extrabold uppercase leading-[0.92] tracking-[-0.03em] sm:text-7xl">
          {automations.length} automations <span className="bolt-text">you can copy</span>
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-ink/70">Built in n8n with AI where it helps. Each one has a diagram, a plain-English explanation and the workflow JSON, so you can import it and connect your own accounts.</p>
      </section>
      <Suspense fallback={<div className="h-96" />}>
        <AutomationsGrid cards={cards} />
      </Suspense>
      <WorkFooter />
    </main>
  );
}
