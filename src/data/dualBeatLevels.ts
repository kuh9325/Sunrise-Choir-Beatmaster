import type { DualBeatLevel } from "../types";

export const dualBeatLevels: DualBeatLevel[] = [
  {
    id: "level1",
    label: "1단계",
    patterns: [
      { left: 1, right: 1 },
      { left: 2, right: 1 },
      { left: 1, right: 2 },
      { left: 3, right: 1 },
      { left: 1, right: 3 },
      { left: 4, right: 1 },
      { left: 1, right: 4 },
    ],
  },
  {
    id: "level2",
    label: "2단계",
    patterns: [
      { left: 2, right: 2 },
      { left: 3, right: 2 },
      { left: 2, right: 3 },
      { left: 4, right: 2 },
      { left: 2, right: 4 },
    ],
  },
  {
    id: "level3",
    label: "3단계",
    patterns: [
      { left: 3, right: 3 },
      { left: 4, right: 3 },
      { left: 3, right: 4 },
      { left: 4, right: 4 },
      { left: 3, right: 3 },
      { left: 2, right: 2 },
      { left: 1, right: 1 },
    ],
  },
];
