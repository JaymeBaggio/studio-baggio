"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { enquiryTimings } from "@/content/site";
import { contactSchema } from "@/lib/contact-schema";
import { identifyVisitor, postHogDistinctId } from "@/lib/posthog";
import s from "./home-next.module.css";

// The enquiry form, after the reference Jayme sent (enquiry forms ranked worst to best): one simple
// question at a time, each answer a row you tap to move on, contact details last, nothing to write.
// It sends to the same endpoint as the live enquiry form; the two answers travel in its brief field.

// What a visitor can ask for: the three ways of working and the direct commission, named as on the homepage.
export const needs = [
  { id: "embedded", label: "Embedded AI Partner" },
  { id: "leadership", label: "AI Strategy & Implementation Leadership" },
  { id: "advisory", label: "Independent AI Advisory & Oversight" },
  { id: "specific", label: "Specific systems, software and research" },
  { id: "not-sure", label: "Not sure yet" }
] as const;

const questions = ["How can we help?", "When would you like to start?", "Where should we reply?"] as const;

type Status = "idle" | "sending" | "sent" | "error";

function Rows({ label, options, value, onPick }: { label: string; options: readonly string[]; value: string; onPick: (value: string) => void }) {
  return (
    <div className={s.rows} role="radiogroup" aria-label={label}>
      {options.map((option) => (
        <button key={option} type="button" role="radio" className={s.rowChoice} aria-checked={value === option} onClick={() => onPick(option)}>
          {option}
        </button>
      ))}
    </div>
  );
}

// On its own page the form is a card and its question is the page's heading. In the panel that opens
// from "Enquire now" it is the panel's body, and `initialNeed` carries an answer already given.
export function EnquireFlow({ inPanel = false, initialNeed }: { inPanel?: boolean; initialNeed?: string }) {
  const given = needs.find((option) => option.id === initialNeed);
  const [step, setStep] = useState(given ? 1 : 0);
  const [need, setNeed] = useState<string>(given ? given.label : "");
  const Question = inPanel ? "h3" : "h1";
  const shell = inPanel ? s.flowPanel : `${s.card} ${s.flow}`;
  const [timing, setTiming] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [business, setBusiness] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");
  const heading = useRef<HTMLHeadingElement>(null);
  const moved = useRef(false);
  const advance = useRef(0);

  // Arriving from one of the three ways of working: that answer is already given, so start at the next question.
  useEffect(() => {
    if (inPanel) return;
    const requested = new URLSearchParams(window.location.search).get("need");
    const found = needs.find((option) => option.id === requested);
    if (!found) return;
    // Read once after hydration, so the server and first client render match.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setNeed(found.label);
    setStep(1);
  }, [inPanel]);

  // After a step change, put keyboard and screen-reader users at the new question.
  useEffect(() => {
    if (moved.current) heading.current?.focus();
  }, [step]);

  useEffect(() => () => window.clearTimeout(advance.current), []);

  const go = (next: number) => {
    moved.current = true;
    setStep(next);
  };

  // A tap shows as chosen for a moment, then the next question comes in.
  const choose = (set: (value: string) => void, value: string, next: number) => {
    set(value);
    window.clearTimeout(advance.current);
    advance.current = window.setTimeout(() => go(next), 180);
  };

  async function send() {
    const brief = [need ? `Needs: ${need}.` : "", timing ? `Start: ${timing}.` : ""].filter(Boolean).join(" ");
    const parsed = contactSchema.safeParse({ name, email, business, website: "", workTypes: [], brief, timing, companyUrl: "" });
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
        setMessage(data.message || "The form could not send. Email jayme@studiobaggio.ai directly.");
        return;
      }
      identifyVisitor(parsed.data.email, { name: parsed.data.name, firm_name: parsed.data.business, source: "Website enquiry" });
      setStatus("sent");
    } catch {
      setStatus("error");
      setMessage("The form could not send. Email jayme@studiobaggio.ai directly.");
    }
  }

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    if (status === "sending" || step < questions.length - 1) return;
    void send();
  }

  if (status === "sent") {
    return (
      <div className={shell} role="status">
        <Question className={s.heading}>
          Enquiry sent
          <i className={s.mark} aria-hidden="true" />
        </Question>
        <p>Thank you for your enquiry. We&apos;ll review your details and be in touch with next steps.</p>
      </div>
    );
  }

  return (
    <form className={shell} onSubmit={onSubmit} noValidate>
      <div className={s.flowProgress} role="progressbar" aria-valuemin={1} aria-valuemax={questions.length} aria-valuenow={step + 1} aria-label="Progress">
        {questions.map((label, index) => (
          <i key={label} data-done={index <= step ? "true" : "false"} />
        ))}
      </div>
      <p className={s.grey}>
        Step {step + 1} of {questions.length}
      </p>

      <div className={s.flowStep} key={step}>
        <Question className={s.heading} tabIndex={-1} ref={heading}>
          {questions[step]}
        </Question>

        {step === 0 ? (
          <Rows label={questions[0]} options={needs.map((option) => option.label)} value={need} onPick={(value) => choose(setNeed, value, 1)} />
        ) : null}

        {step === 1 ? <Rows label={questions[1]} options={enquiryTimings} value={timing} onPick={(value) => choose(setTiming, value, 2)} /> : null}

        {step === 2 ? (
          <div className={s.fields}>
            <div className={s.field}>
              <label htmlFor="hn-name">Name</label>
              <input
                id="hn-name"
                autoComplete="name"
                value={name}
                onChange={(event) => setName(event.target.value)}
                aria-invalid={errors.name ? true : undefined}
                aria-describedby={errors.name ? "hn-name-error" : undefined}
              />
              {errors.name ? (
                <p className={s.fieldError} id="hn-name-error">
                  {errors.name}
                </p>
              ) : null}
            </div>
            <div className={s.field}>
              <label htmlFor="hn-email">Email</label>
              <input
                id="hn-email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                aria-invalid={errors.email ? true : undefined}
                aria-describedby={errors.email ? "hn-email-error" : undefined}
              />
              {errors.email ? (
                <p className={s.fieldError} id="hn-email-error">
                  {errors.email}
                </p>
              ) : null}
            </div>
            <div className={s.field}>
              <label htmlFor="hn-business">Company name</label>
              <input
                id="hn-business"
                autoComplete="organization"
                value={business}
                onChange={(event) => setBusiness(event.target.value)}
                aria-invalid={errors.business ? true : undefined}
                aria-describedby={errors.business ? "hn-business-error" : undefined}
              />
              {errors.business ? (
                <p className={s.fieldError} id="hn-business-error">
                  {errors.business}
                </p>
              ) : null}
            </div>
          </div>
        ) : null}
      </div>

      {step > 0 ? (
        <div className={s.flowFoot}>
          <button type="button" className={s.flowBack} onClick={() => go(step - 1)}>
            Back
          </button>
          {step === 2 ? (
            <div className={s.flowNext}>
              {status === "error" ? (
                <p className={s.fieldError} role="alert">
                  {message}
                </p>
              ) : null}
              <button type="submit" className={s.button} disabled={status === "sending"} data-busy={status === "sending" ? "true" : undefined}>
                <span className={s.buttonLabel}>
                  <span>{status === "sending" ? "Sending" : "Send enquiry"}</span>
                </span>
              </button>
            </div>
          ) : null}
        </div>
      ) : null}
    </form>
  );
}
