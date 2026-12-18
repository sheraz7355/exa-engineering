import useContent from "../../lib/useContent";
import useScrollAnimation from "../../lib/useScrollAnimation";
import SectionBadge from "../shared/SectionBadge";

/** Company journey, drawn as a connected pipeline. */
export default function Milestones() {
  const { badge, title, items: milestones } = useContent("milestones");
  const [ref, visible] = useScrollAnimation();

  return (
    <section className="px-4 py-10 sm:px-6">
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-dark-bg px-6 py-14 text-white sm:rounded-[3rem] sm:px-12 sm:py-20">
        <div aria-hidden className="blueprint-grid pointer-events-none absolute inset-0 opacity-[0.1]" />

        <div ref={ref} className="relative z-10 mb-14 max-w-2xl overflow-hidden">
          <SectionBadge tone="dark" className="mb-6">{badge}</SectionBadge>
          <h2
            className={`text-4xl font-bold leading-[1.1] tracking-tight md:text-5xl ${visible ? "slide-from-left" : "slide-from-left-init"}`}
          >
            {title}
          </h2>
        </div>

        <ol className="relative z-10 grid gap-10 lg:grid-cols-4 lg:gap-8">
          {/* Pipeline: vertical on mobile, horizontal on desktop */}
          <span
            aria-hidden
            className="absolute left-7 top-2 h-[calc(100%-1rem)] w-px bg-gradient-to-b from-primary via-primary/50 to-primary/10 lg:left-0 lg:top-7 lg:h-px lg:w-full lg:bg-gradient-to-r"
          />
          {milestones.map((m, i) => (
            <li key={`${m.title}-${i}`} className="relative flex gap-6 lg:flex-col lg:gap-7">
              <span className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-[1.1rem] bg-primary font-display text-lg font-bold text-white shadow-[0_0_0_6px_var(--color-dark-bg)]">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <h3 className="mb-2 text-xl font-bold leading-tight tracking-tight">{m.title}</h3>
                <p className="text-sm leading-relaxed text-white">{m.desc}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
