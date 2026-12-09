"use client";

import { useEffect, useId, useState, type FormEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { privateDataset, type PrivateDatasetContent } from "@/content/private-dataset";
import { isWorkEmail } from "@/lib/dataset-interest-schema";
import { identifyVisitor, postHogDistinctId } from "@/lib/posthog";

type Status = { tone: "idle" } | { tone: "sending" } | { tone: "success" } | { tone: "error"; message: string };

type Variant = "section" | "inline";

async function submit(payload: Record<string, string>) {
  const response = await fetch("/api/dataset-interest", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(payload)
  });
  const data = (await response.json().catch(() => ({}))) as { message?: string };
  if (!response.ok) {
    throw new Error(data.message || privateDataset.failure);
  }
}

function useInterestForm(variant: Variant) {
  const [status, setStatus] = useState<Status>({ tone: "idle" });

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const values = Object.fromEntries(new FormData(form).entries()) as Record<string, string>;
    const email = (values.email || "").trim();

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus({ tone: "error", message: "Please enter a valid email address." });
      return;
    }
    if (!isWorkEmail(email)) {
      setStatus({ tone: "error", message: "Please use your work email." });
      return;
    }

    setStatus({ tone: "sending" });
    try {
      await submit({ ...values, email, variant, posthogDistinctId: postHogDistinctId() ?? "" });
      identifyVisitor(email, { source: "Dataset interest" });
      setStatus({ tone: "success" });
      form.reset();
    } catch (error) {
      setStatus({ tone: "error", message: error instanceof Error ? error.message : privateDataset.failure });
    }
  }

  return { status, onSubmit };
}

function StatusLine({ status, className = "" }: { status: Status; className?: string }) {
  if (status.tone === "success") {
    return (
      <p className={`sys-text ${className}`} role="status" aria-live="polite">
        {privateDataset.success}
      </p>
    );
  }
  if (status.tone === "error") {
    return (
      <p className={`sys-text sys-bold ${className}`} role="alert" aria-live="assertive">
        {status.message}
      </p>
    );
  }
  return null;
}

/* The card. Same object as the homepage front-door offer: 3px blue rule,
   white, hairline rows, black uppercase button, small print. On desktop it is
   fixed bottom-right and follows the reader (the audit pill is suppressed on this page);
   the reader can close it for the session. On phones it is a static card
   under the masthead, so it never covers the study. */
const DISMISS_KEY = "sb-private-dataset";

