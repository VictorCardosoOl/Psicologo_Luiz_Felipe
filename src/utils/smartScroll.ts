/**
 * Pure state machine for the Smart / Auto-Hiding Navbar.
 * Handles top integration, directional hide/reveal, minimum delta tolerance (5-10px),
 * iOS rubber-band overscroll guards, and menu-open lock.
 */

export interface SmartNavbarState {
  isVisible: boolean;
  isAtTop: boolean;
  isElevated: boolean;
}

export interface SmartScrollInput {
  currentScrollY: number;
  lastScrollY: number;
  innerHeight: number;
  scrollHeight: number;
  currentState: SmartNavbarState;
  isLocked: boolean;
  threshold?: number;
  topOffset?: number;
  hideAfter?: number;
}

export function evaluateSmartNavbarState(input: SmartScrollInput): {
  nextState: SmartNavbarState;
  shouldUpdateAnchor: boolean;
} {
  const {
    currentScrollY,
    lastScrollY,
    innerHeight,
    scrollHeight,
    currentState,
    isLocked,
    threshold = 8,
    topOffset = 16,
    hideAfter = 72,
  } = input;

  // Clamp negative iOS top overscroll bounce to 0
  const clampedY = Math.max(0, currentScrollY);
  const isAtTop = clampedY <= topOffset;
  const isElevated = !isAtTop;

  // Never hide while mobile menu / drawer is open
  if (isLocked) {
    return {
      nextState: { isVisible: true, isAtTop, isElevated },
      shouldUpdateAnchor: true,
    };
  }

  // Always fully visible & seamlessly integrated at the top of the page
  if (isAtTop) {
    return {
      nextState: { isVisible: true, isAtTop: true, isElevated: false },
      shouldUpdateAnchor: true,
    };
  }

  // Ignore iOS bottom rubber-band bounce where scrollY exceeds max scroll
  const maxScrollY = Math.max(0, scrollHeight - innerHeight);
  if (scrollHeight > 0 && maxScrollY > 0 && clampedY >= maxScrollY) {
    return {
      nextState: { ...currentState, isAtTop: false, isElevated: true },
      shouldUpdateAnchor: false,
    };
  }

  const delta = clampedY - Math.max(0, lastScrollY);

  // Tolerance deadzone (default 8px) prevents jitter & micro-oscillations
  if (Math.abs(delta) < threshold) {
    return {
      nextState: { ...currentState, isAtTop: false, isElevated: true },
      shouldUpdateAnchor: false,
    };
  }

  // Scrolling down past initial header zone -> hide smoothly
  if (delta > 0 && clampedY > hideAfter) {
    return {
      nextState: { isVisible: false, isAtTop: false, isElevated: true },
      shouldUpdateAnchor: true,
    };
  }

  // Scrolling up -> reveal immediately with elevated surface
  if (delta < 0) {
    return {
      nextState: { isVisible: true, isAtTop: false, isElevated: true },
      shouldUpdateAnchor: true,
    };
  }

  return {
    nextState: { isVisible: true, isAtTop: false, isElevated: true },
    shouldUpdateAnchor: true,
  };
}
