import type { Metadata } from "next";
import { SignInForm } from "./sign-in-form";
import { Logo } from "@/components/marketing/logo";

export const metadata: Metadata = {
  title: "Sign in | opendemo",
  description: "Sign in to opendemo cloud.",
  robots: { index: false },
};

export default function SignInPage() {
  return (
    <main className="od-auth">
      <span className="od-auth-brand">opendemo</span>
      <section className="od-auth-card">
        <div className="od-auth-top">
          <Logo size={26} />
        </div>
        <h1>Sign in to opendemo</h1>
        <p className="od-auth-sub">Enter your email and we send you a six-digit code.</p>
        <SignInForm />
        <p className="od-auth-switch">
          New here? Cloud access comes with a license key.{" "}
          <a href="/#pricing">See pricing</a>
        </p>
      </section>
      <nav className="od-auth-foot">
        <a href="/">opendemo.site</a>
        <a href="https://github.com/nathancjohnson248-glitch/opendemo">GitHub</a>
      </nav>
    </main>
  );
}