function CardBody({ onClose, id, layout = "stack", content = privateDataset }: { onClose?: () => void; id: string; layout?: "stack" | "split" | "tight"; content?: PrivateDatasetContent }) {
  const { status, onSubmit } = useInterestForm("section");
  const [openRow, setOpenRow] = useState<number | null>(null);
  const [askOpen, setAskOpen] = useState(false);
  const sending = status.tone === "sending";

  return (
    <>
            <div className={layout === "split" ? "relative grid gap-6 p-6 lg:grid-cols-2 lg:gap-12" : "relative p-6"}>
       <div>
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="sys-text sys-grey">{content.kicker}</p>
            <h2 id={`${id}-title`} className="mt-2 sys-heading">
              {content.title}
            </h2>
          </div>
          {onClose ? (
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="focus-ring -mr-1 mt-1 flex h-7 w-7 flex-none items-center justify-center text-ink/50 transition-colors hover:text-ink"
            >
              <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
                <path d="M1 1l12 12M13 1L1 13" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
              </svg>
            </button>
          ) : null}
        </div>

        <ul className="mt-4">
          {content.stats.map((stat) => (
            <li key={stat.value} className="pt-4 sys-text">
              <strong className="block sys-heading">{stat.value}</strong>
              {stat.copy}
              <span className="block sys-text sys-grey">{stat.source}</span>
            </li>
          ))}
        </ul>
       </div>

       <div className={layout === "split" ? "" : ""}>
        <div className={layout === "split" ? "" : "mt-4"}>
          {content.points.map((point, index) => {
            const isOpen = openRow === index;
            return (
              <div key={point.label} className="py-2">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`${id}-row-${index}`}
                  onClick={() => setOpenRow(isOpen ? null : index)}
                  className="focus-ring flex w-full cursor-pointer items-center justify-between gap-4 text-left sys-text sys-bold"
                >
                  <span>{point.label}</span>
                  <svg
                    className={`h-3 w-3 flex-none text-ink/50 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
                    viewBox="0 0 12 12"
                    aria-hidden="true"
                  >
                    <path d="M2 4l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
                {isOpen ? (
                  <p id={`${id}-row-${index}`} className="mt-2 sys-text sys-grey">
                    {point.copy}
                  </p>
                ) : null}
              </div>
            );
          })}
        </div>

        <p className="mt-4 sys-text sys-grey">{content.body}</p>

        <form
          className="mt-4"
          onSubmit={(event) => {
            if (!askOpen) {
              event.preventDefault();
              return;
            }
            void onSubmit(event);
          }}
          noValidate
        >
          <input
            name="companyUrl"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            className="absolute -left-[9999px] h-px w-px opacity-0"
          />
          {askOpen ? (
            <div className="flex min-h-11 items-stretch bg-[color:var(--sys-soft)]">
              <label className="flex min-w-0 flex-1 items-center">
                <span className="sr-only">Work email</span>
                <input
                  name="email"
                  type="email"
                  autoComplete="email"
                  inputMode="email"
                  placeholder="Work email"
                  required
                  autoFocus
                  className="fa3-dataset-input h-full w-full border-0 bg-transparent px-4 py-2 sys-text placeholder:text-ink/40"
                />
              </label>
              <button
                type="submit"
                disabled={sending}
                aria-label="Send"
                className="focus-ring flex w-14 flex-none items-center justify-center bg-ink text-white transition-colors hover:bg-[color:var(--sb-accent-blue)] disabled:opacity-60"
              >
                <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
                  <path d="M2 9h13M10 4l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => {
                setOpenRow(null);
                setAskOpen(true);
              }}
              className="sys-button focus-ring"
            >
              {content.button}
            </button>
          )}
          <StatusLine status={status} className="mt-3" />
        </form>
       </div>
      </div>
    </>
  );
}

export function PrivateDatasetCard({ content = privateDataset }: { content?: PrivateDatasetContent } = {}) {
  const id = useId();
  const prefersReducedMotion = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const [open, setOpen] = useState(true);
  const [boxInView, setBoxInView] = useState(false);
  const [questionsInView, setQuestionsInView] = useState(false);

  useEffect(() => {
    const questions = document.querySelector(".law-question-explorer");
    if (!questions || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      ([entry]) => setQuestionsInView(entry.isIntersecting),
      { threshold: 0 }
    );
    observer.observe(questions);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      let closed = false;
      try {
        closed = window.sessionStorage.getItem(`${DISMISS_KEY}:${content.title}`) === "1";
      } catch {
        closed = false;
      }
      setDismissed(closed);
      setMounted(true);
    });
    return () => window.cancelAnimationFrame(frame);
  }, [content.title]);

  // A study can carry more than one inline copy of the card (the law study has
  // two), so the follower steps aside while any of them is on screen. It also
  // steps aside for the report's call-to-action bands, so it never covers a link.
  useEffect(() => {
    const boxes = Array.from(document.querySelectorAll(".fa3-dataset-box, .fa3-inline-cta, [data-research-cta]"));
    if (!boxes.length || typeof IntersectionObserver === "undefined") return;
    const visible = new Set<Element>();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) visible.add(entry.target);
          else visible.delete(entry.target);
        });
        setBoxInView(visible.size > 0);
      },
      { threshold: 0.15 }
    );
    boxes.forEach((box) => observer.observe(box));
    return () => observer.disconnect();
  }, []);

  const dismiss = () => {
    setDismissed(true);
    setOpen(false);
    try {
      window.sessionStorage.setItem(`${DISMISS_KEY}:${content.title}`, "1");
    } catch {
      /* storage unavailable: the pill simply closes for this render */
    }
  };

  const transition = prefersReducedMotion
    ? { duration: 0.15 }
    : { type: "spring" as const, stiffness: 320, damping: 30 };

  return (
    <>
      {/* Desktop follower: a pill that opens into the card. */}
      <div className="pointer-events-none fixed bottom-6 right-6 z-40 hidden justify-end lg:flex">
        <AnimatePresence initial={false} mode="wait">
          {mounted && !dismissed && !questionsInView && open && !boxInView ? (
            <motion.aside
              key="card"
              initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 18, scale: prefersReducedMotion ? 1 : 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: prefersReducedMotion ? 0 : 12, transition: { duration: 0.18 } }}
              transition={transition}
              className="fa3-dataset-card sys-card pointer-events-auto relative w-[420px]"
              aria-labelledby={`${id}-title`}
            >
              <CardBody onClose={() => setOpen(false)} id={id} content={content} />
            </motion.aside>
          ) : mounted && !dismissed && !questionsInView ? (
            <motion.div
              key="pill"
              initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: prefersReducedMotion ? 0 : 8, transition: { duration: 0.15 } }}
              transition={{ ...transition, delay: 0.5 }}
              className="fa3-dataset-pill group pointer-events-auto relative"
            >
              <button
                type="button"
                onClick={() => setOpen(true)}
                aria-expanded={false}
                className="sys-card focus-ring inline-flex items-center gap-3 py-3 pl-6 pr-10 text-left"
              >
                <span
                  className="h-1.5 w-1.5 flex-none rounded-full bg-[color:var(--sb-accent-blue)]"
                  aria-hidden="true"
                />
                <span className="flex flex-col gap-1">
                  <span className="sys-text sys-bold">{content.kicker}</span>
                  <span className="sys-text sys-grey">
                    {content.pillLine}
                  </span>
                </span>
              </button>
              <button
                type="button"
                onClick={dismiss}
                aria-label="Hide"
                className="focus-ring absolute -right-2.5 -top-2.5 flex h-6 w-6 items-center justify-center rounded-full bg-white text-ink/60 shadow-sm transition-colors hover:text-ink"
              >
                <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true">
                  <path d="M1 1l8 8M9 1L1 9" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
                </svg>
              </button>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>

      {/* Phones and narrow windows: the card sits under the masthead. */}
      <section className="editorial-container pb-4 pt-10 lg:hidden" aria-labelledby={`${id}-static-title`}>
        <div className="sys-card relative">
          <CardBody id={`${id}-static`} content={content} />
        </div>
      </section>
    </>
  );
}

/* The box beside the firm results: the same card, in flow, no close. */
export function PrivateDatasetBox({ content = privateDataset }: { content?: PrivateDatasetContent } = {}) {
  const id = useId();
  return (
    <aside
      className="fa3-dataset-box sys-card"
      aria-labelledby={`${id}-title`}
    >
      <CardBody id={id} layout="tight" content={content} />
    </aside>
  );
}
