import { Factory, Building, BatteryCharging, Clock } from "lucide-react";
import SEO from "../components/SEO";
import PageHero from "../components/shared/PageHero";
import SectionBadge from "../components/shared/SectionBadge";
import SpecTable from "../components/solutions/SpecTable";
import Financing from "../components/solutions/Financing";
import Process from "../components/home/Process";
import MetricsBand from "../components/home/MetricsBand";
import PartnerLogos from "../components/home/PartnerLogos";
import FeaturedProject from "../components/projects/FeaturedProject";
import SolarCalculator from "../components/solar/SolarCalculator";
import FAQSection from "../components/faq/FAQSection";
import CTA from "../components/home/CTA";
import Blog from "../components/home/Blog";
import Reveal from "../components/shared/Reveal";
import { siteImages } from "../data/siteImages";
import { solarSolutions, solarProcess, solarSpecs, solarFaqs, solarStats } from "../data/solarData";

const icons = [Factory, Building, BatteryCharging];

const specColumns = [
  { key: "parameter", label: "Parameter" },
  { key: "utility", label: "Utility & Industrial" },
  { key: "rooftop", label: "Commercial Rooftop" },
  { key: "standard", label: "Standard" },
];

export default function Solar() {
  return (
    <>
      <SEO />
      <PageHero
        title="Solar Engineering"
        crumb="Solar"
        image={siteImages.farmAerial}
        subtitle="Industrial, commercial, and utility-scale PV, engineered to the panel and monitored around the clock."
      />

      {/* Solutions */}
      <section className="mx-auto max-w-7xl px-6 pt-16 sm:pt-20">
        <div className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <SectionBadge className="mb-6">EXA Solar</SectionBadge>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-[1.1] tracking-tight text-dark-bg slide-from-left">
              Megawatts, Engineered to the Panel
            </h2>
          </div>
          <p className="max-w-md text-base leading-relaxed text-text-muted animate-fade-in-up-delay-1">
            <strong className="text-dark-bg">EXA Engineering</strong> has delivered 150+ MW
            of solar across Pakistan. Every array starts with a structural and resource
            study, and ends on our 24/7 monitoring desk.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {solarSolutions.map((item, i) => {
            const Icon = icons[i];
            const dark = i === 0;
            return (
              <Reveal key={item.title} animation="fade-up" delay={`${i * 120}ms`} className="h-full">
                <article
                  className={`flex h-full flex-col rounded-[2rem] p-7 sm:p-8 shadow-xl transition-transform duration-300 hover:-translate-y-2 ${
                    dark ? "bg-dark-bg text-white" : "bg-sky-soft text-dark-bg ring-1 ring-sky/40"
                  }`}
                >
                  <div className="mb-10 flex items-center justify-between">
                    <Icon className={`h-8 w-8 ${dark ? "text-primary" : "text-dark-bg"}`} />
                    <span
                      className={`rounded-full border px-3 py-1 font-mono text-xs font-bold ${
                        dark ? "border-white/20 text-white/60" : "border-dark-bg/30 text-dark-bg/70"
                      }`}
                    >
                      {item.code}
                    </span>
                  </div>
                  <h3 className="mb-3 text-2xl font-extrabold leading-tight tracking-tight">{item.title}</h3>
                  <p className={`mb-8 text-sm leading-relaxed ${dark ? "text-gray-300" : "font-medium text-dark-bg/90"}`}>
                    {item.desc}
                  </p>
                  <p
                    className={`mt-auto flex items-center gap-2 border-t pt-5 text-sm font-bold ${
                      dark ? "border-white/15 text-primary" : "border-dark-bg/20 text-dark-bg"
                    }`}
                  >
                    <Clock className="h-4 w-4" /> {item.delivery}
                  </p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </section>

      <SolarCalculator brand="EXA Engineering" whatsappNumber="923141444880" />

      <MetricsBand badge="Solar Track Record" title="Arrays That Perform as Modelled" metrics={solarStats} />

      <FeaturedProject badge="Featured Installation" image="/images/vibrant_images/bashirsons4.webp" />

      {/* Specs */}
      <section className="mx-auto max-w-7xl px-6 pb-4">
        <div className="mb-10 max-w-2xl">
          <SectionBadge className="mb-6">Engineering Specs</SectionBadge>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-[1.1] tracking-tight text-dark-bg">
            Designed to Standard, Not to Guesswork
          </h2>
          <p className="mt-5 text-base leading-relaxed text-text-muted">
            Typical design parameters for our utility-scale and rooftop systems. Final
            values are set by each site's survey and structural study.
          </p>
        </div>
        <Reveal animation="fade-up">
          <SpecTable columns={specColumns} rows={solarSpecs} caption="EXA Engineering solar design parameters" />
        </Reveal>
      </section>

      <Process
        badge="Solar Process"
        title="From Site Study to 24/7 Monitoring"
        intro="A solar plant is a 25-year structure. We engineer it like one: study the site, design the array and its racking, oversee construction, then watch it perform against the yield model."
        stages={solarProcess}
      />

      <Financing />

      <div className="pb-8">
        <PartnerLogos />
      </div>

      <FAQSection
        items={solarFaqs}
        title="Solar Questions, Answered"
        intro="How we engineer, finance, and look after a solar plant, from the first site visit onward."
      />

      <CTA source="solar-cta" badge="Go Solar with EXA" title="Planning a solar plant? Let's size it properly." />
      <Blog />
    </>
  );
}
