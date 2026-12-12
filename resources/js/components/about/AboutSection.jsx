import { useEffect, useState, useRef } from "react";
import { ShieldCheck, ClipboardCheck, HardHat } from "lucide-react";
import { siteImages } from "../../data/siteImages";
import AnimatedCounter from "../ui/AnimatedCounter";

export default function AboutSection() {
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

  const features = [
    {
      icon: <ShieldCheck className="w-6 h-6 text-primary-hover" />,
      title: "Independent Peer Review",
      description: "Every critical calculation is checked by a second licensed engineer before sign-off, with zero structural failures on record."
    },
    {
      icon: <HardHat className="w-6 h-6 text-primary-hover" />,
      title: "Construction Oversight",
      description: "Our field engineers stay on site through commissioning, verifying every stage against the approved model."
    },
    {
      icon: <ClipboardCheck className="w-6 h-6 text-primary-hover" />,
      title: "Data-Driven Design",
      description: "Predictive modelling against seismic, wind, traffic, and live-load scenarios ensures long-term safety margins on every build."
    }
  ];

  return (
    <section className="py-16 sm:py-24 max-w-7xl mx-auto px-6 overflow-x-clip">
      <div className="grid lg:grid-cols-2 gap-16 items-center">
        {/* Images Side */}
        <div className="relative">
          <div className="rounded-3xl overflow-hidden shadow-2xl relative z-10 border-[6px] border-white">
            <img
              src={siteImages.fieldSunset}
              alt="EXA engineered solar installation in Pakistan"
              className="w-full h-[360px] sm:h-[460px] lg:h-[500px] object-cover hover:scale-105 transition-transform duration-700"
            />
          </div>

          {/* Glass Badge */}
          <div ref={badgeRef} className="absolute -bottom-8 right-3 sm:-bottom-10 sm:-right-8 z-20 bg-dark-bg/90 backdrop-blur-xl border border-primary/20 text-white p-6 sm:p-8 rounded-3xl shadow-xl max-w-[240px] sm:max-w-[280px]">
            <div className="text-primary font-bold text-4xl sm:text-5xl mb-2">
              <AnimatedCounter value="150+" enabled={badgeVisible} />
            </div>
            <div className="text-sm font-medium tracking-wide uppercase text-gray-300">Megawatts Delivered</div>
            <p className="text-xs text-gray-400 mt-2">Alongside 700+ projects across nine industry sectors.</p>
          </div>
          
          <div className="absolute top-10 -left-10 w-full h-full bg-primary/20 rounded-3xl -z-10 blur-2xl"></div>
        </div>

        {/* Text Side */}
        <div className="flex flex-col gap-6 lg:pl-10 mt-16 lg:mt-0">
          <div>
            <span className="text-dark-bg bg-primary font-bold tracking-widest uppercase text-sm mb-2 ">Our Story</span>
            <h2 className="text-4xl md:text-5xl font-extrabold text-dark-bg leading-tight mb-6 slide-from-left">
              Engineering a <br />
              Stronger Pakistan
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-4 animate-fade-in-up-delay-1">
              <strong className="text-dark-bg">Exa Engineering (Private) Limited</strong> is a broad-spectrum engineering firm delivering structural, civil-construction, and renewable-energy projects across Pakistan, from roads, bridges, and underpasses to megawatt solar arrays.
            </p>
            <p className="text-gray-600 text-lg leading-relaxed mb-8">
              Our certified engineers bring decades of combined experience, and we&apos;re proud to have delivered 150+ megawatts of solar alongside 700+ projects, each one modelled, peer-reviewed, and overseen on site.
            </p>
          </div>

          <div className="flex flex-col gap-8">
            {features.map((feature, idx) => (
              <div key={idx} className="flex gap-4 group ">
                <div className="bg-primary/1 p-4 rounded-2xl flex items-center justify-center h-14 w-14 shrink-0 transition-colors duration-300 shadow-sm border border-primary/50">
                  {feature.icon}
                </div>
                <div>
                  <h4 className="text-xl font-bold text-dark-bg mb-2 group-hover:text-primary-hover transition-colors">{feature.title}</h4>
                  <p className="text-gray-600 text-sm leading-relaxed">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>


        </div>
      </div>
    </section>
  );
}
