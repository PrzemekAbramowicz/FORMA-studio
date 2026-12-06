"use client";

import { usePathname } from "next/navigation";
import { ViewTransition, useEffect, useLayoutEffect, useRef, type ReactNode } from "react";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";
import { basePath } from "@/lib/site";

const withoutTrailingSlash = (path: string) => path.replace(/\/+$/, "");

export function PageTransition({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const reduce = usePrefersReducedMotion();
  const main = useRef<HTMLElement>(null);
  const previous = useRef(pathname);
  const historyNavigation = useRef(false);

  useEffect(() => {
    function onPopState() {
      historyNavigation.current =
        withoutTrailingSlash(window.location.pathname) !==
        withoutTrailingSlash(basePath + previous.current);
    }

    window.addEventListener("popstate", onPopState, true);
    return () => window.removeEventListener("popstate", onPopState, true);
  }, []);

  useLayoutEffect(() => {
    if (previous.current === pathname) return;
    previous.current = pathname;
    const needsEntrance = historyNavigation.current || !("startViewTransition" in document);
    historyNavigation.current = false;

    if (reduce || !needsEntrance) return;
    const animation = main.current?.animate(
      [
        { opacity: 0.5, transform: "translateY(12px)" },
        { opacity: 1, transform: "translateY(0px)" },
      ],
      { duration: 380, easing: "cubic-bezier(0.22, 1, 0.36, 1)" },
    );
    return () => animation?.cancel();
  }, [pathname, reduce]);

  return (
    <ViewTransition default="none" update="page-shift">
      <main id="tresc" ref={main} tabIndex={-1}>
        {children}
      </main>
    </ViewTransition>
  );
}
