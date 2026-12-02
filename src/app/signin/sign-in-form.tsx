"use client";

import { useRef, useState } from "react";

export function SignInForm() {
  const [sentTo, setSentTo] = useState("");
  const [checking, setChecking] = useState(false);
  const [wrong, setWrong] = useState(false);
  const boxes = useRef<(HTMLInputElement | null)[]>([]);

  const [sendError, setSendError] = useState("");

  async function send(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const email = (
      event.currentTarget.elements.namedItem("email") as HTMLInputElement
    ).value.trim();
    const res = await fetch("/api/otp", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email }),
    });
    if (res.ok) setSentTo(email);
    else setSendError("Could not send the code. Try again.");
  }

  function onDigit(i: number, e: React.ChangeEvent<HTMLInputElement>) {
    const v = e.target.value.replace(/\D/g, "");
    if (v.length > 1) {
      // paste fills every box
      const digits = v.slice(0, 6).split("");
      digits.forEach((d, j) => {
        const box = boxes.current[i + j];
        if (box) box.value = d;
      });
      const next = boxes.current[Math.min(i + digits.length, 5)];
      next?.focus();
      return;
    }
    e.target.value = v;
    if (v) boxes.current[i + 1]?.focus();
  }

  function onKey(i: number, e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Backspace" && !e.currentTarget.value) {
      boxes.current[i - 1]?.focus();
    }
  }

  async function check() {
    const code = boxes.current.map((b) => b?.value || "").join("");
    if (code.length !== 6) return;
    setChecking(true);
    setWrong(false);
    const res = await fetch("/api/otp", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: sentTo, code }),
    });
    setChecking(false);
    if (res.ok) {
      window.location.href = "/";
      return;
    }
    setWrong(true);
    boxes.current.forEach((b) => {
      if (b) b.value = "";
    });
    boxes.current[0]?.focus();
  }

  if (sentTo) {
    return (
      <div className="dh-signcard-body">
        <h2>Check your email</h2>
        <p>We sent a six-digit code to {sentTo}.</p>
        <div className={`dh-codeboxes${wrong ? " dh-codeboxes--wrong" : ""}`}>
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <input
              key={i}
              ref={(el) => {
                boxes.current[i] = el;
              }}
              inputMode="numeric"
              autoComplete={i === 0 ? "one-time-code" : "off"}
              maxLength={6}
              aria-label={`Digit ${i + 1}`}
              onChange={(e) => onDigit(i, e)}
              onKeyDown={(e) => onKey(i, e)}
              onAnimationEnd={() => setWrong(false)}
            />
          ))}
        </div>
        <button type="button" onClick={check} disabled={checking}>
          {checking ? "Checking…" : "Verify"}
        </button>
        <p className="dh-signcard-note">
          No email?{" "}
          <button
            type="button"
            className="dh-linklike"
            onClick={() => setSentTo("")}
          >
            Send it again
          </button>
        </p>
      </div>
    );
  }

  return (
    <form className="dh-signcard-body" onSubmit={send}>
      <h2>Sign in</h2>
      <p>Enter your email and we will send you a six-digit code.</p>
      <label>
        <span>Email</span>
        <input
          type="email"
          name="email"
          placeholder="name@studio.co"
          autoComplete="email"
          required
        />
      </label>
      <button type="submit">Email me a code</button>
      {sendError && <p className="dh-signcard-note" role="alert">{sendError}</p>}
    </form>
  );
}
