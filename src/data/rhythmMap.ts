import type { RhythmDefinition, RhythmNumber } from "../types";

export const rhythmMap: Record<RhythmNumber, RhythmDefinition> = {
  1: {
    number: 1,
    label: "4분음표 1개",
    description: "한 박을 하나의 4분음표로 유지합니다.",
  },
  2: {
    number: 2,
    label: "8분음표 2개",
    description: "한 박을 8분음표 두 개로 균등하게 나눕니다.",
  },
  3: {
    number: 3,
    label: "8분음표 셋잇단음표 3개",
    description: "한 박을 셋잇단음표 세 개로 균등하게 나눕니다.",
  },
  4: {
    number: 4,
    label: "16분음표 4개",
    description: "한 박을 16분음표 네 개로 균등하게 나눕니다.",
  },
};
