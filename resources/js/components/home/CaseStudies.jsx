import { MapPin } from "lucide-react";
import useContent from "../../lib/useContent";
import useScrollAnimation from "../../lib/useScrollAnimation";
import usePauseOffscreen from "../../lib/usePauseOffscreen";

export default function CaseStudies() {
  const { progressBadge, progressTitle, progressIntro, inProgress } = useContent("portfolio");
  const [sectionRef, isVisible] = useScrollAnimation();
  const gridRef = usePauseOffscreen();

  if (!inProgress.length) return null;

  return (
    <section className="mx-auto max-w-7xl px-6 py-16 sm:py-20 overflow-hidden">
      <div ref={sectionRef} className="mb-10 sm:mb-12 text-center overflow-hidden">
        <span className="rounded-full border border-gray-300 px-4 py-1 text-sm text-gray-600">
          {progressBadge}
        </span>
        <h2
          className={`mt-6 mb-4 text-4xl font-bold text-dark-bg ${isVisible ? "slide-from-left" : "slide-from-left-init"}`}
        >
          {progressTitle}
        </h2>
        <p
          className={`mx-auto max-w-2xl text-gray-600 ${isVisible ? "animate-fade-in-up-delay-1" : "animate-fade-in-up-init"}`}
        >
          {progressIntro}
        </p>
      </div>

      <div ref={gridRef} className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {inProgress.map((p, i) => (
          <div
            key={`${p.client}-${i}`}
            className="rounded-2xl border border-gray-200 bg-white p-6 shadow-md transition-all duration-300 hover:-translate-y-1 hover:scale-[1.02] hover:shadow-xl"
          >
            <div className="mb-4 flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 rounded-md bg-dark-bg px-2.5 py-1 text-xs font-bold uppercase tracking-wide text-primary">
                <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
                In progress
              </span>
              <span className="inline-flex items-baseline gap-1 rounded-lg bg-primary px-2.5 py-1 text-dark-bg">
                <span className="text-lg font-black">{p.capacity}</span>
                <span className="text-xs font-bold text-dark-bg/70">{p.unit}</span>
              </span>
            </div>
            <h3 className="mb-1.5 text-lg font-bold text-dark-bg">{p.client}</h3>
            <p className="mb-4 text-sm leading-relaxed text-gray-600">{p.scope}</p>
            <p className="flex items-center gap-1.5 text-sm text-gray-500">
              <MapPin className="h-4 w-4 text-gray-400" /> {p.location}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
