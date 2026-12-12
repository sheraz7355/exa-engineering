import ContactForm from "./ContactForm";
import ContactInfo from "./ContactInfo";

export default function ContactSection() {
  return (
    <section className="py-16 sm:py-20 px-6">
      <div className="max-w-7xl mx-auto grid gap-12 lg:grid-cols-[1.05fr_1fr] lg:gap-16 items-start">
        <ContactInfo />
        <div className="lg:sticky lg:top-8">
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
