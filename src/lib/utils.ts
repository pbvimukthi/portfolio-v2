import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export interface ScenePulseDetail {
  /** Normalized viewport X in [0, 1], defaults to center (0.5) */
  x?: number;
  /** Normalized viewport Y in [0, 1], defaults to center (0.5) */
  y?: number;
  /** Pulse amplitude multiplier in [0.4, 1.5], defaults to 1 */
  intensity?: number;
}

export const SCENE_PULSE_EVENT = "portfolio:scene-pulse";
export const TOP_LAYER_CHANGED_EVENT = "portfolio:top-layer-changed";

export function dispatchScenePulse(detail: ScenePulseDetail = {}) {
  if (typeof window === "undefined") return;
  window.dispatchEvent(
    new CustomEvent<ScenePulseDetail>(SCENE_PULSE_EVENT, { detail })
  );
}

export function dispatchTopLayerChanged() {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent(TOP_LAYER_CHANGED_EVENT));
}
