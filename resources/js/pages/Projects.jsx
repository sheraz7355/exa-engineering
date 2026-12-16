import SEO from "../components/SEO";
import PageHero from "../components/shared/PageHero";
import FeaturedProject from "../components/projects/FeaturedProject";
import ProjectsList from "../components/projects/ProjectsList";
import Portfolio from "../components/projects/Portfolio";
import CaseStudies from "../components/home/CaseStudies";
import Testimonials from "../components/projects/Testimonials";
import CTA from "../components/home/CTA";
import useContent from "../lib/useContent";

export default function Projects() {
  const { projectsTitle, projectsText } = useContent("pages");

  return (
    <>
      <SEO />
      <PageHero title={projectsTitle} crumb="Projects" subtitle={projectsText} />
      <FeaturedProject />
      <Portfolio />
      <CaseStudies />
      <ProjectsList />
      <Testimonials />
      <CTA source="projects-cta" />
    </>
  );
}
