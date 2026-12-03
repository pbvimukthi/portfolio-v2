"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

export const CustomCursor: React.FC = () => {
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [isPointer, setIsPointer] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Disable on touch devices or reduced motion
    const isTouch = window.matchMedia("(pointer: coarse)").matches;
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (isTouch || prefersReducedMotion) return;

    setIsVisible(true);

    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });

      // Check if target is clickable
      const target = e.target as HTMLElement | null;
      if (target) {
        const isClickable =
          target.tagName === "BUTTON" ||
          target.tagName === "A" ||
          target.closest("button") !== null ||
          target.closest("a") !== null ||
          target.getAttribute("role") === "button" ||
          target.classList.contains("cursor-pointer");
        setIsPointer(isClickable);
      }
    };

    const handleMouseLeave = () => setIsVisible(false);
    const handleMouseEnter = () => setIsVisible(true);

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("mouseenter", handleMouseEnter);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mouseenter", handleMouseEnter);
    };
  }, []);

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden" aria-hidden="true">
      {/* Outer subtle following ring */}
      <motion.div
        animate={{
          x: position.x - 18,
          y: position.y - 18,
          scale: isPointer ? 1.6 : 1.0,
          borderColor: isPointer
            ? "rgba(94, 234, 212, 0.7)"
            : "rgba(255, 255, 255, 0.3)",
        }}
        transition={{
          type: "spring",
          stiffness: 450,
          damping: 35,
          mass: 0.4,
        }}
        className="w-9 h-9 rounded-full border border-white/20 fixed top-0 left-0 pointer-events-none"
      />

      {/* Center solid precision dot */}
      <motion.div
        animate={{
          x: position.x - 2.5,
          y: position.y - 2.5,
          scale: isPointer ? 0.6 : 1.0,
          backgroundColor: isPointer ? "#5eead4" : "#ffffff",
        }}
        transition={{
          type: "spring",
          stiffness: 900,
          damping: 45,
          mass: 0.1,
        }}
        className="w-1.5 h-1.5 rounded-full fixed top-0 left-0 pointer-events-none shadow-[0_0_8px_rgba(94,234,212,0.9)]"
      />
    </div>
  );
};
