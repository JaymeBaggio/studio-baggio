"use client";

import { useState } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import w from "./services-next.module.css";

export type Faq = { question: string; answer: string };

// Every question is always shown; only its answer folds. The answers are in the page from the
// first byte, open or closed, so they match the FAQ markup search engines read.
export function Faqs({ items }: { items: Faq[] }) {
  const [open, setOpen] = useState<number[]>([]);

  return (
    <div className={w.faqList} data-hn-group>
      {items.map((item, index) => {
        const isOpen = open.includes(index);
        return (
          <div key={item.question} className={w.faq} data-open={isOpen} data-hn-item>
            <h3>
              <button
                type="button"
                id={`faq-question-${index}`}
                className={w.faqQuestion}
                aria-expanded={isOpen}
                aria-controls={`faq-answer-${index}`}
                onClick={() =>
                  setOpen((now) => (isOpen ? now.filter((n) => n !== index) : [...now, index]))
                }
              >
                <span>{item.question}</span>
                <span className={w.faqIcon} aria-hidden="true" />
              </button>
            </h3>
            <div
              id={`faq-answer-${index}`}
              role="region"
              aria-labelledby={`faq-question-${index}`}
              className={w.faqAnswer}
              inert={!isOpen}
              onTransitionEnd={(event) => {
                // The page is a different height now; scroll-linked motion measures again.
                if (event.propertyName === "grid-template-rows")
                  window.requestAnimationFrame(() => ScrollTrigger.refresh());
              }}
            >
              <div>
                <p>{item.answer}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
