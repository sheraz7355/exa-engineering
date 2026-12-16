import useContent from "../../lib/useContent";
import SectionBadge from "../shared/SectionBadge";
import SpecTable from "../solutions/SpecTable";
import Reveal from "../shared/Reveal";

const columns = [
  { key: "client", label: "Client" },
  { key: "capacity", label: "Capacity" },
  { key: "structure", label: "Installation" },
];

/** Table of completed projects from the company profile. */
export default function Portfolio() {
  const { badge, title, intro, completed } = useContent("portfolio");
  if (!completed.length) return null;

  return (
    <section className="mx-auto max-w-7xl px-6 py-16 sm:py-20">
      <div className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <div className="max-w-2xl">
          <SectionBadge className="mb-6">{badge}</SectionBadge>
          <h2 className="text-3xl font-bold leading-[1.1] tracking-tight text-dark-bg sm:text-4xl md:text-5xl">
            {title}
          </h2>
        </div>
        <p className="max-w-md text-base leading-relaxed text-text-muted">{intro}</p>
      </div>
      <Reveal animation="fade-up">
        <SpecTable columns={columns} rows={completed} caption={title} />
      </Reveal>
    </section>
  );
}
