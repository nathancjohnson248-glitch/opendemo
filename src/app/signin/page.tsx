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
    <main className="dh-signin-page">
      <a href="/" className="dh-signin-brand">
        <Logo size={20} />
        opendemo
      </a>
      <section className="dh-signcard">
        <div className="dh-signcard-card">
          <div className="dh-signcard-top">
            <Logo size={22} />
          </div>
          <SignInForm />
        </div>
      </section>
      <p className="dh-signin-foot">
        New here? Cloud access comes with a license key.{" "}
        <a href="/#pricing">See pricing</a>
      </p>
    </main>
  );
}
