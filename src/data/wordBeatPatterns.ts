import type { WordBeatPattern } from "../types";

export const wordBeatPatterns: WordBeatPattern[] = [
  {
    id: "wa",
    label: "와",
    syllables: ["와"],
    divisions: [1],
    description: "한 박을 통째로 말합니다.",
  },
  {
    id: "bbangtta",
    label: "빵따",
    syllables: ["빵", "따"],
    divisions: [0.5, 0.5],
    description: "한 박을 둘로 균등하게 나눕니다.",
  },
  {
    id: "tico",
    label: "티코",
    syllables: ["티", "코"],
    divisions: [0.75, 0.25],
    description: "긴 음 뒤에 짧은 음이 붙는 리듬입니다.",
  },
  {
    id: "encho",
    label: "엔초",
    syllables: ["엔", "초"],
    divisions: [0.25, 0.75],
    description: "짧은 음 뒤에 긴 음이 오는 리듬입니다.",
  },
  {
    id: "merona",
    label: "메로나",
    syllables: ["메", "로", "나"],
    divisions: [0.5, 0.25, 0.25],
    description: "긴 음 하나 뒤에 짧은 음 두 개가 오는 리듬입니다.",
  },
  {
    id: "gugukon",
    label: "구구콘",
    syllables: ["구", "구", "콘"],
    divisions: [0.25, 0.25, 0.5],
    description: "짧은 음 두 개 뒤에 긴 음이 오는 리듬입니다.",
  },
  {
    id: "subakba",
    label: "수박바",
    syllables: ["수", "박", "바"],
    divisions: [0.25, 0.5, 0.25],
    description: "짧은 음, 긴 음, 짧은 음 순서의 리듬입니다.",
  },
  {
    id: "babamba",
    label: "바밤바",
    syllables: ["바", "밤", "바"],
    divisions: [1 / 3, 1 / 3, 1 / 3],
    description: "한 박을 셋으로 균등하게 나누는 셋잇단 리듬입니다.",
  },
  {
    id: "screwbar",
    label: "스크류바",
    syllables: ["스", "크", "류", "바"],
    divisions: [0.25, 0.25, 0.25, 0.25],
    description: "한 박을 넷으로 균등하게 나누는 리듬입니다.",
  },
];
