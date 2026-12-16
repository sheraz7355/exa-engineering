import SEO from "../components/SEO";
import PageHero from "../components/shared/PageHero";
import AboutSection from "../components/about/AboutSection";
import MdMessage from "../components/about/MdMessage";
import Milestones from "../components/about/Milestones";
import Team from "../components/about/Team";
import Footprint from "../components/about/Footprint";
import ClientLogos from "../components/home/ClientLogos";
import MetricsBand from "../components/home/MetricsBand";
import FAQSection from "../components/faq/FAQSection";
import Reveal from "../components/shared/Reveal";
import useContent from "../lib/useContent";

export default function About() {
  const { aboutTitle, aboutText } = useContent("pages");
  const { aboutTitle: metricsTitle } = useContent("metrics");

  return (
    <div className="bg-light-bg min-h-screen">
      <SEO />
      <PageHero title={aboutTitle} crumb="About Us" subtitle={aboutText} />
      <AboutSection />
      <div className="bg-white">
        <MdMessage />
      </div>
      <Milestones />
      <Team />
      <div className="bg-white">
        <ClientLogos />
      </div>
      <Footprint />
      <MetricsBand title={metricsTitle} />
      <Reveal animation="fade-up" delay="50ms" slideOffset={40}>
        <FAQSection />
      </Reveal>
    </div>
  );
}
