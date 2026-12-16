import useContent from "../../lib/useContent";
import SectionBadge from "../shared/SectionBadge";

/** Client logos beside the bodies EXA is an approved vendor of. */
export default function ClientLogos() {
  const { logosTitle, logos, approvalsTitle, approvals } = useContent("clients");
  const clients = logos.filter((l) => l.logo);
  const bodies = approvals.filter((l) => l.logo);

  if (!clients.length && !bodies.length) return null;

  return (
    <section className="mx-auto max-w-7xl px-6 py-16 sm:py-20">
      <div className={`grid gap-12 ${clients.length && bodies.length ? "lg:grid-cols-[1.9fr_1fr] lg:gap-16" : ""}`}>
        {clients.length > 0 && (
          <div>
            <SectionBadge className="mb-8">{logosTitle}</SectionBadge>
            <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
              {clients.map((l, i) => (
                <li
                  key={`${l.logo}-${i}`}
                  className="flex h-28 items-center justify-center rounded-[1.25rem] border border-gray-200 bg-white p-4"
                >
                  <img decoding="async" src={l.logo} alt={l.name} title={l.name} loading="lazy" className="max-h-full max-w-full object-contain" />
                </li>
              ))}
            </ul>
          </div>
        )}
        {bodies.length > 0 && (
          <div className="flex flex-col">
            <SectionBadge className="mb-8">{approvalsTitle}</SectionBadge>
            <ul className="flex flex-1 flex-wrap items-center justify-around gap-6 rounded-[1.5rem] bg-sky-soft px-6 py-8">
              {bodies.map((l, i) => (
                <li key={`${l.logo}-${i}`} className="flex h-24 w-24 items-center justify-center rounded-2xl bg-white p-2.5">
                  <img decoding="async" src={l.logo} alt={l.name} title={l.name} loading="lazy" className="max-h-full max-w-full object-contain" />
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}
