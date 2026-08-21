import { create } from "zustand";

export type Role = "BUYER" | "SELLER" | "ADMIN";

export interface SafeUser {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: Role;
  emailVerified: boolean;
  createdAt: string;
}

interface AuthState {
  user: SafeUser | null;
  accessToken: string | null;
  status: "idle" | "loading" | "authenticated" | "unauthenticated";
  setSession: (user: SafeUser, accessToken: string) => void;
  setAccessToken: (accessToken: string) => void;
  setStatus: (status: AuthState["status"]) => void;
  clear: () => void;
}

// accessToken deliberately lives only in memory (this store), never in
// localStorage — an XSS payload that reads localStorage should not walk
// away with a usable token. The refresh token is an httpOnly cookie the
// browser holds, invisible to JS entirely.
export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  accessToken: null,
  status: "idle",
  setSession: (user, accessToken) => set({ user, accessToken, status: "authenticated" }),
  setAccessToken: (accessToken) => set({ accessToken }),
  setStatus: (status) => set({ status }),
  clear: () => set({ user: null, accessToken: null, status: "unauthenticated" }),
}));
