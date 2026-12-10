"use client";

import React, { useRef } from "react";
import { cn } from "@/lib/utils";

interface SpotlightCardProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Whether the card is an interactive/clickable surface (adds elevation + stronger border hover) */
  interactive?: boolean;
  /** Subtle tint of the radial hover sheen */
  tone?: "cyan" | "blue" | "violet";
  as?: "div" | "article";
}

const TONE_RGB: Record<NonNullable<SpotlightCardProps["tone"]>, string> = {
  cyan: "94, 234, 212",
  blue: "56, 189, 248",
  violet: "167, 139, 250",
};

export const SpotlightCard: React.FC<SpotlightCardProps> = ({
  interactive = false,
  tone = "cyan",
  as = "div",
  className,
  children,
  onPointerMove,
  onPointerLeave,
  ...rest
}) => {
  const cardRef = useRef<HTMLDivElement>(null);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (el && e.pointerType === "mouse") {
      const rect = el.getBoundingClientRect();
      el.style.setProperty("--mx", `${e.clientX - rect.left}px`);
      el.style.setProperty("--my", `${e.clientY - rect.top}px`);
      el.style.setProperty("--spotlight-opacity", "1");
    }
    onPointerMove?.(e);
  };

  const handlePointerLeave = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (el) {
      el.style.setProperty("--spotlight-opacity", "0");
    }
    onPointerLeave?.(e);
  };

  const Component = as;
  const rgb = TONE_RGB[tone];

  return (
    <Component
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={
        {
          "--spotlight-rgb": rgb,
          "--spotlight-opacity": "0",
        } as React.CSSProperties
      }
      className={cn(
        "spotlight-card relative rounded-2xl bg-[#0e1015]/80 border border-white/[0.08] overflow-hidden",
        "transition-[border-color,background-color,transform,box-shadow] duration-[360ms] ease-[cubic-bezier(0.16,1,0.3,1)]",
        interactive
          ? "hover:border-white/[0.20] hover:bg-[#12151d]/90 hover:-translate-y-0.5 hover:shadow-[0_20px_50px_-20px_rgba(0,0,0,0.85)]"
          : "hover:border-white/[0.15]",
        className
      )}
      {...rest}
    >
      {/* Pointer-tracked radial glow layer (compositor-only opacity) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-300"
        style={{
          opacity: "var(--spotlight-opacity, 0)",
          background:
            "radial-gradient(460px circle at var(--mx, 50%) var(--my, 50%), rgba(var(--spotlight-rgb), 0.11), transparent 65%)",
        }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </Component>
  );
};
