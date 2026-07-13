"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { Info } from "lucide-react";
import MindRMascot from "@/components/mascot/MindRMascot";
import Button from "@/components/ui/Button";
import { useToast } from "@/components/ui/Toast";

export default function LoginForm() {
  const [notice, setNotice] = useState(false);
  const showToast = useToast();

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setNotice(true);
  };

  return (
    <div className="rounded-3xl border border-seam bg-charcoal p-7 shadow-lift sm:p-9">
      <div className="mb-6 flex flex-col items-center text-center">
        <MindRMascot state="idle" size={84} />
        <h1 className="mt-4 font-display text-3xl font-bold text-snow">Welcome Back</h1>
        <p className="mt-1.5 text-fog">Log in to your MindR account.</p>
      </div>

      {notice && (
        <p
          role="status"
          className="mb-5 flex items-start gap-2.5 rounded-xl border border-pulse/40 bg-pulse/10 p-4 text-snow"
        >
          <Info className="mt-0.5 h-5 w-5 shrink-0 text-pulse" aria-hidden="true" />
          Account access will be connected in the next build phase.
        </p>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="login-email" className="mb-1.5 block font-semibold text-snow">
            Email address
          </label>
          <input
            id="login-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            className="min-h-[52px] w-full rounded-xl border border-seam bg-surface px-4 text-snow"
          />
        </div>
        <div>
          <label htmlFor="login-password" className="mb-1.5 block font-semibold text-snow">
            Password
          </label>
          <input
            id="login-password"
            name="password"
            type="password"
            required
            autoComplete="current-password"
            className="min-h-[52px] w-full rounded-xl border border-seam bg-surface px-4 text-snow"
          />
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <label className="flex items-center gap-2.5 text-snow/90">
            <input
              type="checkbox"
              name="remember"
              className="h-5 w-5 rounded border-seam bg-surface accent-[#4DA3FF]"
            />
            Remember me
          </label>
          <button
            type="button"
            onClick={() => setNotice(true)}
            className="rounded font-medium text-pulse-soft hover:text-pulse"
          >
            Forgot password?
          </button>
        </div>
        <Button type="submit" className="w-full" size="lg">
          Log In
        </Button>
      </form>

      <div className="my-6 flex items-center gap-4" aria-hidden="true">
        <span className="h-px flex-1 bg-white/10" />
        <span className="text-sm text-fog">or</span>
        <span className="h-px flex-1 bg-white/10" />
      </div>

      <Button
        variant="secondary"
        className="w-full"
        onClick={() => showToast("Google sign-in arrives with the next build phase.", "info")}
      >
        {/* Simple neutral "G" mark placeholder */}
        <span
          aria-hidden="true"
          className="flex h-6 w-6 items-center justify-center rounded-full bg-snow font-bold text-night"
        >
          G
        </span>
        Continue with Google
      </Button>

      <p className="mt-6 text-center text-fog">
        New to MindR?{" "}
        <Link href="/create" className="rounded font-semibold text-pulse-soft hover:text-pulse">
          Create your first video
        </Link>
      </p>
    </div>
  );
}
