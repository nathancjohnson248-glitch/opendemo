"use client";

import { useState } from "react";

export function SignInForm() {
  const [sentTo, setSentTo] = useState("");

  function send(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const email = (
      event.currentTarget.elements.namedItem("email") as HTMLInputElement
    ).value.trim();
    setSentTo(email);
  }

  return (
    <form className="dh-signcard-body" onSubmit={send}>
      <h2>Sign in</h2>
      <p>Enter your email and we will send you a sign-in link.</p>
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
      <button type="submit">Email me a sign-in link</button>
      {sentTo && (
        <p className="dh-signcard-note" role="status">
          Check {sentTo} for your link.
        </p>
      )}
      <div className="dh-signcard-divider">or</div>
      <button type="button" className="dh-signcard-google" disabled title="Google sign-in arrives with cloud launch">
        <svg width="14" height="14" viewBox="0 0 24 24" aria-hidden>
          <path fill="#4285F4" d="M23.5 12.3c0-.9-.1-1.5-.3-2.2H12v4.1h6.6c-.2 1.1-.9 2.7-2.5 3.8l3.9 3c2.3-2.1 3.5-5.2 3.5-8.7z"/>
          <path fill="#34A853" d="M12 24c3.2 0 6-1.1 7.9-2.9l-3.9-3c-1 .7-2.4 1.2-4 1.2-3.1 0-5.7-2.1-6.6-4.9l-4 3.1C3.4 21.4 7.4 24 12 24z"/>
          <path fill="#FBBC05" d="M5.4 14.4c-.2-.7-.4-1.5-.4-2.4s.2-1.7.4-2.4l-4-3.1C.5 8.3 0 10.1 0 12s.5 3.7 1.4 5.5l4-3.1z"/>
          <path fill="#EA4335" d="M12 4.7c1.8 0 3 .8 3.7 1.4l3.6-3.5C17.9.9 15.2 0 12 0 7.4 0 3.4 2.6 1.4 6.5l4 3.1c.9-2.8 3.5-4.9 6.6-4.9z"/>
        </svg>
        Continue with Google
      </button>
    </form>
  );
}
