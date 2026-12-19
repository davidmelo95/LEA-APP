export interface MemoryGridLayout {
  cols: number;
  rows: number;
  cardW: number;
  cardH: number;
  gap: number;
}

export interface SquareGridLayout {
  cols: number;
  rows: number;
  tileSize: number;
  gap: number;
}

/**
 * Computes a balanced, unclipped grid for Memorama cards from real measured
 * container dimensions, enforcing near-square playing card proportions across
 * all card counts (4..24) and landscape/portrait viewports.
 */
export function computeMemoryGrid(
  totalCards: number,
  availW: number,
  availH: number,
): MemoryGridLayout {
  const safeTotal = Math.max(2, Math.floor(totalCards));
  const w = Math.max(120, Math.floor(availW));
  const h = Math.max(80, Math.floor(availH));
  const gap = Math.max(4, Math.min(10, Math.round(Math.min(w, h) * 0.018)));
  const maxCols = Math.min(safeTotal, w >= h ? 8 : 5);
  const minRatio = 0.72;
  const maxRatio = 1.38;

  let best: MemoryGridLayout = { cols: 2, rows: Math.ceil(safeTotal / 2), cardW: 48, cardH: 48, gap };
  let bestScore = -Infinity;

  for (let cols = 2; cols <= maxCols; cols++) {
    const rows = Math.ceil(safeTotal / cols);
    const rawW = (w - gap * (cols - 1)) / cols;
    const rawH = (h - gap * (rows - 1)) / rows;
    if (rawW <= 12 || rawH <= 12) continue;

    let cardW = rawW;
    let cardH = rawH;
    const ratio = cardW / cardH;
    if (ratio > maxRatio) {
      cardW = cardH * 1.18;
    } else if (ratio < minRatio) {
      cardH = cardW / 0.85;
    }

    // Prevent comically oversized cards on wide desktop monitors while preserving ratio.
    const capH = 176;
    const capW = 164;
    if (cardH > capH) {
      const s = capH / cardH;
      cardW *= s;
      cardH *= s;
    }
    if (cardW > capW) {
      const s = capW / cardW;
      cardW *= s;
      cardH *= s;
    }

    cardW = Math.floor(cardW);
    cardH = Math.floor(cardH);
    if (cardW < 24 || cardH < 24) continue;

    const finalRatio = cardW / cardH;
    const aspectPenalty = Math.abs(finalRatio - 1) * 0.28;
    const emptySlots = rows * cols - safeTotal;
    const exactBonus = emptySlots === 0 ? 1.12 : Math.max(0.72, 1 - emptySlots * 0.08);
    const score = cardW * cardH * exactBonus * (1 - aspectPenalty);

    if (score > bestScore) {
      bestScore = score;
      best = { cols, rows, cardW, cardH, gap };
    }
  }

  return best;
}

/**
 * Computes a balanced grid of crisp square tiles for "El diferente" (oddOne)
 * from real measured container dimensions.
 */
export function computeBalancedSquareGrid(
  count: number,
  availW: number,
  availH: number,
  maxSize = 156,
): SquareGridLayout {
  const safeCount = Math.max(2, Math.floor(count));
  const w = Math.max(120, Math.floor(availW));
  const h = Math.max(80, Math.floor(availH));
  const gap = Math.max(8, Math.min(18, Math.round(Math.min(w, h) * 0.04)));
  const maxCols = Math.min(safeCount, 6);

  let best: SquareGridLayout = { cols: 2, rows: Math.ceil(safeCount / 2), tileSize: 64, gap };
  let bestScore = -Infinity;

  for (let cols = 2; cols <= maxCols; cols++) {
    const rows = Math.ceil(safeCount / cols);
    const maxW = (w - gap * (cols - 1)) / cols;
    const maxH = (h - gap * (rows - 1)) / rows;
    const tileSize = Math.min(maxSize, Math.floor(Math.min(maxW, maxH)));
    if (tileSize < 36) continue;

    const emptySlots = rows * cols - safeCount;
    const exactBonus = emptySlots === 0 ? 1.15 : Math.max(0.65, 1 - emptySlots * 0.14);
    const score = tileSize * exactBonus;
    if (score > bestScore) {
      bestScore = score;
      best = { cols, rows, tileSize, gap };
    }
  }

  return best;
}
