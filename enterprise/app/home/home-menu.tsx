"use client";

import { useRef, useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import type { SiteLocale } from "../site-spec";

export function HomeMenu({ locale }: { locale: SiteLocale }) {
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    function escape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        button.current?.focus();
      }
    }
    function dismiss(event: Event) {
      const target = event.target;
      if (
        target instanceof Element &&
        !target.closest("#global-nav, .home-menu")
      )
        setOpen(false);
    }
    document.addEventListener("keydown", escape);
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("focusin", dismiss);
    return () => {
      document.removeEventListener("keydown", escape);
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("focusin", dismiss);
    };
  }, [open]);
  return (
    <button
      ref={button}
      type="button"
      className="home-menu"
      aria-controls="global-nav"
      aria-expanded={open}
      aria-label={locale === "ko" ? "메뉴" : "Menu"}
      onClick={() => setOpen(!open)}
    >
      {open ? <X size={24} /> : <Menu size={25} />}
    </button>
  );
}
