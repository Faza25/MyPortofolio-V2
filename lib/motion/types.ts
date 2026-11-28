import type { gsap } from "gsap";

/** Shared lifetime owned by createPageMotion; effects never dispose each other. */
export interface MotionScope {
  context: gsap.Context;
  seen: WeakSet<Element>;
  animations: Set<gsap.core.Animation>;
}
