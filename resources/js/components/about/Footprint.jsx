import { MapPin } from "lucide-react";
import useContent from "../../lib/useContent";
import { contentIcon } from "../../lib/contentIcons";
import useScrollAnimation from "../../lib/useScrollAnimation";
import SectionBadge from "../shared/SectionBadge";

/** Sectors served + office/field locations. `showLocations={false}` renders sectors only. */
export default function Footprint({ showLocations = true }) {
  const copy = useContent("sectors");
  const [ref, visible] = useScrollAnimation();

  return (
    <section className="mx-auto max-w-7xl px-6 py-16 sm:py-24">
      <div className={`grid gap-14 ${showLocations ? "lg:grid-cols-[1fr_1.05fr] lg:gap-16" : ""}`}>
        {/* Sectors */}
        <div>
          <div ref={ref} className="overflow-hidden">
            <SectionBadge className="mb-6">{copy.badge}</SectionBadge>
            <h2
              className={`text-4xl font-bold leading-[1.1] tracking-tight text-text-main md:text-5xl ${visible ? "slide-from-left" : "slide-from-left-init"}`}
            >
              {copy.title}
            </h2>
            <p
              className={`mt-6 max-w-xl text-base leading-relaxed text-text-muted ${visible ? "animate-fade-in-up-delay-1" : "animate-fade-in-up-init"}`}
            >
              {copy.intro}
            </p>
          </div>
          <ul className={`mt-8 grid gap-3 ${showLocations ? "sm:grid-cols-2" : "sm:grid-cols-2 lg:grid-cols-3"}`}>
            {copy.items.map((sector, i) => {
              const Icon = contentIcon(sector.icon);
              return (
                <li
                  key={`${sector.name}-${i}`}
                  className="group flex items-center gap-3 rounded-2xl border border-gray-200 bg-white px-4 py-3 transition-colors duration-300 hover:border-dark-bg hover:bg-dark-bg"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/15 transition-colors group-hover:bg-primary">
                    <Icon className="h-5 w-5 text-dark-bg" />
                  </span>
                  <span className="text-sm font-bold text-dark-bg transition-colors group-hover:text-white">
                    {sector.name}
                  </span>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Locations */}
        {showLocations && (
          <div>
            <SectionBadge className="mb-6">{copy.locationsBadge}</SectionBadge>
            <h2 className="text-4xl font-bold leading-[1.1] tracking-tight text-text-main md:text-5xl">
              {copy.locationsTitle}
            </h2>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-text-muted">
              {copy.locationsIntro}
            </p>
            <ul className="mt-8 grid gap-4 sm:grid-cols-2">
              {copy.locations.map((loc, i) => (
                <li
                  key={`${loc.city}-${i}`}
                  className={`relative overflow-hidden rounded-[1.5rem] p-6 ${
                    i === 0 ? "bg-primary text-dark-bg" : "border border-gray-200 bg-white text-dark-bg"
                  }`}
                >
                  <div className="mb-6 flex items-center justify-between">
                    <span
                      className={`flex h-10 w-10 items-center justify-center rounded-xl ${
                        i === 0 ? "bg-dark-bg text-primary" : "bg-primary/15 text-dark-bg"
                      }`}
                    >
                      <MapPin className="h-5 w-5" />
                    </span>
                    <span className="text-xs font-bold uppercase tracking-[0.16em] opacity-70">
                      {loc.role}
                    </span>
                  </div>
                  <h3 className="text-2xl font-bold tracking-tight">{loc.city}</h3>
                  <p className="mt-1 text-sm font-medium opacity-80">{loc.note}</p>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}
