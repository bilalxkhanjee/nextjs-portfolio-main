"use client";
import Link from "next/link";
import { useState } from "react";
import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline";
import { navLinks } from "../data";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <nav className="relative z-40 px-5 pt-5 sm:px-8 lg:px-10">
      <div className="flex items-center justify-between gap-4">
        <Link href="/" className="text-xl font-extrabold tracking-tight text-white">
          Bilal<sup className="ml-0.5 text-xs font-medium">®</sup>
        </Link>

        <ul className="glass hidden items-center gap-1 rounded-full px-2 py-1.5 md:flex">
          {navLinks.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="block rounded-full px-4 py-1.5 text-sm text-white/85 transition hover:bg-white hover:text-brand-800"
              >
                {l.title}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <a
            href="#contact"
            className="hidden rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-brand-800 transition hover:bg-brand-50 sm:inline-block"
          >
            Let&apos;s talk
          </a>
          <button
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen(!open)}
            className="glass grid h-10 w-10 place-items-center rounded-full text-white md:hidden"
          >
            {open ? <XMarkIcon className="h-5 w-5" /> : <Bars3Icon className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <ul className="glass mt-3 flex flex-col rounded-2xl p-2 md:hidden">
          {navLinks.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                onClick={() => setOpen(false)}
                className="block rounded-xl px-4 py-3 text-white hover:bg-white/15"
              >
                {l.title}
              </a>
            </li>
          ))}
        </ul>
      )}
    </nav>
  );
};

export default Navbar;
