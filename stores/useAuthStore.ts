"use client"

import { create } from "zustand"
import { persist } from "zustand/middleware"

/** DEMO SESSION — stands in for a server session cookie set after email-code sign-in. */
type AuthState = { email: string | null; signIn: (email: string) => void; signOut: () => void }

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      email: null,
      signIn: (email) => set({ email: email.trim().toLowerCase() }),
      signOut: () => set({ email: null }),
    }),
    { name: "hmt-session" },
  ),
)
