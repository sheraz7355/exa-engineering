import useContent from "../../lib/useContent";
import useScrollAnimation from "../../lib/useScrollAnimation";
import SectionBadge from "../shared/SectionBadge";
import Reveal from "../shared/Reveal";

/** "Muhammad Hussnain" → "MH" (first and last word). */
function initials(name) {
  const words = name.split(/\s+/).filter((w) => /^\p{L}/u.test(w));
  return [words[0], words.length > 1 && words.at(-1)].filter(Boolean).map((w) => w[0]).join("").toUpperCase();
}

export default function Team() {
  const { badge, title, intro, people } = useContent("leadership");
  const [ref, visible] = useScrollAnimation();

  return (
    <section className="mx-auto max-w-7xl px-6 py-16 sm:py-24">
      <div ref={ref} className="mb-12 flex flex-col justify-between gap-6 overflow-hidden lg:flex-row lg:items-end">
        <div className="max-w-2xl overflow-hidden">
          <SectionBadge className="mb-6">{badge}</SectionBadge>
          <h2
            className={`text-4xl font-bold leading-[1.1] tracking-tight text-text-main md:text-5xl ${visible ? "slide-from-left" : "slide-from-left-init"}`}
          >
            {title}
          </h2>
        </div>
        <p
          className={`max-w-md text-base leading-relaxed text-text-muted ${visible ? "animate-fade-in-up-delay-1" : "animate-fade-in-up-init"}`}
        >
          {intro}
        </p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {people.map((person, i) => (
          <Reveal key={`${person.name}-${i}`} animation="fade-up" delay={`${(i % 3) * 120}ms`} className="h-full">
            <article className="group relative flex h-full flex-col overflow-hidden rounded-[2rem] bg-dark-bg p-8 text-white shadow-xl transition-transform duration-300 hover:-translate-y-2">
              <div aria-hidden className="blueprint-grid pointer-events-none absolute inset-0 opacity-[0.1]" />
              <div className="relative z-10 flex h-full flex-col">
                <div className="mb-10 flex items-start justify-between">
                  {person.photo ? (
                    <img decoding="async"
                      src={person.photo}
                      alt={person.name}
                      loading="lazy"
                      className="h-20 w-20 rounded-[1.25rem] object-cover"
                    />
                  ) : (
                    <span
                      aria-hidden
                      className="flex h-20 w-20 items-center justify-center rounded-[1.25rem] bg-primary font-display text-3xl font-bold tracking-tight text-dark-bg"
                    >
                      {initials(person.name)}
                    </span>
                  )}
                  <span className="font-display text-sm font-medium text-white/40">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="text-2xl font-bold tracking-tight">{person.name}</h3>
                <p className="mt-1 text-sm font-bold uppercase tracking-[0.14em] text-primary">
                  {person.role}
                </p>
                {person.bio && (
                  <p className="mt-4 text-sm leading-relaxed text-gray-300">{person.bio}</p>
                )}
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
