"use client";

import { useState } from "react";
import Link from "next/link";
import { signup } from "@/lib/auth";
import { ApiError } from "@/lib/apiClient";
import { AuthLayout } from "@/components/AuthLayout";
import { FormField, inputClass, primaryButtonClass } from "@/components/FormField";

export default function SignupPage() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);
  const [done, setDone] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setPending(true);
    try {
      await signup({ firstName, lastName, email, password });
      setDone(true);
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Something went wrong. Please try again.");
    } finally {
      setPending(false);
    }
  }

  if (done) {
    return (
      <AuthLayout>
        <h1 className="font-display text-2xl">Check your email</h1>
        <p className="mt-3 text-sm text-ink-muted">
          We sent a verification link to <strong className="text-ink">{email}</strong>.
          Verify your address, then{" "}
          <Link href="/login" className="text-primary hover:text-primary-dark">
            log in
          </Link>
          .
        </p>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout>
      <h1 className="font-display text-3xl">Create your account</h1>
      <p className="mt-2 text-sm text-ink-muted">Join Hearthmark as a buyer or seller.</p>

      <form onSubmit={handleSubmit} className="mt-8 flex flex-col gap-4">
        <div className="flex gap-4">
          <FormField label="First name" htmlFor="firstName">
            <input
              id="firstName"
              className={inputClass}
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              required
            />
          </FormField>
          <FormField label="Last name" htmlFor="lastName">
            <input
              id="lastName"
              className={inputClass}
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              required
            />
          </FormField>
        </div>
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
        <FormField label="Password" htmlFor="password">
          <input
            id="password"
            type="password"
            className={inputClass}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </FormField>
        {error && (
          <p className="rounded-lg bg-primary/10 px-3 py-2 text-sm text-primary-dark">{error}</p>
        )}
        <button type="submit" disabled={pending} className={`${primaryButtonClass} mt-2`}>
          {pending ? "Creating account…" : "Create account"}
        </button>
      </form>

      <p className="mt-6 text-sm text-ink-muted">
        Already have an account?{" "}
        <Link href="/login" className="text-primary hover:text-primary-dark">
          Log in
        </Link>
      </p>
    </AuthLayout>
  );
}
