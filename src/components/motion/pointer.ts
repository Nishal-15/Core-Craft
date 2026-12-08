"use client";
/** Shared check for pointer-driven effects (magnetic, tilt, glow). */
import { hasFinePointer, prefersReducedMotion } from "@/lib/device";
export const pointerEffectsAllowed = () => hasFinePointer() && !prefersReducedMotion();
