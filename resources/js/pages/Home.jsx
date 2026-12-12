import SEO from "../components/SEO";
import HeroSection from "../components/home/HeroSection";
import TrustedBy from "../components/home/TrustedBy";
import WhoWeAre from "../components/home/WhoWeAre";
import Services from "../components/home/Services";
import Process from "../components/home/Process";
import Features from "../components/home/Features";
import MetricsBand from "../components/home/MetricsBand";
import Projects from "../components/home/Projects";
import CaseStudies from "../components/home/CaseStudies";
import Team from "../components/about/Team";
import CTA from "../components/home/CTA";
import Blog from "../components/home/Blog";
import Testimonials from "../components/projects/Testimonials";
import SolarCalculator from "../components/solar/SolarCalculator";

export default function Home() {
  return (
    <>
      <SEO />
      <HeroSection />
      <TrustedBy />
      <WhoWeAre />
      <Services />
      <Process />
      <Features />
      <MetricsBand />
      <Projects />
      <CaseStudies />
      <SolarCalculator
        brand="EXA Engineering"
        whatsappNumber="923141444880"
        title="Thinking Solar? Run the Numbers"
      />
      <Team />
      <Testimonials />
      <CTA />
      <Blog />
    </>
  );
}
