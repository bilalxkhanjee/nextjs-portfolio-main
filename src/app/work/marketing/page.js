import { Suspense } from "react";
import WorkHeader, { WorkFooter } from "../WorkHeader";
import PostsGrid from "./PostsGrid";
import { posts } from "../data/posts";

export const metadata = {
  title: "Social media & marketing designs · Muhammad Bilal",
  description: "Instagram and social media post designs for clinics, restaurants, salons, gyms, real estate, trades and more, filterable by industry.",
};

export default function MarketingPage() {
  return (
    <main className="min-h-screen bg-paper">
      <WorkHeader />
      <section className="mx-auto max-w-[1400px] px-5 pb-6 pt-14 sm:px-8 lg:px-12">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-700">✦ Marketing</p>
        <h1 className="mt-5 max-w-4xl text-5xl font-extrabold uppercase leading-[0.92] tracking-[-0.03em] sm:text-7xl">
          {posts.length} social posts <span className="bolt-text">on brand, every time</span>
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-ink/70">Instagram and Facebook post designs for each concept brand, built from its own colours, fonts and services, with ready-to-use captions.</p>
      </section>
      <Suspense fallback={<div className="h-96" />}>
        <PostsGrid posts={posts} />
      </Suspense>
      <WorkFooter />
    </main>
  );
}
