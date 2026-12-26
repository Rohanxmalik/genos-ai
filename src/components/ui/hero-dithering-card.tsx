"use client";

import { Suspense, lazy } from "react";

// Loaded on demand: the shader library is only fetched when the hero background mounts
const Dithering = lazy(() =>
  import("@paper-design/shaders-react").then((mod) => ({ default: mod.Dithering })),
);

interface DitheringBackgroundProps {
  className?: string;
  colorFront?: string;
  colorBack?: string;
  /** 0 draws one still frame and stops (no ongoing cost) */
  speed?: number;
  shape?: "warp" | "sphere" | "wave" | "swirl" | "simplex" | "dots" | "ripple";
  type?: "2x2" | "4x4" | "8x8" | "random";
}

export function DitheringBackground({
  className = "",
  colorFront = "#8b5cf6",
  colorBack = "#00000000",
  speed = 0.25,
  shape = "warp",
  type = "4x4",
}: DitheringBackgroundProps) {
  return (
    // No fallback: an empty layer while the shader loads, instead of a flash of colour
    <Suspense fallback={null}>
      <div className={`absolute inset-0 ${className}`}>
        <Dithering
          colorBack={colorBack}
          colorFront={colorFront}
          shape={shape}
          type={type}
          speed={speed}
          className="size-full"
          minPixelRatio={1}
        />
      </div>
    </Suspense>
  );
}
