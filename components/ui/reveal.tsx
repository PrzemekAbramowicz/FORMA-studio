"use client";

import { useAnimate } from "motion/react-mini";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";
import { useEffect, type ReactNode } from "react";

export function Reveal({
  children,
  className,
  image = false,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  image?: boolean;
  delay?: number;
}) {
  const reduce = usePrefersReducedMotion();
  const [item, animate] = useAnimate<HTMLDivElement>();

  useEffect(() => {
    if (reduce || !("IntersectionObserver" in window)) return;
    const element = item.current;
    let entrance: ReturnType<typeof animate> | undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        if (element.contains(document.activeElement)) return;
        entrance = animate(
          element,
          {
            opacity: [image ? 0.42 : 0.3, 1],
            transform: [`translateY(${image ? 18 : 24}px)`, "translateY(0px)"],
            ...(image && { clipPath: ["inset(12% 0 0)", "inset(0% 0 0)"] }),
          },
          { delay, duration: image ? 0.78 : 0.62, ease: [0.22, 1, 0.36, 1] },
        );
      },
      { threshold: 0.18 },
    );
    observer.observe(element);
    return () => {
      observer.disconnect();
      entrance?.cancel();
    };
  }, [animate, delay, image, item, reduce]);

  return (
    <div ref={item} className={className}>
      {children}
    </div>
  );
}
