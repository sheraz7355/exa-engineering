import useContent from "../../lib/useContent";
import usePauseOffscreen from "../../lib/usePauseOffscreen";

/** Client-name ticker under the hero. */
export default function TrustedBy() {
  const { label, names: trustedBy } = useContent("clients");
  const marqueeRef = usePauseOffscreen();
  if (!trustedBy.length) return null;
  const loop = [...trustedBy, ...trustedBy, ...trustedBy, ...trustedBy];

  return (
    <section aria-label="Clients" className="mx-auto max-w-[1440px] px-4 pt-8 sm:px-6 lg:pt-10">
      <div className="flex flex-col items-center gap-4 rounded-[1.5rem] bg-light-bg px-5 py-5 sm:flex-row sm:gap-8 sm:rounded-full sm:px-8 sm:py-4">
        <p className="shrink-0 text-xs font-bold uppercase tracking-[0.18em] text-dark-bg/60">
          {label}
        </p>
        <div
          ref={marqueeRef}
          className="client-marquee w-full min-w-0 flex-1 overflow-hidden"
          style={{
            WebkitMaskImage: "linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent)",
            maskImage: "linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent)",
          }}
        >
          <ul className="client-marquee-track flex w-max items-center">
            {loop.map((name, i) => (
              <li
                key={`${name}-${i}`}
                aria-hidden={i >= trustedBy.length}
                className="flex shrink-0 items-center gap-6 pr-6 font-display text-base font-bold tracking-tight text-dark-bg sm:text-lg"
              >
                {name}
                <span className="h-1.5 w-1.5 rounded-full bg-primary" />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
