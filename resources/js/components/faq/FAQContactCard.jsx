import { Link } from "@inertiajs/react";
import { ArrowUpRight, MapPin, Phone, Mail } from "lucide-react";
import { company } from "../../data/companyData";

export default function FAQContactCard() {
  return (
    <div className="sticky top-28 h-fit overflow-hidden rounded-3xl bg-dark-card p-8 text-white">

      <span className="rounded-full border border-primary px-4 py-1 text-xs text-primary">
        Have Any Other Question?
      </span>
      <h3 className="relative z-10 mt-4 mb-3 text-2xl font-bold slide-from-left">
        Reach Out, We&apos;re Always Listening
      </h3>
      <p className="relative z-10 mb-8 text-sm text-gray-300 animate-fade-in-up-delay-1">
        Our 24/7 operations desk means clients can reach an engineer anytime for urgent support.
      </p>

      <ul className="relative z-10 mb-8 space-y-5 text-sm">
        <li className="flex items-start gap-3">
          <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
          <span>{company.address}</span>
        </li>
        <li className="flex items-center gap-3">
          <Phone className="h-5 w-5 shrink-0 text-primary" />
          <a href="tel:+923141444880" className="hover:text-primary transition-colors">{company.phone}</a>
        </li>
        <li className="flex items-center gap-3">
          <Mail className="h-5 w-5 shrink-0 text-primary" />
          <a href={`mailto:${company.email}`} className="hover:text-primary transition-colors">{company.email}</a>
        </li>
      </ul>

      <Link
        href="/contact"
        className="relative z-10 flex w-max items-center gap-2 rounded-full bg-primary px-6 py-3 font-bold text-dark-bg transition hover:bg-primary-hover"
      >
        Say Hello <ArrowUpRight className="h-4 w-4" />
      </Link>
    </div>
  );
}
