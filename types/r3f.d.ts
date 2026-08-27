/**
 * Type declarations for React Three Fiber JSX elements
 * that TypeScript doesn't automatically recognize.
 */

import type { ThreeElements } from "@react-three/fiber";

declare global {
  namespace JSX {
    interface IntrinsicElements extends ThreeElements {}
  }
}
