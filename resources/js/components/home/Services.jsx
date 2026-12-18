import { Link } from "@inertiajs/react";
import { ArrowUpRight } from "lucide-react";
import useContent from "../../lib/useContent";
import { contentIcon } from "../../lib/contentIcons";
import useScrollAnimation from '../../lib/useScrollAnimation';
import AnimatedCounter from "../ui/AnimatedCounter";

/** Rows of three on a six-column grid; a leftover pair or single fills its row. */
function cardSpan(index, count) {
  const rest = count % 3;
  if (rest === 1 && index === count - 1) return "md:col-span-2 lg:col-span-6";
  if (rest === 2 && index >= count - 2) return "lg:col-span-3";
  return "lg:col-span-2";
}

export default function Services() {
  const { badge, title, intro, stats, items } = useContent("services");
  const [sectionRef, isVisible] = useScrollAnimation();

  return (
    <section className="py-16 sm:py-24 max-w-7xl mx-auto px-6 overflow-hidden">
      <div ref={sectionRef}>

        {/* Top Header & Stats */}
        <div className="flex flex-col lg:flex-row justify-between  gap-10 sm:gap-12 mb-13">
          <div className="max-w-2xl overflow-hidden">
            <div className="border border-[#0850a1] rounded-full px-5 py-1.5 w-max mb-6">
              <span className="text-[#0850a1] text-sm font-medium tracking-wide">{badge}</span>
            </div>
            <h2
              className={`text-4xl md:text-5xl lg:text-[48px] font-bold text-text-main leading-[1.1] tracking-tight ${isVisible ? 'slide-from-left' : 'slide-from-left-init'}`}
            >
              {title}
            </h2>
            <p
              className={`text-text-muted mt-6 text-lg leading-relaxed ${isVisible ? 'animate-fade-in-up-delay-3' : 'animate-fade-in-up-init'}`}
            >
              {intro}
            </p>
          </div>
          
          {/* Stats */}
          <div className="flex items-end lg:self-end gap-8 sm:gap-12 lg:gap-14">
            {stats.slice(0, 2).map((stat, i) => (
              <div
                key={i}
                className={`flex flex-col gap-2.5 ${i > 0 ? "border-l border-gray-300 pl-8 sm:pl-12 lg:pl-14" : ""}`}
              >
                <AnimatedCounter
                  value={stat.value}
                  enabled={isVisible}
                  className="whitespace-nowrap text-[2.5rem] font-extrabold leading-none tracking-[-2px] text-dark-bg sm:text-[48px]"
                />
                <span className="whitespace-pre-line text-[18px] font-bold leading-5 tracking-tighter text-dark-bg sm:text-[22px] sm:leading-6">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Service cards */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-6">
          {items.map((service, idx) => {
            const Icon = contentIcon(service.icon);
            const isDark = idx === 1; 
            
            return (
              <Link
                key={idx}
                href="/solutions"
                className={`group ${cardSpan(idx, items.length)} px-7.5 py-10 rounded-[2rem] flex flex-col justify-between gap-8 min-h-[253px] shadow-xl hover:-translate-y-2 transition-transform duration-300 ${isDark ? 'bg-dark-bg text-white' : 'bg-sky-soft text-dark-bg ring-1 ring-sky/40'}`}
              >
                <div className="flex items-center justify-between">
                  <Icon className="w-7 h-7 text-primary" />
                  <ArrowUpRight className={`w-5 h-5 opacity-40 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${isDark ? 'text-white' : 'text-dark-bg'}`} />
                </div>
                <div>
                  <h3 className="text-[1.35rem] font-extrabold mb-4 leading-tight tracking-tight">{service.title}</h3>
                  <p className={`text-sm leading-relaxed ${isDark ? 'text-gray-300' : 'text-dark-bg/90 font-medium'}`}>
                    {service.desc}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
        
      </div>
    </section>
  );
}
