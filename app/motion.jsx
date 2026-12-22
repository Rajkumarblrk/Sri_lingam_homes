"use client";

import { useEffect } from "react";

const PRESSABLE = ".btn, .p-tab, .p-chip, .nav-action, .menu-toggle, .h-ctl, .h-row-head, .modal-close, .float-actions a";

export default function Motion() {
  useEffect(() => {
    const root = document.querySelector(".home");
    if (!root || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // Slide sections in as they reach the screen.
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.setAttribute("data-in", "");
          observer.unobserve(entry.target);
        }),
      { threshold: 0.15 }
    );
    root.querySelectorAll("[data-reveal]").forEach((el) => observer.observe(el));
    root.classList.add("motion");

    // Ripple from the point where a button is pressed.
    const ripple = (event) => {
      const target = event.target.closest(PRESSABLE);
      if (!target || !root.contains(target)) return;
      const box = target.getBoundingClientRect();
      const size = Math.max(box.width, box.height) * 2;
      const dot = document.createElement("span");
      dot.className = "ripple";
      dot.style.width = dot.style.height = `${size}px`;
      dot.style.left = `${event.clientX - box.left - size / 2}px`;
      dot.style.top = `${event.clientY - box.top - size / 2}px`;
      dot.addEventListener("animationend", () => dot.remove());
      target.appendChild(dot);
    };
    document.addEventListener("pointerdown", ripple);

    return () => {
      observer.disconnect();
      document.removeEventListener("pointerdown", ripple);
      root.classList.remove("motion");
    };
  }, []);

  return <div className="h-progress" aria-hidden="true" />;
}
