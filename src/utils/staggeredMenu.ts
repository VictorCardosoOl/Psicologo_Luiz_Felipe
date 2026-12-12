/**
 * Pure animation sequence and layer math for the GSAP StaggeredMenu.
 */

export const DEFAULT_MENU_COLORS: readonly string[] = ['#d6d3d1', '#1c1917'];

/**
 * Mirrors React Bits prelayer trimming: takes up to 4 colors and removes the
 * middle layer when 3+ colors are provided so curtain depth stays crisp.
 */
export function normalizePreLayerColors(colors?: string[]): string[] {
  const raw =
    colors && colors.length > 0 ? colors.slice(0, 4) : [...DEFAULT_MENU_COLORS];
  const result = [...raw];
  if (result.length >= 3) {
    const mid = Math.floor(result.length / 2);
    result.splice(mid, 1);
  }
  return result;
}

/**
 * Builds the rolling multi-cycle label sequence for the GSAP toggle button
 * (e.g., Menu -> Fechar -> Menu -> Fechar -> Fechar).
 */
export function buildTextCycleSequence(
  opening: boolean,
  menuLabel = 'Menu',
  closeLabel = 'Fechar',
  cycles = 3
): { lines: string[]; finalShiftPercent: number; duration: number } {
  const currentLabel = opening ? menuLabel : closeLabel;
  const targetLabel = opening ? closeLabel : menuLabel;

  const lines: string[] = [currentLabel];
  let last = currentLabel;
  for (let i = 0; i < cycles; i += 1) {
    last = last === menuLabel ? closeLabel : menuLabel;
    lines.push(last);
  }
  if (last !== targetLabel) {
    lines.push(targetLabel);
  }
  lines.push(targetLabel);

  const lineCount = lines.length;
  const finalShiftPercent = ((lineCount - 1) / lineCount) * 100;
  const duration = 0.5 + lineCount * 0.07;

  return { lines, finalShiftPercent, duration };
}

/**
 * Computes exact GSAP timeline insertion times matching React Bits StaggeredMenu.
 */
export function computeStaggerTimings(layerCount: number): {
  layerStep: number;
  panelInsertTime: number;
  panelDuration: number;
  itemsStart: number;
  numbersStart: number;
  socialsStart: number;
} {
  const layerStep = 0.07;
  const lastTime = layerCount > 0 ? (layerCount - 1) * layerStep : 0;
  const panelInsertTime = lastTime + (layerCount > 0 ? 0.08 : 0);
  const panelDuration = 0.65;
  const itemsStart = panelInsertTime + panelDuration * 0.15;
  const numbersStart = itemsStart + 0.1;
  const socialsStart = panelInsertTime + panelDuration * 0.4;

  return {
    layerStep,
    panelInsertTime,
    panelDuration,
    itemsStart,
    numbersStart,
    socialsStart,
  };
}
