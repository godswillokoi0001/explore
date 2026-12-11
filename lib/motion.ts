export const MOTION_EASE = {
  cinematic: [0.16, 1, 0.3, 1] as const,
  snap: [0.2, 0, 0, 1] as const,
  exit: [0.3, 0, 1, 1] as const,
  gsapCinematic: 'power3.out',
  gsapSmooth: 'power2.out',
};

export const MOTION_DURATION = {
  micro: 0.14,
  button: 0.18,
  transition: 0.36,
  reveal: 0.65,
  image: 0.8,
  hero: 0.9,
};

export interface RectLike {
  left: number;
  top: number;
  width: number;
  height: number;
}

export function clamp01(value: number): number {
  if (!Number.isFinite(value)) return 0;
  return Math.min(1, Math.max(0, value));
}

export function computeScrollProgress(
  scrollY: number,
  start: number,
  end: number
): number {
  if (!Number.isFinite(scrollY) || !Number.isFinite(start) || !Number.isFinite(end)) {
    return 0;
  }
  const span = end - start;
  if (span <= 0) return scrollY >= end ? 1 : 0;
  return clamp01((scrollY - start) / span);
}

export function computeActiveStageIndex(
  progress: number,
  stageCount: number
): number {
  if (stageCount <= 1) return 0;
  const clamped = clamp01(progress);
  const raw = Math.floor(clamped * stageCount);
  return Math.min(stageCount - 1, Math.max(0, raw));
}

export function computeParallaxOffset(
  progress: number,
  speed: number,
  maxRange: number
): number {
  const clamped = clamp01(progress);
  const centered = (clamped - 0.5) * 2; // -1 to +1
  const raw = centered * maxRange * speed;
  return Math.max(-maxRange, Math.min(maxRange, raw));
}

export function computeMagneticOffset(
  cursorX: number,
  cursorY: number,
  rect: RectLike,
  maxPull = 8
): { x: number; y: number } {
  if (rect.width <= 0 || rect.height <= 0 || maxPull <= 0) {
    return { x: 0, y: 0 };
  }
  const centerX = rect.left + rect.width / 2;
  const centerY = rect.top + rect.height / 2;
  const relX = Math.max(-1, Math.min(1, (cursorX - centerX) / (rect.width / 2)));
  const relY = Math.max(-1, Math.min(1, (cursorY - centerY) / (rect.height / 2)));
  return {
    x: Number((relX * maxPull).toFixed(2)),
    y: Number((relY * maxPull).toFixed(2)),
  };
}
