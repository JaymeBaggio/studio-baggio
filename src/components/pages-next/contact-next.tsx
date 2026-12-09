"use client";

import { Mail, MapPin } from "lucide-react";
import { useState, type FormEvent } from "react";
import { contactPage, footer } from "@/content/site";
import { contactSchema } from "@/lib/contact-schema";
import { identifyVisitor, postHogDistinctId } from "@/lib/posthog";
import { HomeNextMotion } from "@/components/home-next/home-next-motion";
import s from "@/components/home-next/home-next.module.css";
import a from "./pages-next.module.css";

// The Contact page: the page's own words and where to write on the left; on the right a short form
// with nothing to pick from. It sends to the same endpoint as the booking questions.

type Status = "idle" | "sending" | "sent" | "error";
type Values = { name: string; email: string; business: string; website: string; brief: string };

const empty: Values = { name: "", email: "", business: "", website: "", brief: "" };
const failed = "The form could not send. Email jayme@studiobaggio.ai directly.";

// The company's registered office, as the footer gives it.
const office = footer.registration.match(/Registered office: (.+?)\.?$/)?.[1] ?? "";

export function ContactNext() {
  const [values, setValues] = useState<Values>(empty);
  const [trap, setTrap] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");

  const set = (key: keyof Values) => (event: { target: { value: string } }) => {
    setValues((current) => ({ ...current, [key]: event.target.value }));
    // A field that was wrong stops saying so as soon as it is being corrected.
    if (errors[key]) setErrors(({ [key]: _gone, ...rest }) => rest);
  };

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    if (status === "sending") return;
    const parsed = contactSchema.safeParse({ ...values, workTypes: [], need: "", timing: "", companyUrl: trap });
    if (!parsed.success) {
      const found: Record<string, string> = {};
      parsed.error.issues.forEach((issue) => {
        const key = String(issue.path[0]);
        if (!found[key]) found[key] = issue.message;
      });
      setErrors(found);
      return;
    }
    setErrors({});
    setStatus("sending");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...parsed.data, posthogDistinctId: postHogDistinctId() })
      });
      const data = (await response.json().catch(() => ({}))) as { message?: string };
      if (!response.ok) {
        setStatus("error");
        setMessage(data.message || failed);
        return;
      }
      identifyVisitor(parsed.data.email, { name: parsed.data.name, firm_name: parsed.data.business, source: "Website enquiry" });
      setStatus("sent");
    } catch {
      setStatus("error");
      setMessage(failed);
    }
  }

  const field = (key: keyof Values, label: string, required: boolean, props: Record<string, string> = {}) => (
    <div className={s.field}>
      <label htmlFor={`contact-${key}`}>
        {label}
        {required ? <span aria-hidden="true"> *</span> : null}
      </label>
      <input
        id={`contact-${key}`}
        value={values[key]}
        onChange={set(key)}
        required={required}
        aria-invalid={errors[key] ? true : undefined}
        aria-describedby={errors[key] ? `contact-${key}-error` : undefined}
        {...props}
      />
      {errors[key] ? (
        <p className={s.fieldError} id={`contact-${key}-error`}>
          {errors[key]}
        </p>
      ) : null}
    </div>
  );

  return (
    <div className={`${s.page} ${a.contact}`} data-contact>
      <HomeNextMotion />
      <div className={`${s.frame} ${a.contactGrid}`}>
        <div className={a.contactWords}>
          <h1 className={a.h1} data-hn-wipe>
            {contactPage.eyebrow}
            <i className={s.mark} aria-hidden="true" />
          </h1>
          <p className={`${s.heading} ${a.in} ${a.in2}`}>{contactPage.body}</p>
          <ul className={`${a.ways} ${a.in} ${a.in2}`}>
            <li className={a.way}>
              <Mail aria-hidden="true" strokeWidth={1.75} />
              <a href={`mailto:${contactPage.email}`}>{contactPage.email}</a>
            </li>
            {office ? (
              <li className={a.way}>
                <MapPin aria-hidden="true" strokeWidth={1.75} />
                <p>
                  {footer.company}
                  <br />
                  {office}
                </p>
              </li>
            ) : null}
          </ul>
        </div>

        {status === "sent" ? (
          <div className={`${s.card} ${a.form}`} role="status">
            <h2 className={s.heading}>
              Enquiry sent
              <i className={s.mark} aria-hidden="true" />
            </h2>
            <p>Thank you for your enquiry. We&apos;ll review your details and be in touch with next steps.</p>
          </div>
        ) : (
          <form className={`${s.card} ${a.form} ${a.in} ${a.in3}`} onSubmit={onSubmit} noValidate>
            <div className={a.trap} aria-hidden="true">
              <label htmlFor="contact-company-url">Company URL</label>
              <input id="contact-company-url" tabIndex={-1} autoComplete="off" value={trap} onChange={(event) => setTrap(event.target.value)} />
            </div>
            <div className={a.pair}>
              {field("name", "Name", true, { autoComplete: "name" })}
              {field("email", "Email", true, { type: "email", autoComplete: "email" })}
            </div>
            <div className={a.pair}>
              {field("business", "Company name", true, { autoComplete: "organization" })}
              {field("website", "Website", false, { autoComplete: "url", inputMode: "url", placeholder: "https://" })}
            </div>
            <div className={s.field}>
              <label htmlFor="contact-brief">Brief</label>
              <textarea
                id="contact-brief"
                value={values.brief}
                onChange={set("brief")}
                placeholder="A few lines on what you need."
                aria-invalid={errors.brief ? true : undefined}
                aria-describedby={errors.brief ? "contact-brief-error" : undefined}
              />
              {errors.brief ? (
                <p className={s.fieldError} id="contact-brief-error">
                  {errors.brief}
                </p>
              ) : null}
            </div>
            <div className={a.formFoot}>
              <button type="submit" className={`${s.button} ${a.call}`} disabled={status === "sending"} data-busy={status === "sending" ? "true" : undefined}>
                <span className={s.buttonLabel}>
                  <span>{status === "sending" ? "Sending" : "Send enquiry"}</span>
                </span>
              </button>
              {status === "error" ? (
                <p className={s.fieldError} role="alert">
                  {message}
                </p>
              ) : null}
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
