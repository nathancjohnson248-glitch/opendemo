"use client";

import { useRef, useState } from "react";

const Lock = () => (
  <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
    <rect x="4" y="10" width="16" height="11" rx="2" />
    <path d="M8 10V7a4 4 0 0 1 8 0v3" />
  </svg>
);

export function SignInForm() {
  const [sentTo, setSentTo] = useState("");
  const [checking, setChecking] = useState(false);
  const [sending, setSending] = useState(false);
  const [wrong, setWrong] = useState(false);
  const [sendError, setSendError] = useState("");
  const boxes = useRef<(HTMLInputElement | null)[]>([]);

  async function send(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const email = (
      event.currentTarget.elements.namedItem("email") as HTMLInputElement
    ).value.trim();
    setSending(true);
    setSendError("");
    try {
      const res = await fetch("/api/otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      if (res.ok) setSentTo(email);
      else setSendError("Could not send the code. Try again.");
    } catch {
      setSendError("Could not send the code. Try again.");
    }
    setSending(false);
  }

  function onDigit(i: number, e: React.ChangeEvent<HTMLInputElement>) {
    const v = e.target.value.replace(/\D/g, "");
    if (v.length > 1) {
      const digits = v.slice(0, 6).split("");
      digits.forEach((d, j) => {
        const box = boxes.current[i + j];
        if (box) box.value = d;
      });
      boxes.current[Math.min(i + digits.length, 5)]?.focus();
      if (digits.length === 6) setTimeout(check, 50);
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
      <div className="od-form">
        <h1>Check your email</h1>
        <p className="od-form-sub">
          We sent a six-digit code to <b>{sentTo}</b>. It expires in ten
          minutes.
        </p>
        <div className={`od-codes${wrong ? " od-codes--wrong" : ""}`}>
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
              autoFocus={i === 0}
            />
          ))}
        </div>
        <button
          type="button"
          className="od-cta"
          onClick={check}
          disabled={checking}
        >
          {checking ? "Verifying…" : "Sign in"}
        </button>
        <p className="od-form-note">
          No email?{" "}
          <button
            type="button"
            className="od-linklike"
            onClick={() => setSentTo("")}
          >
            Send it again
          </button>
        </p>
      </div>
    );
  }

  return (
    <form className="od-form" onSubmit={send}>
      <h1>Sign in to opendemo</h1>
      <p className="od-form-sub">
        Passwordless. Enter your email and we send you a six-digit code.
      </p>
      <label className="od-field">
        <span>Email</span>
        <input
          type="email"
          name="email"
          placeholder="you@studio.com"
          autoComplete="email"
          required
        />
      </label>
      <button type="submit" className="od-cta" disabled={sending}>
        {sending ? "Sending…" : "Continue with email"}
      </button>
      {sendError && (
        <p className="od-form-error" role="alert">
          {sendError}
        </p>
      )}
      <p className="od-form-note">
        <Lock /> New here? Cloud starts with a license key.{" "}
        <a href="/#pricing">See pricing</a>
      </p>
    </form>
  );
}
