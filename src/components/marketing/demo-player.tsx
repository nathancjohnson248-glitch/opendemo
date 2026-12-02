"use client";
import { useState } from "react";

type Step = {
  frame: string;
  alt: string;
  hotspot: { left: string; top: string };
  tip: string;
  caption: string;
};

const steps: Step[] = [
  {
    frame: "/frames/f1.jpg",
    alt: "supademo.com homepage",
    hotspot: { left: "50%", top: "46%" },
    tip: "This is a real capture of supademo.com",
    caption: "A demo of Supademo, made in opendemo",
  },
  {
    frame: "/frames/f2.jpg",
    alt: "supademo.com features page",
    hotspot: { left: "50%", top: "50%" },
    tip: "Every frame is a real page, clicked live",
    caption: "Clicking through to their features page",
  },
  {
    frame: "/frames/f3.jpg",
    alt: "supademo.com pricing page",
    hotspot: { left: "50%", top: "48%" },
    tip: "$40+/mo for what you just used, free",
    caption: "And their pricing page. You get the idea.",
  },
];

export function DemoPlayer() {
  const [step, setStep] = useState(0);
  const s = steps[step];
  const last = step >= steps.length - 1;

  return (
    <div className="dh-player-real">
      <div className="dh-player-shot">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img key={step} src={s.frame} alt={s.alt} />
        <button
          className="dh-hotspot dh-pulse"
          style={{ left: s.hotspot.left, top: s.hotspot.top }}
          onClick={() => setStep(last ? 0 : step + 1)}
          aria-label="next step"
        />
        <div className="dh-tip" style={{ left: s.hotspot.left, top: s.hotspot.top }}>
          {s.tip}
        </div>
      </div>
      <div className="dh-player-bar">
        <span>Step {step + 1} of {steps.length} · {s.caption}</span>
        <button onClick={() => setStep(last ? 0 : step + 1)}>{last ? "Replay" : "Next"}</button>
      </div>
    </div>
  );
}
