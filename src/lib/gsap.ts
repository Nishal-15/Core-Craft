"use client";
/**
 * gsap.ts: register GSAP plugins and the shared "machined" ease once.
 * Import { gsap, ScrollTrigger, SplitText, useGSAP } from here, never from "gsap" directly.
 */
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";
import { machinedEase, DURATION } from "./motion";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);
  gsap.registerEase("machined", machinedEase);
  gsap.defaults({ ease: "machined", duration: DURATION.md });
}

export { gsap, ScrollTrigger, SplitText, useGSAP };
