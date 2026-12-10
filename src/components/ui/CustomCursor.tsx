"use client";

import React from "react";
import TargetCursor from "./TargetCursor";

export const CustomCursor: React.FC = () => {
  return (
    <TargetCursor
      targetSelector=".cursor-target, a[href], button:not([disabled]), [data-cursor]"
      cursorColor="#e2e8f0"
      cursorColorOnTarget="#5eead4"
      spinDuration={2.4}
      hoverDuration={0.2}
      parallaxOn={true}
      hideDefaultCursor={true}
      size={28}
      cornerSize={10}
      thickness={2}
      padding={5}
      matchRadius={true}
      dotSize={4}
      blendMode="normal"
      showLabel={false}
      clickEffect={true}
    />
  );
};
