import { MapPin, Phone, Mail, Clock, MessageCircle } from "lucide-react";
import useContent, { useCompany } from "../../lib/useContent";
import SectionBadge from "../shared/SectionBadge";

export default function ContactInfo() {
  const company = useCompany();
  const { badge, title, intro, careTitle, careText } = useContent("contact");
  const contactItems = [
    { icon: MapPin, title: "Visit Us", detail: company.address, href: company.mapUrl, external: true },
    { icon: Phone, title: "Call Us", detail: company.phone, href: company.phoneHref },
    { icon: Mail, title: "Email Us", detail: company.email, href: company.emailHref },
    { icon: Clock, title: "Office Hours", detail: company.officeHours },
  ];

  return (
    <div className="space-y-6">
      <div>
        <SectionBadge className="!border-gray-300 !text-gray-600">{badge}</SectionBadge>
        <h2 className="text-4xl lg:text-5xl font-bold mt-6 mb-4 text-dark-bg leading-[1.05] tracking-tight slide-from-left">
          {title}
        </h2>
        <p className="text-gray-600 max-w-xl animate-fade-in-up-delay-1">
          {intro}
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

      <div className="bg-[#064e83] rounded-3xl p-8 text-white shadow-2xl relative overflow-hidden">
        <div aria-hidden className="blueprint-grid pointer-events-none absolute inset-0 opacity-[0.1]" />
        <div className="absolute -right-10 -top-10 w-32 h-32 bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--color-primary)_28%,transparent),transparent)] rounded-full"></div>
        <h3 className="text-2xl font-bold mb-3 relative z-10">{careTitle}</h3>
        <p className="relative z-10 mb-6 max-w-md text-sm leading-relaxed text-gray-300">
          {careText}
        </p>
        <div className="relative z-10 flex flex-wrap gap-3">
          <a
            href={company.phoneHref}
            className="inline-flex items-center gap-2 bg-primary text-dark-bg font-bold px-6 py-3 rounded-full hover:bg-primary-hover transition-colors"
          >
            <Phone className="w-4 h-4" /> {company.phone}
          </a>
          <a
            href={company.whatsappHref}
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
