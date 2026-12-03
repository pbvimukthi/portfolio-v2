"use client";

import React from "react";
import { motion } from "framer-motion";

interface NameTypographyProps {
  name: string;
  mouseOffset: { x: number; y: number };
}

export const NameTypography: React.FC<NameTypographyProps> = ({
  name,
  mouseOffset,
}) => {
  return (
    <div
      className="absolute inset-0 flex items-center justify-center select-none pointer-events-none z-10 overflow-hidden"
      style={{
        transform: `translate3d(${mouseOffset.x * -18}px, ${
          mouseOffset.y * -14
        }px, 0px)`,
        transition: "transform 0.15s cubic-bezier(0.2, 0, 0.2, 1)",
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 50, scale: 0.94, filter: "blur(12px)" }}
        animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
        transition={{
          duration: 1.2,
          ease: [0.16, 1, 0.3, 1],
          delay: 0.2,
        }}
        className="w-full text-center px-4"
      >
        <h1
          className="font-black tracking-tighter uppercase leading-none text-transparent bg-clip-text bg-gradient-to-b from-white via-slate-200 to-slate-500/70"
          style={{
            fontSize: "clamp(3.8rem, 16vw, 16.5rem)",
            letterSpacing: "-0.04em",
            textShadow: "0 20px 80px rgba(0, 0, 0, 0.8)",
          }}
        >
          {name}
        </h1>
      </motion.div>
    </div>
  );
};
