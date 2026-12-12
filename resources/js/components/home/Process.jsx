import { processStages } from "../../data/companyData";
import useScrollAnimation from "../../lib/useScrollAnimation";
import SectionBadge from "../shared/SectionBadge";

/**
 * Four-stage delivery process. Defaults to the firm-wide process; the Solar
 * page passes its own stages and copy.
 */
export default function Process({
  badge = "Our Process",
  title = "From First Survey to As-Built Sign-Off",
  intro = "Every EXA engagement, whether a bridge, a building, or a megawatt array, moves through the same four stages. Nothing is built until it has been modelled, and nothing is signed off until it has been checked on site.",
  stages = processStages,
}) {
  const [ref, visible] = useScrollAnimation();

  return (
    <section className="mx-auto max-w-7xl px-6 py-16 sm:py-24">
      <div ref={ref} className="mb-12 flex flex-col justify-between gap-6 overflow-hidden lg:flex-row lg:items-end">
        <div className="max-w-2xl overflow-hidden">
          <SectionBadge className="mb-6">{badge}</SectionBadge>
          <h2
            className={`text-4xl font-bold leading-[1.1] tracking-tight text-text-main md:text-5xl ${visible ? "slide-from-left" : "slide-from-left-init"}`}
          >
            {title}
          </h2>
        </div>
        <p
          className={`max-w-md text-base leading-relaxed text-text-muted ${visible ? "animate-fade-in-up-delay-1" : "animate-fade-in-up-init"}`}
        >
          {intro}
        </p>
      </div>

      <ol className="relative grid gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
        {/* Connector: shows through the gaps between cards, at number-tile height */}
        <span
          aria-hidden
          className="absolute left-0 top-[3.75rem] hidden w-full border-t-2 border-dashed border-dark-bg/20 lg:block"
        />
        {stages.map((stage, i) => (
          <li
            key={stage.title}
            className="group relative flex flex-col rounded-[2rem] border border-gray-200 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-dark-bg hover:bg-dark-bg hover:shadow-xl"
          >
            <div className="mb-8 flex items-center justify-between">
              <span className="flex h-14 w-14 items-center justify-center rounded-[1.1rem] bg-primary font-display text-xl font-bold text-dark-bg">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-text-muted transition-colors group-hover:text-white/50">
                Stage
              </span>
            </div>
            <h3 className="mb-3 text-xl font-bold leading-tight tracking-tight text-dark-bg transition-colors group-hover:text-primary">
              {stage.title}
            </h3>
            <p className="text-sm leading-relaxed text-gray-600 transition-colors group-hover:text-gray-300">
              {stage.desc}
            </p>
          </li>
        ))}
      </ol>
    </section>
  );
}
