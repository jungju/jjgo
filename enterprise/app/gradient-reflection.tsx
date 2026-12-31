"use client";

import { useEffect } from "react";

const clamp = (value: number) => Math.max(0, Math.min(1, value));

export function GradientReflection() {
  useEffect(() => {
    const motion = matchMedia(
      "(prefers-reduced-motion: no-preference) and (forced-colors: none)",
    );
    const finePointer = matchMedia("(any-hover: hover) and (any-pointer: fine)");
    const titles = Array.from(
      document.querySelectorAll<HTMLElement>(
        ".landing main :is(h1, h2, .caption-title) .title-accent, .detail main .title-accent",
      ),
    );

    const visible = new Set<HTMLElement>();
    let observer: IntersectionObserver | undefined;
    let frame = 0;
    let pointer: { x: number; y: number } | undefined;

    function clear(title: HTMLElement) {
      title.removeAttribute("data-reflection");
      title.style.removeProperty("--reflection-x");
      title.style.removeProperty("--reflection-y");
      title.style.removeProperty("--reflection-strength");
    }

    function reflect() {
      frame = 0;
      if (!pointer || !finePointer.matches || !motion.matches) return;
      for (const title of visible) {
        const rect = title.getBoundingClientRect();
        if (!rect.width || !rect.height) continue;
        const localX = clamp((pointer.x - rect.left) / rect.width);
        const localY = clamp((pointer.y - rect.top) / rect.height);
        const x = localX * 0.75 + clamp(pointer.x / innerWidth) * 0.25;
        const y = localY * 0.75 + clamp(pointer.y / innerHeight) * 0.25;
        const dx = Math.max(rect.left - pointer.x, pointer.x - rect.right, 0);
        const dy = Math.max(rect.top - pointer.y, pointer.y - rect.bottom, 0);
        const strength = 0.14 + 0.64 * (1 - clamp(Math.hypot(dx, dy) / 500));

        title.style.setProperty("--reflection-x", `${(x * 100).toFixed(1)}%`);
        title.style.setProperty("--reflection-y", `${(y * 100).toFixed(1)}%`);
        title.style.setProperty("--reflection-strength", strength.toFixed(3));
      }
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(reflect);
    }

    function move(event: PointerEvent) {
      if (
        !motion.matches ||
        !finePointer.matches ||
        event.pointerType !== "mouse"
      ) return;
      pointer = { x: event.clientX, y: event.clientY };
      schedule();
    }

    function resetPointer() {
      pointer = undefined;
      for (const title of visible) {
        title.style.setProperty("--reflection-strength", "0");
      }
    }

    function leave(event: PointerEvent) {
      if (!event.relatedTarget) resetPointer();
    }

    function watch() {
      observer?.disconnect();
      cancelAnimationFrame(frame);
      frame = 0;
      pointer = undefined;
      visible.clear();
      titles.forEach(clear);
      if (!motion.matches || !("IntersectionObserver" in window)) return;

      const nextObserver = new IntersectionObserver((entries) => {
        for (const entry of entries) {
          const title = entry.target as HTMLElement;
          if (entry.isIntersecting) {
            visible.add(title);
            title.setAttribute("data-reflection", "");
          } else {
            visible.delete(title);
            clear(title);
          }
        }
        if (pointer) schedule();
      });
      observer = nextObserver;
      titles.forEach((title) => nextObserver.observe(title));
    }

    watch();
    motion.addEventListener("change", watch);
    finePointer.addEventListener("change", watch);
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerout", leave, { passive: true });

    return () => {
      observer?.disconnect();
      cancelAnimationFrame(frame);
      motion.removeEventListener("change", watch);
      finePointer.removeEventListener("change", watch);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerout", leave);
      titles.forEach(clear);
    };
  }, []);

  return null;
}
