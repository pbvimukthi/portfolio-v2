"use client";

import React from "react";
import { motion, useTransform, type MotionValue } from "framer-motion";
import { EASE_EDITORIAL } from "@/lib/motion";

interface NameTypographyProps {
  name: string;
  pointerX: MotionValue<number>;
  pointerY: MotionValue<number>;
}

export const NameTypography: React.FC<NameTypographyProps> = ({
  name,
  pointerX,
  pointerY,
}) => {
  const x = useTransform(pointerX, [-1, 1], [16, -16]);
  const y = useTransform(pointerY, [-1, 1], [11, -11]);

  return (
    <motion.div
      style={{ x, y }}
      className="absolute inset-0 flex items-center justify-center select-none pointer-events-none z-10 overflow-hidden will-change-transform"
    >
      <motion.div
        initial={{ opacity: 0, y: 36, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{
          duration: 1.0,
          ease: EASE_EDITORIAL,
          delay: 0.15,
        }}
        className="w-full text-center px-3 sm:px-6 -translate-y-4 sm:-translate-y-6"
      >
        <h1
          className="font-extrabold tracking-tighter uppercase leading-[0.92] text-transparent bg-clip-text bg-gradient-to-b from-white via-slate-100 to-slate-400/65 max-w-full"
          style={{
            fontSize: "clamp(2.55rem, 13.2vw, 13.5rem)",
            letterSpacing: "-0.045em",
            textShadow: "0 24px 80px rgba(0, 0, 0, 0.72)",
          }}
        >
          {name}
        </h1>
      </motion.div>
    </motion.div>
  );
};
