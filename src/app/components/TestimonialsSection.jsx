import { StarIcon } from "@heroicons/react/24/solid";
import Reveal from "./Reveal";
import { testimonials } from "../data";

const TestimonialsSection = () => {
  return (
    <section id="reviews" className="mx-auto max-w-[1400px] px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
      <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <h2 className="text-5xl font-extrabold uppercase leading-[0.92] tracking-[-0.03em] sm:text-6xl">
          What my <span className="bolt-text">clients</span> say
        </h2>
        <p className="max-w-sm text-ink/60">
          Feedback from founders I&apos;ve designed, built and automated for through Zynter Soft.
        </p>
      </Reveal>

      <div className="mt-12 grid gap-4 md:grid-cols-3">
        {testimonials.map((t, i) => (
          <Reveal key={t.name} delay={i * 0.08} className="flex h-full flex-col justify-between rounded-[28px] bg-white p-7">
            <div>
              <div className="flex gap-0.5 text-brand-500" aria-label="5 out of 5 stars">
                {Array.from({ length: 5 }).map((_, k) => (
                  <StarIcon key={k} className="h-4 w-4" />
                ))}
              </div>
              <p className="mt-5 leading-relaxed text-ink/80">&ldquo;{t.quote}&rdquo;</p>
            </div>
            <div className="mt-8 flex items-center gap-3 border-t border-ink/10 pt-5">
              <span className="grid h-10 w-10 place-items-center rounded-full bg-bolt text-sm font-bold text-white">
                {t.name.split(" ").map((n) => n[0]).slice(0, 2).join("")}
              </span>
              <div>
                <p className="text-sm font-semibold">{t.name}</p>
                <p className="text-xs text-ink/55">{t.role}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
};

export default TestimonialsSection;
