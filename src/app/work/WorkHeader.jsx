import Link from "next/link";
import Logo from "../components/Logo";
import { contact } from "../data";

export default function WorkHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-ink/10 bg-paper/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-[1400px] items-center justify-between gap-4 px-5 sm:px-8 lg:px-12">
        <Link href="/" aria-label="Bilal, home"><Logo className="text-[32px]" /></Link>
        <nav className="flex items-center gap-1 text-sm font-medium sm:gap-2">
          <Link href="/work" className="rounded-full px-3 py-2 text-ink/70 hover:text-ink">All work</Link>
          <Link href="/#about" className="hidden rounded-full px-3 py-2 text-ink/70 hover:text-ink sm:block">About</Link>
          <a href={`mailto:${contact.email}`} className="rounded-full bg-bolt px-4 py-2 font-semibold text-white">Hire me</a>
        </nav>
      </div>
    </header>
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
