import {
  Pill, Wheat, Factory, Sprout, GraduationCap, UtensilsCrossed, CupSoda, Handshake, Warehouse, MapPin,
} from "lucide-react";
import { workSegments, workSegmentsIntro, locations } from "../../data/companyData";
import useScrollAnimation from "../../lib/useScrollAnimation";
import SectionBadge from "../shared/SectionBadge";

const sectorIcons = [Pill, Wheat, Factory, Sprout, GraduationCap, UtensilsCrossed, CupSoda, Handshake, Warehouse];

/** Sectors served + office/field locations. `showLocations={false}` renders sectors only. */
export default function Footprint({ showLocations = true }) {
  const [ref, visible] = useScrollAnimation();

  return (
    <section className="mx-auto max-w-7xl px-6 py-16 sm:py-24">
      <div className={`grid gap-14 ${showLocations ? "lg:grid-cols-[1fr_1.05fr] lg:gap-16" : ""}`}>
        {/* Sectors */}
        <div>
          <div ref={ref} className="overflow-hidden">
            <SectionBadge className="mb-6">Sectors We Serve</SectionBadge>
            <h2
              className={`text-4xl font-bold leading-[1.1] tracking-tight text-text-main md:text-5xl ${visible ? "slide-from-left" : "slide-from-left-init"}`}
            >
              Nine Sectors, One Standard
            </h2>
            <p
              className={`mt-6 max-w-xl text-base leading-relaxed text-text-muted ${visible ? "animate-fade-in-up-delay-1" : "animate-fade-in-up-init"}`}
            >
              {workSegmentsIntro}
            </p>
          </div>
          <ul className={`mt-8 grid gap-3 ${showLocations ? "sm:grid-cols-2" : "sm:grid-cols-2 lg:grid-cols-3"}`}>
            {workSegments.map((sector, i) => {
              const Icon = sectorIcons[i] ?? Factory;
              return (
                <li
                  key={sector}
                  className="group flex items-center gap-3 rounded-2xl border border-gray-200 bg-white px-4 py-3 transition-colors duration-300 hover:border-dark-bg hover:bg-dark-bg"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/15 transition-colors group-hover:bg-primary">
                    <Icon className="h-5 w-5 text-dark-bg" />
                  </span>
                  <span className="text-sm font-bold text-dark-bg transition-colors group-hover:text-white">
                    {sector}
                  </span>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Locations */}
        {showLocations && (
          <div>
            <SectionBadge className="mb-6">Where We Work</SectionBadge>
            <h2 className="text-4xl font-bold leading-[1.1] tracking-tight text-text-main md:text-5xl">
              On the Ground Across Punjab
            </h2>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-text-muted">
              Headquartered in Lahore, with field teams stationed close to the sites we
              build and monitor.
            </p>
            <ul className="mt-8 grid gap-4 sm:grid-cols-2">
              {locations.map((loc) => (
                <li
                  key={loc.city}
                  className={`relative overflow-hidden rounded-[1.5rem] p-6 ${
                    loc.hq ? "bg-primary text-dark-bg" : "border border-gray-200 bg-white text-dark-bg"
                  }`}
                >
                  <div className="mb-6 flex items-center justify-between">
                    <span
                      className={`flex h-10 w-10 items-center justify-center rounded-xl ${
                        loc.hq ? "bg-dark-bg text-primary" : "bg-primary/15 text-dark-bg"
                      }`}
                    >
                      <MapPin className="h-5 w-5" />
                    </span>
                    <span className="text-xs font-bold uppercase tracking-[0.16em] opacity-70">
                      {loc.role}
                    </span>
                  </div>
                  <h3 className="text-2xl font-bold tracking-tight">{loc.city}</h3>
                  <p className="mt-1 text-sm font-medium opacity-80">{loc.zone}, Pakistan</p>
                  <p className="mt-4 font-mono text-xs opacity-60">{loc.coords}</p>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}
