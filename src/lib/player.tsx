"use client";
import { useState } from "react";
import type { Demo, Step } from "./demo-types";

// The real player. Rendered frames (images or DOM snapshots), clickable
// hotspots that advance steps, branching choices, and blur redactions.

export function Player({ demo }: { demo: Demo }) {
  const first = demo.steps[0];
  const [current, setCurrent] = useState<Step | undefined>(first);
  if (!current) return null;
  const index = demo.steps.indexOf(current);

  const go = (to?: string) => {
    const next = to
      ? demo.steps.find((s) => s.id === to)
      : demo.steps[Math.min(index + 1, demo.steps.length - 1)];
    if (next) setCurrent(next);
  };

  return (
    <div className="dh-player">
      <div className="dh-player-frame">
        {current.image && <img src={current.image} alt={current.title} />}
        {current.blurs.map((b, i) => (
          <div
            key={i}
            className="dh-player-blur"
            style={{ left: `${b.x}%`, top: `${b.y}%`, width: `${b.w}%`, height: `${b.h}%` }}
          />
        ))}
        {current.hotspots.map((h, i) => (
          <button
            key={i}
            className="dh-hotspot dh-pulse"
            style={{ left: `${h.x}%`, top: `${h.y}%` }}
            onClick={() => go(current.next)}
            aria-label={h.label || "next step"}
          />
        ))}
        {current.hotspots[0]?.label && (
          <div className="dh-tip" style={{ left: `${current.hotspots[0].x}%`, top: `${current.hotspots[0].y}%` }}>
            {current.hotspots[0].label}
          </div>
        )}
      </div>
      {current.choices?.length ? (
        <div className="dh-player-choices">
          {current.choices.map((c, i) => (
            <button key={i} onClick={() => go(c.to)}>{c.label}</button>
          ))}
        </div>
      ) : null}
      <div className="dh-player-bar">
        <span>Step {index + 1} of {demo.steps.length} · {current.title}</span>
        <button onClick={() => go()} disabled={index >= demo.steps.length - 1}>Next</button>
      </div>
    </div>
  );
}
