import SiteNav from "../components/SiteNav";
import { contact } from "../data";

export default function WorkHeader() {
  return (
    <>
      <SiteNav tone="light" />
      <div className="h-[84px] lg:h-24" aria-hidden="true" />
    </>
  );
}

export function WorkFooter() {
  return (
    <footer className="mx-auto max-w-[1400px] px-5 pb-10 pt-16 sm:px-8 lg:px-12">
      <div className="bolt-panel grain relative overflow-hidden rounded-[28px] px-6 py-14 text-center text-white sm:px-12">
        <h2 className="relative mx-auto max-w-2xl text-4xl font-extrabold uppercase leading-[0.95] tracking-[-0.03em] sm:text-5xl">Want one like this for your business?</h2>
        <p className="relative mx-auto mt-4 max-w-lg text-white/85">I design, build and automate for businesses worldwide. Tell me what you need and I&apos;ll reply within a day.</p>
        <div className="relative mt-8 flex flex-wrap justify-center gap-3">
          <a href={`mailto:${contact.email}`} className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-brand-800">{contact.email}</a>
          <a href={contact.linkedin} target="_blank" rel="noreferrer" className="glass rounded-full px-6 py-3 text-sm font-semibold">LinkedIn</a>
        </div>
      </div>
      <p className="mt-8 text-center text-xs text-ink/50">Concept projects are self-initiated designs for fictional businesses. Photos from Unsplash.</p>
    </footer>
  );
}
