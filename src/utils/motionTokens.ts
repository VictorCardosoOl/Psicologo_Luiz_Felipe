/**
 * Heavy Luxury / Editorial Cinemático — Motion Tokens & Pure Physics Math
 */

export const EASE_EDITORIAL: [number, number, number, number] = [0.22, 1, 0.36, 1];
export const EASE_CINEMATIC: [number, number, number, number] = [0.76, 0, 0.24, 1];

export const SPRING_MAGNETIC = {
  damping: 15,
  stiffness: 150,
  mass: 0.1,
} as const;

export const SPRING_TILT = {
  damping: 20,
  stiffness: 200,
  mass: 0.5,
} as const;

export const SPRING_SCROLL_PROGRESS = {
  stiffness: 100,
  damping: 30,
  restDelta: 0.001,
} as const;

export const SPRING_MODAL_ENTER = {
  type: 'spring' as const,
  damping: 30,
  stiffness: 300,
  mass: 1,
};

export const TWEEN_MODAL_EXIT = {
  duration: 0.4,
  ease: 'easeInOut' as const,
};

export const SPRING_SWIPE_X = {
  type: 'spring' as const,
  stiffness: 300,
  damping: 30,
};

export const SPRING_TEXT_REVEAL = {
  type: 'spring' as const,
  damping: 12,
  stiffness: 100,
};

/**
 * Exponential Out curve for Lenis smooth scroll
 */
export function lenisExponentialOut(t: number): number {
  return Math.min(1, 1.001 - Math.pow(2, -10 * t));
}

export interface BoundingBoxLike {
  left: number;
  top: number;
  width: number;
  height: number;
}

/**
 * Calculates magnetic attraction displacement towards the cursor
 */
export function computeMagneticOffset(
  clientX: number,
  clientY: number,
  rect: BoundingBoxLike,
  strength: number = 0.3
): { x: number; y: number } {
  const centerX = rect.left + rect.width / 2;
  const centerY = rect.top + rect.height / 2;
  const middleX = clientX - centerX;
  const middleY = clientY - centerY;
  return {
    x: middleX * strength,
    y: middleY * strength,
  };
}

/**
 * Maps pointer position inside a card to normalized coordinates (-0.5..0.5) and 3D tilt angles
 */
export function computeTiltAngles(
  clientX: number,
  clientY: number,
  rect: BoundingBoxLike,
  maxDegrees: number = 10
): { rotateX: number; rotateY: number; normalizedX: number; normalizedY: number } {
  if (rect.width <= 0 || rect.height <= 0) {
    return { rotateX: 0, rotateY: 0, normalizedX: 0, normalizedY: 0 };
  }
  const normalizedX = Math.max(-0.5, Math.min(0.5, (clientX - rect.left) / rect.width - 0.5));
  const normalizedY = Math.max(-0.5, Math.min(0.5, (clientY - rect.top) / rect.height - 0.5));
  return {
    rotateX: -normalizedY * maxDegrees * 2 || 0,
    rotateY: normalizedX * maxDegrees * 2 || 0,
    normalizedX,
    normalizedY,
  };
}

/**
 * Calculates horizontal swipe power for interactive gallery drag
 */
export function computeSwipePower(offsetX: number, velocityX: number): number {
  return Math.abs(offsetX) * velocityX;
}

/**
 * Determines whether a bottom sheet drag gesture should dismiss the modal
 */
export function shouldDismissSheetDrag(offsetY: number, velocityY: number): boolean {
  return offsetY > 100 || velocityY > 200;
}

/**
 * Smart Scroll-Aware Navbar visibility calculation:
 * - Visible at the very top (<= 24px) or when mouse is within 80px of top edge
 * - Hides inside Hero breathing zone (> 24px && < innerHeight * 0.8) when scrolling down
 * - Hides on downward scroll (delta > 4) and reappears on upward scroll (delta < -4)
 */
export function computeNavbarVisibility(params: {
  latestScrollY: number;
  previousScrollY: number;
  innerHeight: number;
  currentVisible: boolean;
  mouseNearTop?: boolean;
}): boolean {
  const { latestScrollY, previousScrollY, innerHeight, currentVisible, mouseNearTop } = params;
  if (mouseNearTop) return true;
  if (latestScrollY <= 24) return true;

  const delta = latestScrollY - previousScrollY;
  const inHeroBreathZone = latestScrollY > 24 && latestScrollY < innerHeight * 0.8;

  if (delta > 4 || (inHeroBreathZone && delta > 0)) {
    return false;
  }
  if (delta < -4) {
    return true;
  }
  return currentVisible;
}

/**
 * Contextual BackToTop visibility near footer (within 150px of bottom)
 */
export function shouldShowBackToTop(
  scrollY: number,
  innerHeight: number,
  scrollHeight: number
): boolean {
  return scrollY > 400 && scrollY + innerHeight >= scrollHeight - 150;
}
