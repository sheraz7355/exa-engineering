import SEO from "../components/SEO";
import PageHero from "../components/shared/PageHero";
import AboutSection from "../components/about/AboutSection";
import Milestones from "../components/about/Milestones";
import Team from "../components/about/Team";
import Footprint from "../components/about/Footprint";
import MetricsBand from "../components/home/MetricsBand";
import FAQSection from "../components/faq/FAQSection";
import Reveal from "../components/shared/Reveal";

export default function About() {
  return (
    <div className="bg-light-bg min-h-screen">
      <SEO />
      <PageHero
        title="About EXA Engineering"
        crumb="About Us"
        subtitle="A broad-spectrum engineering firm behind 700+ projects and 150+ MW of solar across Pakistan."
      />
      <AboutSection />
      <Milestones />
      <div className="bg-white">
        <Team />
      </div>
      <Footprint />
      <MetricsBand title="The Record Behind the Name" />
      <Reveal animation="fade-up" delay="50ms" slideOffset={40}>
        <FAQSection />
      </Reveal>
    </div>
  );
}
