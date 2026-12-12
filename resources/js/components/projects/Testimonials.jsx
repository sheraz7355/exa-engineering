import { useEffect, useState } from "react";
import { Quote, ArrowLeft, ArrowRight, Building2 } from "lucide-react";
import { testimonials } from "../../data/companyData";
import SectionBadge from "../shared/SectionBadge";

const ROTATE_MS = 7000;

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const count = testimonials.length;
  const current = testimonials[index];

  useEffect(() => {
    if (paused || count < 2) return;
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % count), ROTATE_MS);
    return () => clearInterval(id);
  }, [paused, count]);

  const go = (dir) => setIndex((i) => (i + dir + count) % count);

  return (
    <section className="py-16 sm:py-24 bg-white max-w-7xl mx-auto px-4 sm:px-6">
      <div className="grid lg:grid-cols-[40%_60%] gap-10 lg:gap-16 items-start">

        {/* Left: Standard Image */}
        <div className="relative w-full h-[360px] sm:h-[460px] lg:h-[650px] rounded-[2rem] sm:rounded-[2.5rem] overflow-hidden drop-shadow-xl">
          <img src="/images/solar-team-install.webp" alt="EXA engineering team on site" loading="lazy" className="w-full h-full object-cover" />
        </div>

        {/* Right: Content & Testimonial Card */}
        <div className="flex flex-col pt-4 lg:pr-6">
          <SectionBadge className="mb-6 !border-gray-500 !text-gray-600">Powered by Trust and Results</SectionBadge>

          <h2 className="text-4xl lg:text-[3.5rem] font-black text-[#050505] leading-[1.05] tracking-tight mb-6">
            What Our Clients Say Matters
          </h2>

          <p className="text-gray-600 text-[17px] leading-relaxed mb-12 pr-4">
            Every <strong className="text-black font-bold">EXA Engineering</strong> client relationship reflects the rigour behind our work. Their voices aren't just validation, they're the standard we hold every structure and every array to.
          </p>

          <div
            className="relative pt-2 pl-2 mt-4 group mb-8"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onFocus={() => setPaused(true)}
            onBlur={() => setPaused(false)}
          >
            <div className="absolute inset-0 drop-shadow-[0_20px_25px_rgba(0,0,0,0.15)] transition-all">
              <div className="absolute top-0 right-0 w-[calc(100%-84px)] h-full bg-[#0b3c82] rounded-[2rem] transition-colors group-hover:bg-[#0f4c9f]"></div>
              <div className="absolute bottom-0 left-0 w-full h-[calc(100%-84px)] bg-[#0b3c82] rounded-[2rem] transition-colors group-hover:bg-[#0f4c9f]"></div>
              <div className="absolute bottom-0 right-0 w-[calc(100%-84px)] h-[calc(100%-84px)] bg-[#0b3c82] rounded-br-[2rem] transition-colors group-hover:bg-[#0f4c9f]"></div>
              <svg className="absolute top-[60px] left-[60px] w-[24px] h-[24px] text-[#0b3c82] transition-colors group-hover:text-[#0f4c9f] z-0" viewBox="0 0 24 24" fill="currentColor">
                <path d="M 24 0 C 24 13.25 13.25 24 0 24 L 24 24 Z" />
              </svg>
            </div>

            <div className="absolute top-[4px] left-[4px] w-[72px] h-[72px] bg-[#f5821f] rounded-[1.5rem] flex items-center justify-center z-20">
              <Quote className="w-8 h-8 text-[#0b3c82] fill-[#0b3c82] rotate-180" />
            </div>

            <figure
              key={index}
              aria-live="polite"
              className="relative z-10 pl-6 sm:pl-[110px] pt-[96px] sm:pt-[64px] pr-6 sm:pr-8 pb-10 min-h-[300px] sm:min-h-[280px] flex flex-col animate-fade-in-up"
            >
              <blockquote className="text-[1.1rem] sm:text-[1.25rem] font-bold text-white italic leading-[1.6] mb-10">
                "{current.quote}"
              </blockquote>
              <figcaption className="mt-auto flex items-center gap-4">
                <span className="flex w-[50px] h-[50px] shrink-0 items-center justify-center rounded-full border-2 border-[#f5821f] bg-white/5">
                  <Building2 className="h-5 w-5 text-[#f5821f]" />
                </span>
                <div>
                  <p className="text-white font-bold text-base">{current.name}</p>
                  <p className="text-[#f5821f] text-sm font-medium">{current.role}</p>
                </div>
              </figcaption>
            </figure>
          </div>

          {/* Controls */}
          <div className="flex items-center justify-between pl-2">
            <div className="flex items-center gap-2" role="tablist" aria-label="Choose testimonial">
              {testimonials.map((t, i) => (
                <button
                  key={t.role}
                  type="button"
                  role="tab"
                  aria-selected={i === index}
                  aria-label={`Testimonial ${i + 1}: ${t.role}`}
                  onClick={() => setIndex(i)}
                  className={`h-2.5 rounded-full transition-all duration-300 ${
                    i === index ? "w-10 bg-[#f5821f]" : "w-2.5 bg-[#0b3c82]/20 hover:bg-[#0b3c82]/40"
                  }`}
                />
              ))}
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => go(-1)}
                aria-label="Previous testimonial"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-[#0b3c82]/20 text-[#0b3c82] transition-colors hover:bg-[#0b3c82] hover:text-white"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => go(1)}
                aria-label="Next testimonial"
                className="flex h-11 w-11 items-center justify-center rounded-full bg-[#0b3c82] text-white transition-colors hover:bg-[#f5821f] hover:text-[#0b3c82]"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
