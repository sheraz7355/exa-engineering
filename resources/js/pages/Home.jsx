import SEO from "../components/SEO";
import HeroSection from "../components/home/HeroSection";
import ClientLogos from "../components/home/ClientLogos";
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
import { useCompany } from "../lib/useContent";
import SolarCalculator from "../components/solar/SolarCalculator";

export default function Home() {
  const { whatsappNumber } = useCompany();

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
      <SolarCalculator onHome brand="EXA Engineering" whatsappNumber={whatsappNumber} />
      <Team />
      <ClientLogos />
      <Testimonials />
      <CTA />
      <Blog />
    </>
  );
}
