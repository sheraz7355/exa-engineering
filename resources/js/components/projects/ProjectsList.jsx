import { useMemo, useState } from "react";
import { useProjects } from "../../data/projectsData";
import ProjectCard from "./ProjectCard";
import SectionBadge from "../shared/SectionBadge";

const FILTERS = ["All", "Completed", "Ongoing"];

const statusOf = (project) =>
  /ongoing|progress/i.test(project.completionDate ?? "") ? "Ongoing" : "Completed";

export default function ProjectsList() {
  const projects = useProjects();
  const [filter, setFilter] = useState("All");

  const counts = useMemo(
    () => ({
      All: projects.length,
      Completed: projects.filter((p) => statusOf(p) === "Completed").length,
      Ongoing: projects.filter((p) => statusOf(p) === "Ongoing").length,
    }),
    [projects],
  );
  const shown = filter === "All" ? projects : projects.filter((p) => statusOf(p) === filter);

  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="max-w-7xl mx-auto px-6 md:px-8">

        {/* ── Header ── */}
        <div className="mb-12 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <SectionBadge className="mb-6 !border-gray-300 !text-gray-500">Our Projects</SectionBadge>
            <h2 className="text-4xl md:text-5xl font-extrabold text-[#072b61] leading-tight max-w-2xl mb-5 tracking-tight slide-from-left">
              Engineering Landmarks Across Pakistan
            </h2>
            <p className="max-w-3xl text-base leading-relaxed text-gray-500 animate-fade-in-up-delay-1">
              <strong className="font-bold text-[#072b61]">EXA Engineering</strong> has
              successfully delivered 700+ projects across Pakistan. Our portfolio
              spans industrial structures, ground-mounted and rooftop solar plants,
              and megawatt-scale arrays, with projects in pipeline over 100 MWp.
            </p>
          </div>

          {/* Status filter */}
          <div role="group" aria-label="Filter projects by status" className="flex w-max shrink-0 gap-1 rounded-full bg-light-bg p-1.5">
            {FILTERS.map((f) => (
              <button
                key={f}
                type="button"
                aria-pressed={filter === f}
                onClick={() => setFilter(f)}
                className={`rounded-full px-4 py-2 text-sm font-bold transition-colors sm:px-5 ${
                  filter === f ? "bg-dark-bg text-white shadow" : "text-dark-bg/70 hover:text-dark-bg"
                }`}
              >
                {f}
                <span className={`ml-1.5 text-xs ${filter === f ? "text-primary" : "text-dark-bg/40"}`}>
                  {counts[f]}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* ── 2-column project grid ── */}
        {shown.length > 0 ? (
          <div className="grid md:grid-cols-2 gap-x-10 gap-y-16">
            {shown.map((project) => (
              <ProjectCard key={project.slug} {...project} status={statusOf(project)} />
            ))}
          </div>
        ) : (
          <p className="rounded-[2rem] bg-light-bg px-6 py-16 text-center text-gray-500">
            No {filter.toLowerCase()} projects to show right now.
          </p>
        )}
      </div>
    </section>
  );
}
