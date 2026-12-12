import SEO from "../components/SEO";
import PageHero from "../components/shared/PageHero";
import ContactSection from "../components/contact/ContactSection";
import Testimonials from "../components/projects/Testimonials";
import Reveal from "../components/shared/Reveal";

export default function Contact() {
  return (
    <>
      <SEO />
      <PageHero
        title="Contact"
        crumb="Contact Us"
        subtitle="Tell us what you're planning. An EXA engineer will scope it with you."
      />
      <ContactSection />

      {/* Map Section */}
      <Reveal animation="fade-up" delay="50ms" slideOffset={40}>
        <section className="w-full h-[380px] sm:h-[500px] mt-4 mb-10 relative px-4 md:px-8 max-w-[1400px] mx-auto">
          <div className="w-full h-full rounded-[2rem] sm:rounded-[3rem] overflow-hidden shadow-2xl relative">
            <iframe
              title="EXA Engineering head office, Johar Town, Lahore"
              src="https://maps.google.com/maps?q=94+J1+Block+J1+Phase+2+Johar+Town%2C+Lahore%2C+Pakistan&t=&z=15&ie=UTF8&iwloc=&output=embed"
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
