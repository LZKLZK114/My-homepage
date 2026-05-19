"use client";

import { useEffect, useCallback } from "react";

interface Ripple {
  x: number;
  y: number;
  id: number;
}

let rippleId = 0;

export default function ClickEffect() {
  const createRipple = useCallback((e: MouseEvent) => {
    const target = e.target as HTMLElement;

    // Skip ripples on interactive elements (links, buttons, inputs)
    const tag = target.tagName.toLowerCase();
    const isInteractive =
      tag === "a" ||
      tag === "button" ||
      tag === "input" ||
      tag === "textarea" ||
      tag === "select" ||
      target.closest("a") ||
      target.closest("button") ||
      target.closest('[role="button"]');

    if (isInteractive) return;

    const ripple = document.createElement("div");
    ripple.className = "ripple-effect";
    ripple.style.left = `${e.clientX - 8}px`;
    ripple.style.top = `${e.clientY - 8}px`;
    ripple.style.width = "16px";
    ripple.style.height = "16px";

    document.body.appendChild(ripple);

    ripple.addEventListener("animationend", () => {
      ripple.remove();
    });
  }, []);

  useEffect(() => {
    document.addEventListener("click", createRipple);
    return () => document.removeEventListener("click", createRipple);
  }, [createRipple]);

  return null;
}
