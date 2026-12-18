import { MapPin, Mail, Phone, ArrowUpRight } from "lucide-react";
import { Link } from "@inertiajs/react";
import { ExaMark } from "./brand/ExaLogo";
import useContent, { useCompany } from "../lib/useContent";

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Solutions", href: "/solutions" },
  { label: "Solar", href: "/solar" },
  { label: "Our Projects", href: "/projects" },
  { label: "Store", href: "/store" },
  { label: "Contact", href: "/contact" },
];

const SOCIALS = [
  { key: "facebook", label: "fb", name: "Facebook" },
  { key: "linkedin", label: "in", name: "LinkedIn" },
  { key: "twitter", label: "x", name: "X (Twitter)" },
  { key: "instagram", label: "ig", name: "Instagram" },
  { key: "youtube", label: "yt", name: "YouTube" },
  { key: "tiktok", label: "tt", name: "TikTok" },
];

const linkClass =
  "text-gray-400 hover:text-primary transition-colors text-sm flex items-center gap-2";

export default function Footer() {
  const company = useCompany();
  const { items } = useContent("services");
  const socialLinks = SOCIALS.filter((s) => company[s.key]);
  const services = [
    ...items.map((item) => ({ label: item.title, href: "/solutions" })),
    { label: "Solar Financing", href: "/solar#financing" },
  ];

  return (
    <footer className="bg-[#064e83] text-white pt-24 pb-8 mt-20 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-1 bg-primary"></div>
      <div aria-hidden className="blueprint-grid pointer-events-none absolute inset-0 opacity-[0.05]" />
      <div className="relative max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 border-b border-gray-800 pb-16 mb-8">

          {/* Column 1: About */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-6" aria-label="EXA Engineering — home">
              <ExaMark size={64} tone="light" />
              <span className="font-display text-2xl font-bold tracking-tight">EXA <span className="font-medium text-white/60">Engineering</span></span>
            </Link>
            <p className="text-sm leading-relaxed mb-2 font-medium text-primary">
              {company.tagline}
            </p>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              {company.footerText}
            </p>
            <div className="flex flex-wrap gap-4">
              {socialLinks.map((s) => (
                <a
                  key={s.name}
                  href={company[s.key]}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`EXA Engineering on ${s.name}`}
                  className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-primary hover:text-dark-bg transition-colors duration-300"
                >
                  <span className="font-bold text-sm">{s.label}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="text-xl font-bold mb-6 text-white">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className={linkClass}>
                    <span className="w-1.5 h-1.5 bg-primary rounded-full"></span>{l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Services */}
          <div>
            <h4 className="text-xl font-bold mb-6 text-white">Our Services</h4>
            <ul className="space-y-3">
              {services.map((l) => (
                <li key={l.label}>
                  <Link href={l.href} className={linkClass}>
                    <span className="w-1.5 h-1.5 bg-primary rounded-full"></span>{l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact */}
          <div>
            <h4 className="text-xl font-bold mb-6 text-white">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex gap-4 items-start">
                <div className="bg-gray-800 p-2 rounded-lg mt-1">
                  <MapPin className="text-primary w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm text-gray-400 font-semibold mb-1">Head Office</p>
                  <a href={company.mapUrl} target="_blank" rel="noopener noreferrer" className="text-sm text-gray-300 hover:text-primary transition-colors">
                    {company.address}
                  </a>
                </div>
              </li>
              <li className="flex gap-4 items-start">
                <div className="bg-gray-800 p-2 rounded-lg mt-1">
                  <Mail className="text-primary w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm text-gray-400 font-semibold mb-1">Email</p>
                  <a href={company.emailHref} className="text-sm text-gray-300 hover:text-primary transition-colors">
                    {company.email}
                  </a>
                </div>
              </li>
              <li className="flex gap-4 items-start">
                <div className="bg-gray-800 p-2 rounded-lg mt-1">
                  <Phone className="text-primary w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm text-gray-400 font-semibold mb-1">Phone &amp; WhatsApp</p>
                  <a href={company.phoneHref} className="text-sm text-gray-300 hover:text-primary transition-colors">
                    {company.phone}
                  </a>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500">
          <p>&copy; {new Date().getFullYear()} {company.name.replace(/\.$/, "")}. All Rights Reserved.</p>
          <Link href="/contact" className="inline-flex items-center gap-1.5 font-medium text-gray-400 hover:text-primary transition-colors">
            Request a consultation <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </footer>
  );
}
