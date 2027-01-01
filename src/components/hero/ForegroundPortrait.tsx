"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, useTransform, type MotionValue } from "framer-motion";
import { EASE_EDITORIAL } from "@/lib/motion";

interface ForegroundPortraitProps {
  imageSrc: string;
  altText: string;
  pointerX: MotionValue<number>;
  pointerY: MotionValue<number>;
}

export const ForegroundPortrait: React.FC<ForegroundPortraitProps> = ({
  imageSrc,
  altText,
  pointerX,
  pointerY,
}) => {
  const [imgError, setImgError] = useState(false);

  const x = useTransform(pointerX, [-1, 1], [-18, 18]);
  const y = useTransform(pointerY, [-1, 1], [-10, 10]);

  return (
    <motion.div
      style={{ x, y }}
      className="absolute inset-x-0 bottom-0 flex justify-center items-end select-none pointer-events-none z-20 overflow-hidden will-change-transform"
    >
      {/* Visible immediately in SSR HTML for optimal Largest Contentful Paint (LCP) */}
      <motion.div
        initial={{ y: 18, scale: 0.99 }}
        animate={{ y: 0, scale: 1 }}
        transition={{
          duration: 0.75,
          ease: EASE_EDITORIAL,
        }}
        className="relative flex justify-center items-end max-w-full"
      >
        {/* Subtle studio rim separation halo behind dark attire */}
        <div
          aria-hidden="true"
          className="absolute bottom-[12%] left-1/2 -translate-x-1/2 w-[78%] h-[68%] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(56,189,248,0.13)_0%,rgba(94,234,212,0.06)_45%,transparent_72%)] blur-2xl pointer-events-none"
        />

        {/* Ground contact shadow */}
        <div
          aria-hidden="true"
          className="absolute -bottom-8 left-1/2 -translate-x-1/2 w-3/4 h-20 bg-black/85 blur-2xl rounded-full pointer-events-none"
        />

        {!imgError ? (
          <div className="relative w-[min(86vw,350px)] h-[min(64dvh,500px)] sm:w-[440px] sm:h-[min(74dvh,640px)] md:w-[500px] md:h-[min(78dvh,720px)] lg:w-[580px] lg:h-[min(83dvh,800px)]">
            <Image
              src={imageSrc}
              alt={altText}
              fill
              priority
              fetchPriority="high"
              sizes="(max-width: 640px) 86vw, (max-width: 768px) 440px, (max-width: 1024px) 500px, 580px"
              className="object-contain object-bottom drop-shadow-[0_24px_56px_rgba(0,0,0,0.9)] contrast-[1.03]"
              onError={() => setImgError(true)}
            />
          </div>
        ) : (
          <div className="relative w-[320px] h-[480px] sm:w-[440px] sm:h-[640px] flex flex-col items-center justify-end">
            <div className="w-44 h-56 sm:w-56 sm:h-68 rounded-t-[120px] bg-gradient-to-b from-slate-700/80 via-slate-800/90 to-charcoal-800 shadow-2xl relative">
              <div className="absolute inset-0 rounded-t-[120px] border-t border-accent-blue/30" />
            </div>
            <div className="w-72 h-64 sm:w-96 sm:h-88 rounded-t-[140px] bg-gradient-to-b from-slate-800 via-charcoal-900 to-black relative -mt-8">
              <div className="absolute inset-0 rounded-t-[140px] border-t border-white/10" />
            </div>
          </div>
        )}
      </motion.div>
    </motion.div>
  );
};
