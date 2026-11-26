"use client";

import { useEffect, useRef } from "react";

export function SiteMotion() {
  const progress = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const root = document.documentElement;
    let frame = 0;
    let observer: IntersectionObserver | undefined;

    function paintProgress() {
      frame = 0;
      const distance = root.scrollHeight - root.clientHeight;
      const fraction = distance > 0 ? Math.min(1, Math.max(0, window.scrollY / distance)) : 0;
      progress.current?.style.setProperty("--scroll-progress", String(fraction));
    }

    function requestProgress() {
      if (!frame) frame = window.requestAnimationFrame(paintProgress);
    }

    function syncMotion() {
      observer?.disconnect();
      if (motionPreference.matches || !("IntersectionObserver" in window)) return;

      observer = new IntersectionObserver(
        (entries) => {
          for (const { isIntersecting, target } of entries) {
            if (!isIntersecting) continue;
            target.classList.add("has-entered");
            observer?.unobserve(target);
          }
        },
        { threshold: 0.12 },
      );

      for (const element of document.querySelectorAll<HTMLElement>("[data-reveal]:not(.has-entered)")) {
        if (element.getBoundingClientRect().bottom <= 0) {
          element.classList.add("has-entered");
        } else {
          observer.observe(element);
        }
      }
    }

    syncMotion();
    paintProgress();
    const resizeObserver = "ResizeObserver" in window ? new ResizeObserver(requestProgress) : null;
    resizeObserver?.observe(document.body);
    window.addEventListener("scroll", requestProgress, { passive: true });
    window.addEventListener("resize", requestProgress);
    motionPreference.addEventListener("change", syncMotion);

    return () => {
      observer?.disconnect();
      resizeObserver?.disconnect();
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", requestProgress);
      window.removeEventListener("resize", requestProgress);
      motionPreference.removeEventListener("change", syncMotion);
    };
  }, []);

  return <div className="scroll-progress" ref={progress} aria-hidden="true" />;
}
