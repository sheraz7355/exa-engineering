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
      <Team />
      <Testimonials />
      <CTA />
      <Blog />
    </>
  );
}
