import { useCallback, useRef, useState } from "react";
import axios from "axios";

/**
 * State + submit logic for the public website contact forms.
 *
 *   const form = useInquiryForm("contact");
 *   form.values            -> { name, email, phone, subject, message, website }  (website = honeypot)
 *   form.setField(key, v)  -> updates one field and clears that field's error
 *   form.bind(key)         -> { name: key, value, onChange } for <input {...form.bind("name")} />
 *   form.submit(e)         -> async; preventDefault; POSTs JSON to /api/inquiries with `source`
 *   form.status            -> "idle" | "sending" | "sent" | "error"
 *   form.errors            -> { field: "first message" } from a 422, else {}
 *   form.error             -> general error string (network/429/500) or null
 *   form.reset()           -> back to idle with empty values
 *
 * Like the store's public POSTs it goes through axios, which sends Laravel's
 * XSRF-TOKEN cookie back as the X-XSRF-TOKEN header on same-origin requests.
 *
 * The `website` input is a honeypot: render it visually hidden with
 * tabIndex={-1} and autoComplete="off" — never show it to real visitors.
 */
const EMPTY = { name: "", email: "", phone: "", subject: "", message: "", website: "" };

const GENERIC_ERROR = "Something went wrong. Please try again.";

export default function useInquiryForm(source) {
  const [values, setValues] = useState(EMPTY);
  const [status, setStatus] = useState("idle");
  const [errors, setErrors] = useState({});
  const [error, setError] = useState(null);
  const sending = useRef(false);

  const setField = useCallback((key, value) => {
    setValues((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => {
      if (!(key in prev)) return prev;
      const next = { ...prev };
      delete next[key];
      return next;
    });
  }, []);

  const bind = (key) => ({
    name: key,
    value: values[key] ?? "",
    onChange: (e) => setField(key, e?.target ? e.target.value : e),
  });

  const reset = useCallback(() => {
    setValues(EMPTY);
    setErrors({});
    setError(null);
    setStatus("idle");
  }, []);

  const submit = async (e) => {
    e?.preventDefault?.();
    if (sending.current) return; // ignore double clicks while a request is in flight
    sending.current = true;

    setStatus("sending");
    setErrors({});
    setError(null);

    try {
      await axios.post(
        "/api/inquiries",
        { ...values, source },
        { headers: { Accept: "application/json" } },
      );
      setValues(EMPTY);
      setStatus("sent");
    } catch (err) {
      const res = err?.response;
      if (res?.status === 422 && res.data?.errors) {
        // Laravel sends { field: [messages] } — keep the first message of each.
        const fieldErrors = {};
        Object.entries(res.data.errors).forEach(([field, messages]) => {
          fieldErrors[field] = Array.isArray(messages) ? messages[0] : String(messages);
        });
        setErrors(fieldErrors);
      } else if (res?.status === 429) {
        setError("Too many requests, please try again in a minute.");
      } else if (res?.status === 419) {
        setError("Your session has expired. Please refresh the page and try again.");
      } else if (!res) {
        setError("Network error. Please check your connection and try again.");
      } else {
        setError(GENERIC_ERROR);
      }
      setStatus("error");
    } finally {
      sending.current = false;
    }
  };

  return { values, setField, bind, submit, status, errors, error, reset };
}
