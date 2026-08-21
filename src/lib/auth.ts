import { apiFetch } from "./apiClient";
import type { SafeUser } from "@/store/authStore";

export function signup(input: {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
}) {
  return apiFetch<{ user: SafeUser }>("/api/auth/signup", { method: "POST", body: input });
}

export function login(input: { email: string; password: string }) {
  return apiFetch<{ user: SafeUser; accessToken: string }>("/api/auth/login", {
    method: "POST",
    body: input,
  });
}

export function logout() {
  return apiFetch<null>("/api/auth/logout", { method: "POST" });
}

export function fetchMe() {
  return apiFetch<{ user: SafeUser }>("/api/auth/me");
}

export function verifyEmail(token: string) {
  return apiFetch<null>("/api/auth/verify-email", { method: "POST", body: { token } });
}

export function forgotPassword(email: string) {
  return apiFetch<null>("/api/auth/forgot-password", { method: "POST", body: { email } });
}

export function resetPassword(token: string, password: string) {
  return apiFetch<null>("/api/auth/reset-password", { method: "POST", body: { token, password } });
}
