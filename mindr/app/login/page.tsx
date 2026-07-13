import type { Metadata } from "next";
import LoginForm from "@/components/login/LoginForm";

export const metadata: Metadata = {
  title: "Log In",
  description: "Sign in to MindR. Account access will be connected in the next build phase.",
};

export default function LoginPage() {
  return (
    <section className="relative overflow-hidden py-16">
      <div className="hero-grid absolute inset-0" aria-hidden="true" />
      <div className="relative mx-auto max-w-md px-4 sm:px-6">
        <LoginForm />
      </div>
    </section>
  );
}
