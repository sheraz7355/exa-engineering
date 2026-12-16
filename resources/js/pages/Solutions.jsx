import { Link } from "@inertiajs/react";
import { CheckCircle, ArrowUpRight } from "lucide-react";
import SEO from "../components/SEO";
import PageHero from "../components/shared/PageHero";
import SectionBadge from "../components/shared/SectionBadge";
import Portfolio from "../components/projects/Portfolio";
import Process from "../components/home/Process";
import Footprint from "../components/about/Footprint";
import Reveal from "../components/shared/Reveal";
import { contentIcon } from "../lib/contentIcons";
import useContent from "../lib/useContent";

export default function Solutions() {
  const { solutionsTitle, solutionsText } = useContent("pages");
  const { badge, pageTitle, pageIntro, items } = useContent("services");

  return (
    <>
      <SEO />
      <PageHero title={solutionsTitle} crumb="Solutions" subtitle={solutionsText} />

      <section className="mx-auto max-w-7xl px-6 pt-16 sm:pt-20">
        <div className="mb-12 flex flex-col justify-between gap-6 sm:mb-16 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <SectionBadge className="mb-6">{badge}</SectionBadge>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-[1.1] tracking-tight text-dark-bg">
              {pageTitle}
            </h2>
          </div>
          <p className="max-w-md text-base leading-relaxed text-text-muted animate-fade-in-up-delay-1">
            {pageIntro}
          </p>
        </div>

        <ul className="divide-y divide-gray-200 border-y border-gray-200">
          {items.map((item, i) => {
            const Icon = contentIcon(item.icon);
            return (
              <li key={`${item.title}-${i}`}>
                <Reveal animation="fade-up">
                  <article className="grid gap-x-10 gap-y-6 py-10 md:grid-cols-[4rem_1.3fr_1fr] lg:py-12">
                    <span className="flex h-16 w-16 items-center justify-center rounded-[1.1rem] bg-primary">
                      <Icon className="h-7 w-7 text-dark-bg" />
                    </span>
                    <div>
                      <h3 className="text-2xl font-bold tracking-tight text-dark-bg sm:text-3xl">{item.title}</h3>
                      <p className="mt-3 max-w-[60ch] text-base leading-relaxed text-gray-600">{item.desc}</p>
                    </div>
                    <ul className="space-y-3 self-center">
                      {item.features.map((f, n) => (
                        <li key={n} className="flex items-start gap-2.5 text-base font-medium text-dark-bg">
                          <CheckCircle className="mt-1 h-4 w-4 shrink-0 text-primary" /> {f}
                        </li>
                      ))}
                    </ul>
                  </article>
                </Reveal>
              </li>
            );
          })}
        </ul>

        <div className="mt-10 flex flex-wrap gap-3">
          <Link
            href="/solar#calculator"
            className="inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3 text-sm font-bold text-dark-bg transition-colors hover:bg-primary-hover"
          >
            Estimate your savings <ArrowUpRight className="h-4 w-4" />
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-full bg-dark-bg px-7 py-3 text-sm font-bold text-white transition-colors hover:bg-dark-card"
          >
            Talk to us <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      <Process />

      <Portfolio />

      <div className="bg-light-bg">
        <Footprint showLocations={false} />
      </div>
    </>
  );
}
