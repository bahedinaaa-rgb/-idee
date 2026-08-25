import type { QualityTier } from "@/store/experience";

// Cheap heuristic used once on mount to pick a starting quality tier.
// Deliberately conservative: mobile + low core count + no WebGL2 => "low".
export function detectQualityTier(): QualityTier {
  if (typeof window === "undefined" || typeof navigator === "undefined") {
    return "high";
  }

  const isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
  const cores = navigator.hardwareConcurrency ?? 4;
  const memory = (navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? 8;

  let hasWebGL2 = false;
  try {
    const canvas = document.createElement("canvas");
    hasWebGL2 = !!canvas.getContext("webgl2");
  } catch {
    hasWebGL2 = false;
  }

  if (!hasWebGL2 || memory <= 2 || cores <= 2) return "low";
  if (isMobile || memory <= 4 || cores <= 4) return "medium";
  return "high";
}

export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
