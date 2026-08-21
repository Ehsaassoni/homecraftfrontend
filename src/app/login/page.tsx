"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { login } from "@/lib/auth";
import { ApiError } from "@/lib/apiClient";
import { useAuthStore } from "@/store/authStore";
import { AuthLayout } from "@/components/AuthLayout";
import { FormField, inputClass, primaryButtonClass } from "@/components/FormField";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);
  const setSession = useAuthStore((s) => s.setSession);
  const router = useRouter();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setPending(true);
    try {
      const { user, accessToken } = await login({ email, password });
      setSession(user, accessToken);
      router.push("/dashboard");
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Something went wrong. Please try again.");
    } finally {
      setPending(false);
    }
  }

  return (
    <AuthLayout>
      <h1 className="font-display text-3xl">Welcome back</h1>
      <p className="mt-2 text-sm text-ink-muted">Log in to your Hearthmark account.</p>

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
          {pending ? "Logging in…" : "Log in"}
        </button>
      </form>

      <div className="mt-6 flex flex-col gap-2 text-sm">
        <Link href="/forgot-password" className="text-primary hover:text-primary-dark">
          Forgot your password?
        </Link>
        <p className="text-ink-muted">
          Don&rsquo;t have an account?{" "}
          <Link href="/signup" className="text-primary hover:text-primary-dark">
            Sign up
          </Link>
        </p>
      </div>
    </AuthLayout>
  );
}
