import { Link } from "@inertiajs/react";
import { CheckCircle, Building2, SolarPanel, DraftingCompass, ArrowUpRight } from "lucide-react";
import SEO from "../components/SEO";
import PageHero from "../components/shared/PageHero";
import SectionBadge from "../components/shared/SectionBadge";
import SpecTable from "../components/solutions/SpecTable";
import Process from "../components/home/Process";
import Footprint from "../components/about/Footprint";
import CTA from "../components/home/CTA";
import Reveal from "../components/shared/Reveal";
import { solutionCategories } from "../data/solutionsData";
import { capabilityTable } from "../data/companyData";

const icons = [Building2, SolarPanel, DraftingCompass];
const links = [
  { href: "/projects", label: "See projects" },
  { href: "/solar", label: "Explore solar" },
  { href: "/contact", label: "Talk to us" },
];

const capabilityColumns = [
  { key: "capability", label: "Practice" },
  { key: "scale", label: "Scale" },
  { key: "standards", label: "Design Standards" },
  { key: "delivery", label: "Typical Delivery" },
];

export default function Solutions() {
  return (
    <>
      <SEO />
      <PageHero
        title="Engineering Solutions"
        crumb="Solutions"
        subtitle="Structural and civil construction, solar and renewable energy, and engineering consulting, under one roof."
      />

      <section className="mx-auto max-w-7xl px-6 pt-16 sm:pt-20">
        <div className="mb-12 sm:mb-16 text-center">
          <SectionBadge className="mb-6">Our Practices</SectionBadge>
          <h2 className="mb-4 text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-dark-bg">
            Engineered Around Your Project
          </h2>
          <p className="mx-auto max-w-2xl text-gray-600 animate-fade-in-up-delay-1">
            From roads, bridges, and buildings to megawatt solar fields, EXA Engineering
            surveys, models, builds, and oversees every project against real site loads.
            Choose the practice you need and let our certified engineers handle the rest.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3 lg:gap-8">
          {solutionCategories.map((item, index) => {
            const Icon = icons[index];
            const featured = index === 1;
            return (
              <Reveal key={item.title} animation="fade-up" delay={`${index * 120}ms`} className="h-full">
                <article
                  className={`flex h-full flex-col rounded-[2rem] p-6 sm:p-8 transition-transform duration-300 hover:-translate-y-2 ${
                    featured
                      ? "bg-dark-bg text-white shadow-xl"
                      : "border border-gray-100 bg-light-bg text-dark-bg"
                  }`}
                >
                  <div
                    className={`mb-6 flex h-12 w-12 items-center justify-center rounded-xl ${
                      featured ? "bg-primary" : "bg-primary/20"
                    }`}
                  >
                    <Icon className="h-6 w-6 text-dark-bg" />
                  </div>
                  <h3 className="mb-4 text-2xl font-bold tracking-tight">{item.title}</h3>
                  <p className={`mb-6 text-sm leading-relaxed ${featured ? "text-gray-300" : "text-gray-600"}`}>
                    {item.desc}
                  </p>
                  <ul className="mb-8 space-y-3">
                    {item.features.map((f) => (
                      <li
                        key={f}
                        className={`flex items-center gap-2 text-sm font-medium ${featured ? "text-gray-200" : "text-gray-600"}`}
                      >
                        <CheckCircle className="h-4 w-4 shrink-0 text-primary" /> {f}
                      </li>
                    ))}
                  </ul>
                  <Link
                    href={links[index].href}
                    className={`mt-auto inline-flex w-max items-center gap-2 rounded-full px-6 py-2.5 text-sm font-bold transition-colors ${
                      featured
                        ? "bg-primary text-dark-bg hover:bg-white"
                        : "bg-dark-bg text-white hover:bg-primary hover:text-dark-bg"
                    }`}
                  >
                    {links[index].label} <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </article>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* Capability table */}
      <section className="mx-auto max-w-7xl px-6 pt-16 sm:pt-24">
        <div className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <SectionBadge className="mb-6">Capabilities at a Glance</SectionBadge>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-[1.1] tracking-tight text-dark-bg">
              Scale, Standards, and Delivery
            </h2>
          </div>
          <p className="max-w-md text-base leading-relaxed text-text-muted">
            Every practice works to recognised international design standards, and every
            critical calculation is checked by a second engineer before sign-off.
          </p>
        </div>
        <Reveal animation="fade-up">
          <SpecTable columns={capabilityColumns} rows={capabilityTable} caption="EXA Engineering capabilities by practice" />
        </Reveal>
      </section>

      <Process />

      <div className="bg-light-bg">
        <Footprint showLocations={false} />
      </div>

      <CTA source="solutions-cta" title="Tell us what you need engineered." />
    </>
  );
}
