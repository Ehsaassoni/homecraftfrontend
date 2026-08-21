"use client";

import { useState } from "react";
import { forgotPassword } from "@/lib/auth";
import { AuthLayout } from "@/components/AuthLayout";
import { FormField, inputClass, primaryButtonClass } from "@/components/FormField";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [pending, setPending] = useState(false);
  const [sent, setSent] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setPending(true);
    await forgotPassword(email).catch(() => {});
    setPending(false);
    setSent(true);
  }

  if (sent) {
    return (
      <AuthLayout>
        <h1 className="font-display text-2xl">Check your email</h1>
        <p className="mt-3 text-sm text-ink-muted">
          If an account exists for {email}, we&rsquo;ve sent a link to reset your password.
        </p>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout>
      <h1 className="font-display text-3xl">Reset your password</h1>
      <p className="mt-2 text-sm text-ink-muted">
        Enter your email and we&rsquo;ll send you a reset link.
      </p>
      <form onSubmit={handleSubmit} className="mt-8 flex flex-col gap-4">
        <FormField label="Email" htmlFor="email">
          <input
            id="email"
            type="email"
            className={inputClass}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </FormField>
        <button type="submit" disabled={pending} className={`${primaryButtonClass} mt-2`}>
          {pending ? "Sending…" : "Send reset link"}
        </button>
      </form>
    </AuthLayout>
  );
}
