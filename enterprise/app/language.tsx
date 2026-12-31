"use client";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

// Cross-document opt-in must be present before the first paint, including hash arrivals.
const pageTransitionOptIn = `
  @view-transition { navigation: auto; }
  @media (prefers-reduced-motion: reduce) {
    @view-transition { navigation: none; }
  }
`;

export function DocumentLanguage({ children }: { children: ReactNode }) {
  const english = /^\/en(?:\/|$)/.test(usePathname());
  return (
    <html lang={english ? "en" : "ko"}>
      <head>
        <style>{pageTransitionOptIn}</style>
      </head>
      <body>{children}</body>
    </html>
  );
}
