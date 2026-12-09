"use client";

import { MotionConfig } from "framer-motion";
import { useEffect, type ReactNode } from "react";

function ScrollMotionObserver() {
  useEffect(() => {
    const root = document.documentElement;
    const main = document.querySelector("main");
    if (!main || window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const target = entry.target as HTMLElement;
        if (target.hasAttribute("data-guide-steps")) {
          target.setAttribute("data-guide-steps-visible", "true");
        } else {
          target.setAttribute("data-motion-visible", "true");
        }
        observer.unobserve(target);
      }
    }, { threshold: [0, 0.08] });

    const isInViewport = (element: HTMLElement) => {
      const rect = element.getBoundingClientRect();
      return rect.bottom > 0 && rect.top < window.innerHeight;
    };

    const register = (scope: ParentNode) => {
      scope.querySelectorAll<HTMLElement>("main section:not(.hero-section):not([data-motion-immediate])").forEach((section) => {
        if (section.dataset.motionObserved) return;
        section.dataset.motionObserved = "true";
        if (isInViewport(section)) section.setAttribute("data-motion-visible", "true");
        else observer.observe(section);
      });

      scope.querySelectorAll<HTMLElement>("main [data-guide-steps]").forEach((list) => {
        if (list.dataset.guideStepsObserved) return;
        list.dataset.guideStepsObserved = "true";
        if (isInViewport(list)) list.setAttribute("data-guide-steps-visible", "true");
        else observer.observe(list);
      });
    };

    register(document);
    root.setAttribute("data-motion-ready", "true");

    const mutations = new MutationObserver((records) => {
      for (const record of records) {
        record.removedNodes.forEach((node) => {
          if (!(node instanceof HTMLElement)) return;
          if (node.dataset.motionObserved || node.dataset.guideStepsObserved) observer.unobserve(node);
          node.querySelectorAll<HTMLElement>("[data-motion-observed], [data-guide-steps-observed]").forEach((target) => observer.unobserve(target));
        });
      }
      register(main);
    });
    mutations.observe(main, { childList: true, subtree: true });

    return () => {
      mutations.disconnect();
      observer.disconnect();
      root.removeAttribute("data-motion-ready");
    };
  }, []);

  return null;
}

export default function MotionSystem({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user" transition={{ duration: 0.8, ease: "easeOut" }}>
      {children}
      <ScrollMotionObserver />
    </MotionConfig>
  );
}
