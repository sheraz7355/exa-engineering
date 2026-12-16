import { useEffect, useState, useRef } from "react";
import useContent from "../../lib/useContent";
import { contentIcon } from "../../lib/contentIcons";
import Paragraphs from "../shared/Paragraphs";
import AnimatedCounter from "../ui/AnimatedCounter";

export default function AboutSection() {
  const copy = useContent("about");
  const badgeRef = useRef(null);
  const [badgeVisible, setBadgeVisible] = useState(false);

  useEffect(() => {
    const el = badgeRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setBadgeVisible(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.3 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="py-16 sm:py-24 max-w-7xl mx-auto px-6 overflow-x-clip">
      <div className="grid lg:grid-cols-2 gap-16 items-center">
        {/* Images Side */}
        <div className="relative">
          <div className="rounded-3xl overflow-hidden shadow-2xl relative z-10 border-[6px] border-white">
            <img loading="lazy" decoding="async"
              src={copy.storyImage}
              alt="Solar installation by EXA Engineering"
              className="w-full h-[360px] sm:h-[460px] lg:h-[500px] object-cover hover:scale-105 transition-transform duration-700"
            />
          </div>

          {/* Glass Badge */}
          <div ref={badgeRef} className="absolute -bottom-8 right-3 sm:-bottom-10 sm:-right-8 z-20 bg-dark-bg/90 border border-primary/20 text-white p-6 sm:p-8 rounded-3xl shadow-xl max-w-[240px] sm:max-w-[280px]">
            <div className="text-primary font-bold text-4xl sm:text-5xl mb-2">
              <AnimatedCounter value={copy.statValue} enabled={badgeVisible} />
            </div>
            <div className="text-sm font-medium tracking-wide uppercase text-gray-300">{copy.statLabel}</div>
            <p className="text-xs text-gray-400 mt-2">{copy.statText}</p>
          </div>
          
          <div className="absolute top-10 -left-10 w-full h-full bg-primary/15 shadow-[0_0_40px_20px_color-mix(in_srgb,var(--color-primary)_15%,transparent)] rounded-3xl -z-10"></div>
        </div>

        {/* Text Side */}
        <div className="flex flex-col gap-6 lg:pl-10 mt-16 lg:mt-0">
          <div>
            <span className="mb-4 inline-block bg-primary px-2 py-0.5 text-sm font-bold uppercase tracking-widest text-dark-bg">{copy.storyBadge}</span>
            <h2 className="whitespace-pre-line text-4xl md:text-5xl font-extrabold text-dark-bg leading-tight mb-6 slide-from-left">
              {copy.storyTitle}
            </h2>
            <div className="mb-8 space-y-4 animate-fade-in-up-delay-1">
              <Paragraphs text={copy.storyText} className="text-gray-600 text-lg leading-relaxed" />
            </div>
          </div>

          <div className="flex flex-col gap-8">
            {copy.points.map((feature, idx) => {
              const Icon = contentIcon(feature.icon);
              return (
              <div key={idx} className="flex gap-4 group ">
                <div className="bg-primary/1 p-4 rounded-2xl flex items-center justify-center h-14 w-14 shrink-0 transition-colors duration-300 shadow-sm border border-primary/50">
                  <Icon className="h-6 w-6 text-primary-hover" />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-dark-bg mb-2 group-hover:text-primary-hover transition-colors">{feature.title}</h4>
                  <p className="text-gray-600 text-sm leading-relaxed">{feature.desc}</p>
                </div>
              </div>
              );
            })}
          </div>


        </div>
      </div>
    </section>
  );
}
