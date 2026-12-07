import type { ReactNode } from "react";
import s from "./home-next.module.css";
import v from "./home-sections.module.css";

// One copy of the three steps, shown on the homepage and on Services.
const steps = [
  {
    n: "1",
    title: "Identify the opportunity.",
    text: "Understand the business strategy, assess the strongest opportunities and agree where AI deserves investment.",
  },
  {
    n: "2",
    title: "Build the solution.",
    text: "Agree objectives, scope, investment, responsibilities and measures of success. Design, build and lead implementation.",
  },
  {
    n: "3",
    title: "Embed it in the business.",
    text: "Work alongside existing teams, report progress directly to leadership, measure results and agree the next priorities.",
  },
];

export function HowWeWork({ children }: { children?: ReactNode }) {
  return (
    <section className={s.section} id="how" data-hn-how>
      <div className={s.frame}>
        <h2 className={s.title} data-hn-wipe>
          How we work
          <i className={s.mark} aria-hidden="true" />
        </h2>
        <div className={v.stepper}>
          <div className={v.track} aria-hidden="true">
            <i data-hn-progress />
          </div>
          <ol className={v.stepList}>
            {steps.map((step) => (
              <li
                key={step.n}
                className={`${s.step} ${v.stepItem}`}
                data-hn-step
              >
                <p className={`${s.stepNumber} ${v.node}`}>{step.n}</p>
                <h3 className={`${s.heading} ${v.bold}`}>{step.title}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
        {children}
      </div>
    </section>
  );
}
