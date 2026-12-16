import { Link } from "@inertiajs/react";
import { ArrowUpRight } from "lucide-react";
import useContent from "../../lib/useContent";
import SectionBadge from "../shared/SectionBadge";
import Reveal from "../shared/Reveal";

/** Flagship project with its headline specs. `onSolarPage` swaps in the second photo so the two pages differ. */
export default function FeaturedProject({ onSolarPage = false }) {
  const p = useContent("featured");
  const image = (onSolarPage && p.solarImage) || p.image;

  return (
    <section className="mx-auto max-w-7xl px-6 py-16 sm:py-20">
      <Reveal animation="fade-up">
        <div className="grid overflow-hidden rounded-[2rem] bg-light-bg lg:grid-cols-2 lg:rounded-[3rem]">
          <div className="relative min-h-[280px] sm:min-h-[380px]">
            <img decoding="async"
              src={image}
              alt={`${p.title} ${p.capacity} solar installation by EXA Engineering`}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute bottom-0 left-0 rounded-tr-[1.5rem] bg-primary px-6 py-3 font-display text-lg font-bold text-dark-bg">
              {p.capacity}
            </div>
          </div>

          <div className="flex flex-col justify-center p-7 sm:p-10 lg:p-14">
            <SectionBadge className="mb-6">{p.badge}</SectionBadge>
            <h2 className="text-3xl font-bold leading-[1.1] tracking-tight text-text-main sm:text-4xl">
              {p.title}
            </h2>
            <p className="mt-5 text-base leading-relaxed text-gray-600">{p.body}</p>

            <dl className="mt-8 grid grid-cols-2 gap-3">
              {p.stats.map((s, i) => (
                <div key={i} className="rounded-2xl bg-white p-4 shadow-sm">
                  <dd className="font-display text-lg font-bold leading-tight text-dark-bg sm:text-xl">
                    {s.value}
                  </dd>
                  <dt className="mt-1 text-xs font-medium uppercase tracking-wide text-text-muted">
                    {s.label}
                  </dt>
                </div>
              ))}
            </dl>

            {p.link && (
              <Link
                href={p.link}
                className="mt-8 inline-flex w-max items-center gap-2 rounded-full bg-dark-bg px-7 py-3 text-sm font-bold text-white transition-colors hover:bg-primary hover:text-dark-bg"
              >
                View Project <ArrowUpRight className="h-4 w-4" />
              </Link>
            )}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
