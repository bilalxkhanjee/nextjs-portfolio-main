import { contact, navLinks } from "../data";

const Footer = () => {
  return (
    <footer className="mx-auto max-w-[1400px] px-5 pb-8 pt-16 sm:px-8 lg:px-12">
      <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
        <p className="bolt-text select-none text-[22vw] font-extrabold uppercase leading-[0.8] tracking-[-0.05em] md:text-[12vw] 2xl:text-[200px]">
          Bilal
        </p>
        <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium text-ink/70 md:pb-4">
          {navLinks.map((l) => (
            <a key={l.href} href={l.href} className="hover:text-brand-700">
              {l.title}
            </a>
          ))}
        </div>
      </div>
      <div className="mt-8 flex flex-col justify-between gap-3 border-t border-ink/10 pt-6 text-sm text-ink/55 sm:flex-row">
        <p>© {new Date().getFullYear()} Muhammad Bilal. All rights reserved.</p>
        <div className="flex gap-5">
          <a href={`mailto:${contact.email}`} className="hover:text-brand-700">Email</a>
          <a href={contact.linkedin} target="_blank" rel="noreferrer" className="hover:text-brand-700">LinkedIn</a>
          <a href={contact.behance} target="_blank" rel="noreferrer" className="hover:text-brand-700">Behance</a>
          <a href={contact.agency} target="_blank" rel="noreferrer" className="hover:text-brand-700">Zynter Soft</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
