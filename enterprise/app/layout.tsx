import type { ReactNode } from "react";
import { DocumentLanguage } from "./language";
import "./styles/base.css";
import "./styles/home.css";
import "./styles/detail.css";
import "./styles/field.css";
import "./styles/lettering.css";
import "./styles/examples.css";
import "./styles/products.css";
import "./styles/mobile.css";
import "./styles/visit-letter.css";
import "./styles/arrival-preview.css";
import "./styles/page-transition.css";
import "./styles/gradient-reflection.css";
export const metadata = {
  applicationName: "JJGO",
  robots:
    process.env.JJGO_PAGES === "production"
      ? undefined
      : { index: false, follow: false },
  icons: { icon: "/mark.svg" },
};
export default function RootLayout({ children }: { children: ReactNode }) {
  return <DocumentLanguage>{children}</DocumentLanguage>;
}
