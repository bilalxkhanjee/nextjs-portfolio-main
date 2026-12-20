import { brands } from "../data";

const TrustedSection = () => {
  const row = [...brands, ...brands];
  return (
    <section className="mx-auto flex max-w-[1400px] flex-col items-center gap-6 px-5 py-10 sm:px-8 md:flex-row lg:px-12">
      <p className="shrink-0 text-xs font-semibold uppercase leading-snug tracking-[0.2em] text-ink/60 md:w-40">
        Brands I&apos;ve
        <br className="hidden md:block" /> worked with
      </p>
      <div className="relative w-full overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_10%,black_90%,transparent)]">
        <div className="marquee flex w-max items-center gap-14">
          {row.map((b, i) => (
            <span
              key={i}
              aria-hidden={i >= brands.length}
              className={`whitespace-nowrap text-xl text-ink/45 transition hover:text-brand-700 ${b.className}`}
            >
              {b.name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrustedSection;
