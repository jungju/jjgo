"use client";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
export function DocumentLanguage({ children }: { children: ReactNode }) {
  const english = /^\/en(?:\/|$)/.test(usePathname());
  return (
    <html lang={english ? "en" : "ko"}>
      <body>{children}</body>
    </html>
  );
}
