"use client";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
import { SessionProvider } from "next-auth/react";

export default function Providers({ children }: { children: React.ReactNode }) {
  // next-auth v5 + React 19 type mismatch — safe to cast
  const SP = SessionProvider as React.ComponentType<{ children: React.ReactNode }>;
  return <SP>{children}</SP>;
}
