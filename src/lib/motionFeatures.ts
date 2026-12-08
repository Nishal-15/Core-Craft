/**
 * Motion (Framer Motion) features, loaded asynchronously so they stay out
 * of the initial bundle. Use with <LazyMotion features={loadMotionFeatures}>.
 * The feature set lives in its own tiny module so the dynamic chunk only
 * contains `domAnimation`, not the whole library.
 */
export const loadMotionFeatures = () => import("./motionDomAnimation").then((mod) => mod.default);
