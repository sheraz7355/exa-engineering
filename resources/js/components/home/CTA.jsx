import { Link } from '@inertiajs/react';
import { ArrowUpRight } from 'lucide-react';
import useScrollAnimation from '../../lib/useScrollAnimation';
import InquiryForm from '../contact/InquiryForm';

export default function CTA({
  compact = false,
  source = 'home-cta',
  badge = 'Start a Conversation',
  title = "Planning a build? Let's engineer it together.",
}) {
  const [sectionRef, isVisible] = useScrollAnimation();

  return (
    <section className={compact ? "py-10 px-6" : "py-20 px-6 overflow-hidden"}>
      <div
        className={`max-w-7xl mx-auto bg-dark-bg flex flex-col md:flex-row justify-between gap-8 relative overflow-hidden ${
          compact
            ? "rounded-[2rem] p-8 md:p-10 items-center"
            : "rounded-[3rem] p-12 md:p-16 items-center"
        }`}
      >
        <div className="absolute right-0 top-0 w-1/2 h-full bg-[url('/background.webp')] bg-cover opacity-20 mix-blend-overlay pointer-events-none" />
        <div aria-hidden className="blueprint-grid pointer-events-none absolute inset-0 opacity-[0.08]" />

        <div
          ref={sectionRef}
          className={`max-w-lg relative z-10 ${compact ? "md:max-w-md" : ""} mb-0 overflow-hidden`}
        >
          <span className="border border-gray-600 rounded-full px-4 py-1 text-xs text-primary">
            {badge}
          </span>
          <h2
            className={`font-bold text-white leading-tight ${
              compact
                ? "text-2xl md:text-3xl mt-4 mb-3"
                : `text-4xl md:text-5xl mt-6 mb-6 ${isVisible ? 'slide-from-left' : 'slide-from-left-init'}`
            }`}
          >
            {title}
          </h2>
          <p
            className={`text-gray-300 text-sm ${compact ? "mb-5 max-w-sm" : `mb-8 ${isVisible ? 'animate-fade-in-up-delay-1' : 'animate-fade-in-up-init'}`}`}
          >
            With <strong className="text-white">EXA Engineering</strong>, every
            structure and every array is modelled, peer-reviewed, and overseen
            on site. Let's build something that holds, together.
          </p>
          <Link
            href="/projects"
            className={`inline-flex items-center gap-2 bg-white text-dark-bg rounded-full font-bold hover:bg-primary transition ${
              compact ? "px-6 py-2.5 text-sm" : "px-8 py-3"
            }`}
          >
            See Our Work <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        <div
          className={`bg-white rounded-2xl w-full relative z-10 shadow-2xl shrink-0 ${
            compact ? "max-w-sm p-5" : "max-w-md p-8 rounded-3xl"
          }`}
        >
          <h3
            className={`font-bold text-dark-bg ${
              compact ? "text-lg mb-4" : "text-2xl mb-6"
            }`}
          >
            Request a Consultation
          </h3>
<InquiryForm source={source} size="compact" submitLabel="Request Consultation" />
        </div>
      </div>
    </section>
  );
}
