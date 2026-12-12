import { MapPin, Phone, Mail, Clock, MessageCircle } from "lucide-react";
import { company, socials } from "../../data/companyData";
import SectionBadge from "../shared/SectionBadge";

const contactItems = [
  {
    icon: MapPin,
    title: "Visit Us",
    detail: "94-C J1, Johar Town Phase 2,\nLahore, Pakistan",
    href: socials.map,
    external: true,
  },
  {
    icon: Phone,
    title: "Call Us",
    detail: company.phone,
    href: "tel:+923141444880",
  },
  {
    icon: Mail,
    title: "Email Us",
    detail: company.email,
    href: `mailto:${company.email}`,
  },
  {
    icon: Clock,
    title: "Office Hours",
    detail: "Monday to Saturday\n9:00 AM to 6:00 PM",
  },
];

export default function ContactInfo() {
  return (
    <div className="space-y-6">
      <div>
        <SectionBadge className="!border-gray-300 !text-gray-600">Get In Touch</SectionBadge>
        <h2 className="text-4xl lg:text-5xl font-bold mt-6 mb-4 text-dark-bg leading-[1.05] tracking-tight slide-from-left">
          Let's Engineer Your Next Project
        </h2>
        <p className="text-gray-600 max-w-xl animate-fade-in-up-delay-1">
          Whether you're planning a single structure or a megawatt-scale
          program, <strong className="text-dark-bg">EXA Engineering</strong> is ready
          to scope it with you.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 gap-4 sm:gap-6">
        {contactItems.map((item) => {
          const Tag = item.href ? "a" : "div";
          return (
            <Tag
              key={item.title}
              {...(item.href ? { href: item.href } : {})}
              {...(item.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="block bg-white rounded-2xl p-6 sm:p-8 shadow-sm border border-gray-100 hover:shadow-md transition-shadow group"
            >
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-primary transition-colors">
                <item.icon className="w-6 h-6 text-primary group-hover:text-dark-bg transition-colors" />
              </div>
              <h3 className="font-bold text-dark-bg mb-2 text-lg">{item.title}</h3>
              <p className="text-sm text-gray-500 whitespace-pre-line leading-relaxed break-words">{item.detail}</p>
            </Tag>
          );
        })}
      </div>

      <div className="bg-[#0b3c82] rounded-3xl p-8 text-white shadow-2xl relative overflow-hidden">
        <div aria-hidden className="blueprint-grid pointer-events-none absolute inset-0 opacity-[0.1]" />
        <div className="absolute -right-10 -top-10 w-32 h-32 bg-primary/20 rounded-full blur-2xl"></div>
        <h3 className="text-2xl font-bold mb-3 relative z-10">Client Care, Beyond Commissioning</h3>
        <p className="relative z-10 mb-6 max-w-md text-sm leading-relaxed text-gray-300">
          Our responsibility doesn&apos;t end at handover. EXA provides construction
          oversight, inspections, 24/7 monitoring, and O&amp;M support throughout your
          asset&apos;s life cycle.
        </p>
        <div className="relative z-10 flex flex-wrap gap-3">
          <a
            href="tel:+923141444880"
            className="inline-flex items-center gap-2 bg-primary text-dark-bg font-bold px-6 py-3 rounded-full hover:bg-primary-hover transition-colors"
          >
            <Phone className="w-4 h-4" /> {company.phone}
          </a>
          <a
            href={socials.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 border border-white/30 text-white font-bold px-6 py-3 rounded-full hover:bg-white hover:text-dark-bg transition-colors"
          >
            <MessageCircle className="w-4 h-4" /> WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
}
