"use client";

import React, { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import { ScrollProgress } from "@/components/navigation/ScrollProgress";

const CinematicCore = dynamic(
  () =>
    import("@/components/3d/CinematicCore").then((mod) => mod.CinematicCore),
  { ssr: false }
);

const CustomCursor = dynamic(
  () =>
    import("@/components/ui/CustomCursor").then((mod) => mod.CustomCursor),
  { ssr: false }
);

export const PublicChrome: React.FC = () => {
  const pathname = usePathname();
  const isAdmin = pathname?.startsWith("/admin");

  const [enable3D, setEnable3D] = useState(false);
  const [enableCursor, setEnableCursor] = useState(false);

  // Mount WebGL 3D & custom cursor only on capable desktop viewports after
  // initial paint settles (or immediately on first pointer interaction), keeping
  // mobile and initial desktop TBT/LCP near zero.
  useEffect(() => {
    if (isAdmin) return;

    const isDesktop = window.innerWidth >= 768;
    const isFinePointer = window.matchMedia(
      "(hover: hover) and (pointer: fine)"
    ).matches;
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (!isDesktop) {
      return;
    }

    let activated = false;
    const activate = () => {
      if (activated) return;
      activated = true;
      if (isFinePointer && !prefersReduced) {
        setEnableCursor(true);
      }
      setEnable3D(true);
    };

    const onFirstInteraction = () => {
      activate();
    };

    window.addEventListener("pointermove", onFirstInteraction, {
      once: true,
      passive: true,
    });
    window.addEventListener("scroll", onFirstInteraction, {
      once: true,
      passive: true,
    });

    const timer = globalThis.setTimeout(activate, 1800);

    return () => {
      globalThis.clearTimeout(timer);
      window.removeEventListener("pointermove", onFirstInteraction);
      window.removeEventListener("scroll", onFirstInteraction);
    };
  }, [isAdmin]);

  if (isAdmin) {
    return null;
  }

  return (
    <>
      {/* Subtle Ambient Film Grain */}
      <div className="ambient-noise" aria-hidden="true" />

      {/* Lightweight Ambient CSS Atmosphere (immediate paint + zero-JS mobile backdrop) */}
      <div
        aria-hidden="true"
        className="fixed inset-0 pointer-events-none z-0 overflow-hidden"
      >
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_75%_50%_at_50%_62%,rgba(56,189,248,0.085),rgba(94,234,212,0.035)_45%,transparent_78%)]" />
      </div>

      {/* GPU-Accelerated Scroll Progress Line */}
      <ScrollProgress />

      {/* Interactive Three.js Topology Field (Desktop, post-LCP) */}
      {enable3D && <CinematicCore />}

      {/* React Bits Target Cursor (Fine-Pointer Desktop) */}
      {enableCursor && <CustomCursor />}
    </>
  );
};
