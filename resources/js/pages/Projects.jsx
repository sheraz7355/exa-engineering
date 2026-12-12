import SEO from "../components/SEO";
import PageHero from "../components/shared/PageHero";
import FeaturedProject from "../components/projects/FeaturedProject";
import ProjectsList from "../components/projects/ProjectsList";
import Testimonials from "../components/projects/Testimonials";
import CTA from "../components/home/CTA";

export default function Projects() {
  return (
    <>
      <SEO />
      <PageHero
        title="Projects"
        subtitle="Delivered and ongoing work across steel, food, pharmaceuticals, education, and more."
      />
      <FeaturedProject />
      <ProjectsList />
      <Testimonials />
      <CTA source="projects-cta" title="Have a project in mind? Let's scope it." />
    </>
  );
}
