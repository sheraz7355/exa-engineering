import { CheckCircle2 } from "lucide-react";
import SEO from "../components/SEO";
import PageHero from "../components/shared/PageHero";
import SectionBadge from "../components/shared/SectionBadge";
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
import { contentIcon } from "../lib/contentIcons";
import useContent, { useCompany } from "../lib/useContent";

export default function Solar() {
  const { solarTitle, solarText } = useContent("pages");
  const solar = useContent("solar");
  const { whatsappNumber } = useCompany();

  return (
    <>
      <SEO />
      <PageHero title={solarTitle} crumb="Solar" image={siteImages.farmAerial} subtitle={solarText} />

      {/* System types */}
      <section className="mx-auto max-w-7xl px-6 pt-16 sm:pt-20">
        <div className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <SectionBadge className="mb-6">{solar.badge}</SectionBadge>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-[1.1] tracking-tight text-dark-bg slide-from-left">
              {solar.title}
            </h2>
          </div>
          <p className="max-w-md text-base leading-relaxed text-text-muted animate-fade-in-up-delay-1">
            {solar.intro}
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {solar.items.map((item, i) => {
            const Icon = contentIcon(item.icon);
            const dark = i === 0;
            return (
              <Reveal key={`${item.title}-${i}`} animation="fade-up" delay={`${(i % 3) * 120}ms`} className="h-full">
                <article
                  className={`flex h-full flex-col rounded-[2rem] p-7 sm:p-8 shadow-xl transition-transform duration-300 hover:-translate-y-2 ${
                    dark ? "bg-dark-bg text-white" : "bg-sky-soft text-dark-bg ring-1 ring-sky/40"
                  }`}
                >
                  <div className="mb-10 flex items-center justify-between">
                    <Icon className="h-8 w-8 text-primary" />
                    {item.tag && (
                      <span
                        className={`rounded-full border px-3 py-1 text-sm font-bold ${
                          dark ? "border-white/30 text-white" : "border-dark-bg/30 text-dark-bg"
                        }`}
                      >
                        {item.tag}
                      </span>
                    )}
                  </div>
                  <h3 className="mb-3 text-2xl font-extrabold leading-tight tracking-tight">{item.title}</h3>
                  <p className={`mb-8 text-sm leading-relaxed ${dark ? "text-gray-200" : "font-medium text-dark-bg/90"}`}>
                    {item.desc}
                  </p>
                  {item.note && (
                    <p
                      className={`mt-auto flex items-center gap-2 border-t pt-5 text-sm font-bold ${
                        dark ? "border-white/15 text-primary" : "border-dark-bg/20 text-dark-bg"
                      }`}
                    >
                      <CheckCircle2 className="h-4 w-4 shrink-0" /> {item.note}
                    </p>
                  )}
                </article>
              </Reveal>
            );
          })}
        </div>
      </section>

      <SolarCalculator brand="EXA Engineering" whatsappNumber={whatsappNumber} />

      <MetricsBand badge={solar.metricsBadge} title={solar.metricsTitle} />

      <FeaturedProject onSolarPage />

      <Process />

      <Financing />

      <div className="pb-8">
        <PartnerLogos />
      </div>

      <FAQSection />

      <CTA source="solar-cta" />
      <Blog />
    </>
  );
}
