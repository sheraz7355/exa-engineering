import { useEffect } from "react";
import { ArrowUpRight, CheckCircle2, Loader2 } from "lucide-react";
import useContent from "../../lib/useContent";
import useInquiryForm from "../../lib/useInquiryForm";

/**
 * The site's one inquiry form (saved to the admin "Inquiries" inbox).
 *
 * size="default" — full contact-page form (with subject).
 * size="compact" — tighter spacing for the CTA panels.
 * `source` tags where the message came from; `defaultSubject` preselects a service.
 */
export default function InquiryForm({
  source = "contact",
  size = "default",
  submitLabel = "Send Message",
  defaultSubject = "",
  idPrefix = source,
}) {
  const form = useInquiryForm(source);
  const { items: services } = useContent("services");
  const subjects = [...services.map((item) => item.title), "Something else"];
  const compact = size === "compact";

  // Preselect the service when the form sits on a service page.
  useEffect(() => {
    if (defaultSubject && form.status === "idle" && !form.values.subject) {
      form.setField("subject", defaultSubject);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [defaultSubject, form.status]);
  const sending = form.status === "sending";

  const field = `w-full border bg-gray-50 text-sm text-dark-bg placeholder:text-gray-400 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition ${
    compact ? "rounded-lg px-3 py-2" : "rounded-xl px-4 py-3"
  }`;
  const label = `block font-bold text-dark-bg mb-1 ${compact ? "text-xs" : "text-sm"}`;
  const border = (key) => (form.errors[key] ? "border-red-400" : "border-gray-200");
  const id = (key) => `${idPrefix}-${key}`;

  const errorFor = (key) =>
    form.errors[key] && (
      <p id={`${id(key)}-error`} className="mt-1 text-xs font-medium text-red-600">
        {form.errors[key]}
      </p>
    );
  const aria = (key) => ({
    "aria-invalid": form.errors[key] ? true : undefined,
    "aria-describedby": form.errors[key] ? `${id(key)}-error` : undefined,
  });

  if (form.status === "sent") {
    return (
      <div role="status" className={`flex flex-col items-center text-center ${compact ? "py-6" : "py-12"}`}>
        <span className="mb-5 flex h-16 w-16 items-center justify-center rounded-[1.25rem] bg-primary">
          <CheckCircle2 className="h-8 w-8 text-dark-bg" />
        </span>
        <h3 className="text-2xl font-bold text-dark-bg">Message received</h3>
        <p className="mt-2 max-w-sm text-sm leading-relaxed text-gray-600">
          Thank you for reaching out to EXA Engineering. Our team will get
          back to you within one working day.
        </p>
        <button
          type="button"
          onClick={form.reset}
          className="mt-6 rounded-full border border-dark-bg px-6 py-2.5 text-sm font-bold text-dark-bg transition-colors hover:bg-dark-bg hover:text-white"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={form.submit} noValidate className={`relative ${compact ? "space-y-2.5" : "space-y-4"}`}>
      {/* Honeypot — hidden from people, tempting to bots */}
      <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor={id("website")}>Website</label>
        <input id={id("website")} type="text" tabIndex={-1} autoComplete="off" {...form.bind("website")} />
      </div>

      <div>
        <label htmlFor={id("name")} className={label}>Your Name *</label>
        <input
          id={id("name")}
          type="text"
          autoComplete="name"
          placeholder="Your full name"
          required
          className={`${field} ${border("name")}`}
          {...aria("name")}
          {...form.bind("name")}
        />
        {errorFor("name")}
      </div>

      <div className={`grid gap-x-4 sm:grid-cols-2 ${compact ? "gap-y-2.5" : "gap-y-4"}`}>
        <div>
          <label htmlFor={id("email")} className={label}>Email</label>
          <input
            id={id("email")}
            type="email"
            autoComplete="email"
            placeholder="you@company.com"
            className={`${field} ${border("email")}`}
            {...aria("email")}
            {...form.bind("email")}
          />
          {errorFor("email")}
        </div>
        <div>
          <label htmlFor={id("phone")} className={label}>Phone / WhatsApp</label>
          <input
            id={id("phone")}
            type="tel"
            autoComplete="tel"
            placeholder="+92 300 1234567"
            className={`${field} ${border("phone")}`}
            {...aria("phone")}
            {...form.bind("phone")}
          />
          {errorFor("phone")}
        </div>
      </div>

      {!compact && (
        <div>
          <label htmlFor={id("subject")} className={label}>What do you need?</label>
          <select
            id={id("subject")}
            className={`${field} ${border("subject")}`}
            name="subject"
            value={form.values.subject}
            onChange={(e) => form.setField("subject", e.target.value)}
          >
            <option value="">Select a service</option>
            {subjects.map((s, i) => (
              <option key={`${s}-${i}`} value={s}>{s}</option>
            ))}
          </select>
        </div>
      )}

      <div>
        <label htmlFor={id("message")} className={label}>Message *</label>
        <textarea
          id={id("message")}
          rows={compact ? 3 : 4}
          placeholder="Tell us about your site, your monthly bill, and your timeline."
          required
          className={`${field} resize-none ${border("message")}`}
          {...aria("message")}
          {...form.bind("message")}
        />
        {errorFor("message")}
      </div>

      {form.error && (
        <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-sm font-medium text-red-700">
          {form.error}
        </p>
      )}

      <button
        type="submit"
        disabled={sending}
        className={`inline-flex items-center justify-center gap-2 font-bold transition disabled:cursor-not-allowed disabled:opacity-70 ${
          compact
            ? "mt-1 w-full rounded-lg bg-primary py-2.5 text-sm text-dark-bg hover:bg-primary-hover"
            : "rounded-full bg-dark-bg px-8 py-3 text-white hover:bg-primary hover:text-dark-bg"
        }`}
      >
        {sending ? (
          <>Sending <Loader2 className="h-4 w-4 animate-spin" /></>
        ) : (
          <>{submitLabel} <ArrowUpRight className="h-4 w-4" /></>
        )}
      </button>
    </form>
  );
}
