import useContent from "../../lib/useContent";
import InquiryForm from "./InquiryForm";

export default function ContactForm({ source = "contact" }) {
  const { formTitle, formText } = useContent("contact");

  return (
    <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-lg border border-gray-100">
      <h2 className="text-2xl font-bold text-dark-bg mb-2">{formTitle}</h2>
      <p className="text-gray-600 text-sm mb-6">
        {formText}
      </p>
      <InquiryForm source={source} />
    </div>
  );
}
