"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";

interface ForegroundPortraitProps {
  imageSrc: string;
  altText: string;
  mouseOffset: { x: number; y: number };
}

export const ForegroundPortrait: React.FC<ForegroundPortraitProps> = ({
  imageSrc,
  altText,
  mouseOffset,
}) => {
  const [imgError, setImgError] = useState(false);

  return (
    <div
      className="absolute inset-x-0 bottom-0 flex justify-center items-end select-none pointer-events-none z-20 overflow-hidden"
      style={{
        transform: `translate3d(${mouseOffset.x * 22}px, ${
          mouseOffset.y * 16
        }px, 0px)`,
        transition: "transform 0.12s cubic-bezier(0.2, 0, 0.2, 1)",
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 70, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{
          duration: 1.3,
          ease: [0.16, 1, 0.3, 1],
          delay: 0.45,
        }}
        className="relative flex justify-center items-end max-w-full"
      >
        {/* Subtle ground contact shadow */}
        <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 w-3/4 h-24 bg-black/80 blur-2xl rounded-full pointer-events-none" />

        {!imgError ? (
          <div className="relative w-[340px] h-[520px] sm:w-[460px] sm:h-[680px] md:w-[540px] md:h-[780px] lg:w-[620px] lg:h-[860px] transition-all">
            <Image
              src={imageSrc}
              alt={altText}
              fill
              priority
              sizes="(max-width: 640px) 340px, (max-width: 768px) 460px, (max-width: 1024px) 540px, 620px"
              className="object-contain object-bottom drop-shadow-[0_25px_50px_rgba(0,0,0,0.85)] filter contrast-[1.03]"
              onError={() => setImgError(true)}
            />
          </div>
        ) : (
          /* Graceful stylized silhouette fallback if custom image failed to load */
          <div className="relative w-[340px] h-[520px] sm:w-[460px] sm:h-[680px] md:w-[540px] md:h-[780px] flex flex-col items-center justify-end">
            <div className="w-48 h-60 sm:w-60 sm:h-72 rounded-t-[120px] bg-gradient-to-b from-slate-700/80 via-slate-800/90 to-charcoal-800 shadow-2xl relative">
              <div className="absolute inset-0 rounded-t-[120px] border-t-2 border-accent-blue/30" />
            </div>
            <div className="w-80 h-72 sm:w-[420px] sm:h-96 rounded-t-[140px] bg-gradient-to-b from-slate-800 via-charcoal-900 to-black relative -mt-8">
              <div className="absolute inset-0 rounded-t-[140px] border-t border-white/10" />
            </div>
          </div>
        )}
      </motion.div>
    </div>
  );
};
