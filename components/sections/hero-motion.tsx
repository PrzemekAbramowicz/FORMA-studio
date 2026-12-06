"use client";

import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";
import { useEffect, useRef, type ReactNode } from "react";

export function HeroMedia({ children }: { children: ReactNode }) {
  const image = useRef<HTMLDivElement>(null);
  const reduce = usePrefersReducedMotion();

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 761px)");
    if (reduce || !desktop.matches) return;

    let active = true;
    let cleanup: (() => void) | undefined;
    void import("motion").then(({ scroll }) => {
      const element = image.current;
      if (!active || !element?.parentElement) return;
      const animation = element.animate(
        [{ transform: "translateY(0%)" }, { transform: "translateY(7%)" }],
        { duration: 1000, fill: "both" },
      );
      animation.pause();
      const stop = scroll(
        (progress) => {
          animation.currentTime = progress * 1000;
        },
        {
          target: element.parentElement,
          offset: ["start start", "end start"],
        },
      );
      cleanup = () => {
        stop();
        animation.cancel();
      };
    });

    return () => {
      active = false;
      cleanup?.();
    };
  }, [reduce]);

  return (
    <div className="hero-media">
      <div ref={image} className="hero-image">
        {children}
      </div>
    </div>
  );
}
