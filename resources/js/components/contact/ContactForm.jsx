import InquiryForm from "./InquiryForm";

export default function ContactForm({ source = "contact" }) {
  return (
    <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-lg border border-gray-100">
      <h2 className="text-2xl font-bold text-dark-bg mb-2">Send Us a Message</h2>
      <p className="text-gray-600 text-sm mb-6">
        Share a few details and an EXA engineer will get back to you within one working day.
      </p>
      <InquiryForm source={source} />
    </div>
  );
}
