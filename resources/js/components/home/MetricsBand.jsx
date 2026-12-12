import { metrics as companyMetrics } from "../../data/companyData";
import useScrollAnimation from "../../lib/useScrollAnimation";
import AnimatedCounter from "../ui/AnimatedCounter";
import SectionBadge from "../shared/SectionBadge";

export default function MetricsBand({
  badge = "By the Numbers",
  title = "A Track Record You Can Measure",
  metrics = companyMetrics,
}) {
  const [ref, visible] = useScrollAnimation({ threshold: 0.25 });

  return (
    <section className="px-4 py-10 sm:px-6">
      <div
        ref={ref}
        className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-dark-bg px-6 py-12 text-white sm:rounded-[3rem] sm:px-12 sm:py-16"
      >
        <div aria-hidden className="blueprint-grid pointer-events-none absolute inset-0 opacity-[0.12]" />
        <div aria-hidden className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-primary/20 blur-3xl" />

        <div className="relative z-10 flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-md overflow-hidden">
            <SectionBadge tone="dark" className="mb-6">{badge}</SectionBadge>
            <h2
              className={`text-3xl font-bold leading-[1.1] tracking-tight sm:text-4xl ${visible ? "slide-from-left" : "slide-from-left-init"}`}
            >
              {title}
            </h2>
          </div>

          <dl className="grid flex-1 grid-cols-2 gap-x-6 gap-y-10 lg:max-w-3xl lg:grid-cols-4 lg:gap-x-0">
            {metrics.map((m, i) => (
              <div
                key={m.label}
                className={`flex flex-col-reverse gap-2 lg:px-7 ${i > 0 ? "lg:border-l lg:border-white/15" : "lg:pl-0"}`}
              >
                <dt className="text-sm font-medium leading-snug text-gray-300">{m.label}</dt>
                <dd className="flex items-baseline gap-1.5 font-display text-4xl font-bold tracking-tight text-primary sm:text-5xl">
                  <AnimatedCounter value={m.value} enabled={visible} />
                  {m.unit && <span className="text-xl font-bold text-white/80 sm:text-2xl">{m.unit}</span>}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
