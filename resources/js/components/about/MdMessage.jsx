import useContent from "../../lib/useContent";
import SectionBadge from "../shared/SectionBadge";
import Paragraphs from "../shared/Paragraphs";

/** Letter from the Managing Director. Hidden when its text is cleared. */
export default function MdMessage() {
  const c = useContent("leadership");
  if (!c.messageText) return null;

  return (
    <section className="mx-auto max-w-7xl px-6 py-16 sm:py-24">
      <div className="grid gap-10 lg:grid-cols-[320px_1fr] lg:gap-16">
        <figure className="max-w-xs lg:sticky lg:top-10 lg:self-start">
          {c.messagePhoto && (
            <img decoding="async"
              src={c.messagePhoto}
              alt={c.messageName}
              loading="lazy"
              className="aspect-square w-full rounded-[2rem] object-cover"
            />
          )}
          <figcaption className="mt-5">
            <p className="text-2xl font-bold tracking-tight text-dark-bg">{c.messageName}</p>
            <p className="mt-1 text-base font-medium text-text-muted">{c.messageRole}</p>
          </figcaption>
        </figure>

        <div>
          <SectionBadge className="mb-6">{c.messageBadge}</SectionBadge>
          <h2 className="text-balance text-3xl font-bold leading-[1.1] tracking-tight text-dark-bg sm:text-4xl md:text-5xl">
            {c.messageTitle}
          </h2>
          <div className="mt-8 max-w-[68ch] space-y-5">
            <Paragraphs text={c.messageText} className="text-base leading-relaxed text-gray-600 sm:text-lg" />
          </div>
        </div>
      </div>
    </section>
  );
}
