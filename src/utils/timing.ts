export const BPM_MIN = 40;
export const BPM_MAX = 220;
export const GAP_MIN = 0;
export const GAP_MAX = 8;
export const SPEED_MIN = 0.25;
export const SPEED_MAX = 2;
export const DEFAULT_SPEED_SCALE = 0.5;

export function clampNumber(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

export function clampBpm(value: number) {
  return Math.round(clampNumber(value, BPM_MIN, BPM_MAX));
}

export function secondsPerBeat(bpm: number) {
  return 60 / clampBpm(bpm);
}

export function millisecondsPerBeat(bpm: number) {
  return secondsPerBeat(bpm) * 1000;
}

export function randomIndex(length: number, currentIndex?: number) {
  if (length <= 1) {
    return 0;
  }

  let next = Math.floor(Math.random() * length);
  while (next === currentIndex) {
    next = Math.floor(Math.random() * length);
  }
  return next;
}

export function getActiveDivisionIndex(divisions: number[], progress: number) {
  const clamped = clampNumber(progress, 0, 0.999999);
  let cursor = 0;

  for (let index = 0; index < divisions.length; index += 1) {
    cursor += divisions[index];
    if (clamped < cursor) {
      return index;
    }
  }

  return divisions.length - 1;
}

export function getDivisionStructureLabel(value: number) {
  if (Math.abs(value - 1) < 0.001) {
    return "한 박";
  }
  if (Math.abs(value - 0.75) < 0.001) {
    return "긴";
  }
  if (Math.abs(value - 0.5) < 0.001) {
    return "긴";
  }
  if (Math.abs(value - 0.25) < 0.001) {
    return "짧";
  }
  if (Math.abs(value - 1 / 3) < 0.001) {
    return "셋잇단";
  }
  return `${Math.round(value * 100)}%`;
}

export function formatBeatValue(value: number) {
  if (Number.isInteger(value)) {
    return `${value}박`;
  }
  return `${value.toFixed(1)}박`;
}
