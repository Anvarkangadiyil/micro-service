"use client";

import { ReactNode } from "react";

// Assuming shadcn toaster might be added here later
// import { Toaster } from "@/components/ui/toaster";

export function AppProviders({ children }: { children: ReactNode }) {
  return (
    <>
      {children}
      {/* <Toaster /> */}
    </>
  );
}
