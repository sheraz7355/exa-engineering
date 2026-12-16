import SEO from "../components/SEO";
import PageHero from "../components/shared/PageHero";
import ContactSection from "../components/contact/ContactSection";
import Testimonials from "../components/projects/Testimonials";
import Reveal from "../components/shared/Reveal";
import useContent, { useCompany } from "../lib/useContent";

export default function Contact() {
  const { contactTitle, contactText } = useContent("pages");
  const { mapSearch } = useCompany();

  return (
    <>
      <SEO />
      <PageHero
        title={contactTitle}
        crumb="Contact Us"
        subtitle={contactText}
      />
      <ContactSection />

      {/* Map Section */}
      <Reveal animation="fade-up" delay="50ms" slideOffset={40}>
        <section className="w-full h-[380px] sm:h-[500px] mt-4 mb-10 relative px-4 md:px-8 max-w-[1400px] mx-auto">
          <div className="w-full h-full rounded-[2rem] sm:rounded-[3rem] overflow-hidden shadow-2xl relative">
            <iframe
              title="EXA Engineering head office on the map"
              src={`https://maps.google.com/maps?q=${encodeURIComponent(mapSearch)}&t=&z=15&ie=UTF8&iwloc=&output=embed`}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0"
            ></iframe>
          </div>
        </section>
      </Reveal>

      <Testimonials />
    </>
  );
}
