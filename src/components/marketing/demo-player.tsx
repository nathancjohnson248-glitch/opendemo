"use client";
import { useState } from "react";

type Step = {
  frame: string;
  alt: string;
  hotspot: { left: string; top: string };
  title: string;
  body: string;
};

const steps: Step[] = [
  {
    frame: "/frames/f1.jpg",
    alt: "supademo.com homepage",
    hotspot: { left: "50%", top: "44%" },
    title: "This is Supademo's own homepage",
    body: "Captured live, replayed in opendemo. Every pixel real.",
  },
  {
    frame: "/frames/f2.jpg",
    alt: "supademo.com features page",
    hotspot: { left: "50%", top: "48%" },
    title: "Their features page, one click later",
    body: "Steps advance on the viewer's click. Nobody watches passively.",
  },
  {
    frame: "/frames/f3.jpg",
    alt: "supademo.com pricing page",
    hotspot: { left: "50%", top: "46%" },
    title: "And their pricing page",
    body: "$38 a month. The demo you just clicked through costs $0.",
  },
];

export function DemoPlayer() {
  const [step, setStep] = useState(0);
  const s = steps[step];
  const last = step >= steps.length - 1;

  return (
    <div className="dh-player-real">
      <div className="dh-player-shot">
        {steps.map((st, i) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={i}
            src={st.frame}
            alt={st.alt}
            aria-hidden={i !== step}
            style={{ opacity: i === step ? 1 : 0 }}
            className="dh-player-frame-img"
          />
        ))}
        <button
          className="dh-hotspot dh-pulse"
          style={{ left: s.hotspot.left, top: s.hotspot.top }}
          onClick={() => setStep(last ? 0 : step + 1)}
          aria-label="next step"
        />
        <div className="dh-demo-tip" style={{ left: s.hotspot.left, top: `calc(${s.hotspot.top} + 26px)` }}>
          <span className="dh-demo-tip-count">Step {step + 1} of {steps.length}</span>
          <b>{s.title}</b>
          <p>{s.body}</p>
          <div className="dh-demo-tip-actions">
            <span className="dh-demo-tip-dots">
              {steps.map((_, i) => (
                <i key={i} className={i === step ? "on" : ""} />
              ))}
            </span>
            <button onClick={() => setStep(last ? 0 : step + 1)}>
              {last ? "Replay" : "Next"}
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="m9 18 6-6-6-6" /></svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
