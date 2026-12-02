"use client";

import { useState } from "react";

type Step = {
  nav: string;
  hotspot: { left?: string; right?: string; top: string };
  tip: string;
  cards: string[];
  bars: number[];
};

const steps: Step[] = [
  {
    nav: "Analytics",
    hotspot: { left: "44%", top: "34%" },
    tip: "Your revenue, live",
    cards: ["$48.2k", "1,284", "3.9%"],
    bars: [34, 42, 30, 55, 40, 48, 62, 44, 58, 66, 52, 70],
  },
  {
    nav: "Analytics",
    hotspot: { right: "12%", top: "18%" },
    tip: "Filter by channel",
    cards: ["$27.9k", "58%", "$37.55"],
    bars: [50, 44, 60, 38, 52, 68, 46, 72, 55, 63, 74, 80],
  },
  {
    nav: "Customers",
    hotspot: { left: "18%", top: "48%" },
    tip: "Every account, one list",
    cards: ["2,041", "312", "96.2%"],
    bars: [20, 28, 36, 30, 44, 38, 50, 46, 58, 52, 64, 60],
  },
  {
    nav: "Customers",
    hotspot: { left: "55%", top: "62%" },
    tip: "Click any row to open it",
    cards: ["$4.1k", "8", "12d"],
    bars: [60, 52, 66, 48, 70, 56, 76, 62, 80, 68, 84, 74],
  },
  {
    nav: "Reports",
    hotspot: { left: "30%", top: "26%" },
    tip: "Schedule weekly sends",
    cards: ["Mon", "9:00", "PDF"],
    bars: [40, 48, 36, 54, 42, 58, 46, 62, 50, 66, 54, 70],
  },
  {
    nav: "Reports",
    hotspot: { right: "20%", top: "55%" },
    tip: "Share a live link",
    cards: ["Live", "0 setup", "∞"],
    bars: [70, 62, 78, 66, 82, 70, 86, 74, 90, 78, 94, 84],
  },
];

export function DemoPlayer() {
  const [step, setStep] = useState(0);
  const s = steps[step];

  return (
    <>
      <div className="dh-screen-body">
        <div className="dh-screen-side">
          <div className="logo-line" />
          {["Overview", "Analytics", "Customers", "Reports"].map((n) => (
            <div key={n} className={"nav-item" + (n === s.nav ? " active" : "")}>
              {n}
            </div>
          ))}
        </div>
        <div className="dh-screen-main">
          <div className="dh-screen-title" />
          <div className="dh-screen-cards">
            {s.cards.map((v, i) => (
              <div key={i} className="dh-screen-card">
                <div className="k" />
                <div className="dh-card-value">{v}</div>
              </div>
            ))}
          </div>
          <div className="dh-screen-chart">
            <div className="bars">
              {s.bars.map((h, i) => (
                <i key={i} style={{ height: `${h}%` }} />
              ))}
            </div>
          </div>
        </div>
        <button
          className="dh-hotspot"
          style={{ ...s.hotspot, position: "absolute" }}
          aria-label="Next step"
          onClick={() => setStep((step + 1) % steps.length)}
        />
        <div className="dh-tip" style={{ ...s.hotspot, position: "absolute" }}>
          {s.tip}
        </div>
      </div>
      <div className="dh-screen-steps">
        <span>
          Step {step + 1} of {steps.length} · {s.tip}
        </span>
        <button className="next" onClick={() => setStep((step + 1) % steps.length)}>
          Next →
        </button>
      </div>
    </>
  );
}
