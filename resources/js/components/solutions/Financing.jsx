import { Landmark } from "lucide-react";
import useContent from "../../lib/useContent";
import useSiteMedia from "../../lib/useSiteMedia";

export default function Financing() {
  const { bankLogos } = useSiteMedia();
  const { title, intro, options, banksTitle } = useContent("financing");

  return (
    <section id="financing" className="mx-auto max-w-7xl scroll-mt-24 px-4 py-10 sm:px-6">
      <div className="rounded-[2rem] sm:rounded-[3rem] bg-dark-card p-6 sm:p-10 lg:p-12 text-white">
        <div className="mb-4 flex items-center gap-3">
          <Landmark className="h-7 w-7 sm:h-8 sm:w-8 shrink-0 text-primary" />
          <h2 className="text-2xl sm:text-3xl font-bold">{title}</h2>
        </div>
        <p className="mb-8 max-w-3xl text-sm sm:text-base text-gray-300 leading-relaxed">
          {intro}
        </p>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {options.map((opt, i) => (
            <div key={`${opt.title}-${i}`} className="space-y-4">
              <h3 className="text-lg font-bold text-primary">{opt.title}</h3>
              <ul className="space-y-2">
                {opt.details.map((d) => (
                  <li key={d} className="flex items-start gap-2 text-sm text-gray-400">
                    <div className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                    {d}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Financing Partners */}
        <div className="mt-12 border-t border-white/10 pt-8">
          <p className="mb-6 text-center text-xs font-bold uppercase tracking-[0.2em] text-gray-400">
            {banksTitle}
          </p>
          <div className="flex flex-wrap justify-center gap-3 sm:gap-4">
            {bankLogos.map((p, i) => (
              <div
                key={`${p.logo}-${i}`}
                className="flex h-20 w-[calc(50%-0.375rem)] items-center justify-center rounded-2xl bg-white px-4 shadow-md transition-transform duration-300 hover:-translate-y-1 sm:w-40"
                title={p.name}
              >
                <img decoding="async"
                  src={p.logo}
                  alt={p.name ? `${p.name} logo` : "Bank logo"}
                  loading="lazy"
                  className="max-h-11 w-auto max-w-[85%] object-contain"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
