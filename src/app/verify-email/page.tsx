"use client";

import { useEffect, useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { verifyEmail } from "@/lib/auth";

function VerifyEmailContent() {
  const token = useSearchParams().get("token") ?? "";
  const [state, setState] = useState<"pending" | "success" | "error">(
    token ? "pending" : "error"
  );

  useEffect(() => {
    if (!token) return;
    verifyEmail(token)
      .then(() => setState("success"))
      .catch(() => setState("error"));
  }, [token]);

  return (
    <div className="mx-auto max-w-sm px-6 py-24 text-center">
      {state === "pending" && <p className="text-ink-muted">Verifying your email…</p>}
      {state === "success" && (
        <>
          <h1 className="font-display text-2xl">Email verified</h1>
          <p className="mt-3 text-ink-muted">
            You&rsquo;re all set.{" "}
            <Link href="/login" className="text-primary hover:text-primary-dark">
              Log in
            </Link>{" "}
            to continue.
          </p>
        </>
      )}
      {state === "error" && (
        <>
          <h1 className="font-display text-2xl">Link invalid or expired</h1>
          <p className="mt-3 text-ink-muted">Please request a new verification email.</p>
        </>
      )}
    </div>
  );
}

export default function VerifyEmailPage() {
  return (
    <Suspense>
      <VerifyEmailContent />
    </Suspense>
  );
}
