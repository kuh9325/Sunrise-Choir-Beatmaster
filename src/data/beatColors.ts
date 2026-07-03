export const defaultBeatSegmentColors = [
  "#df3f3a",
  "#f0c24b",
  "#2f9d55",
  "#1f4f9c",
];

export const beatPatternColors: Record<string, string[]> = {
  wa: ["#d93b35"],
  ppongtta: ["#df3f3a", "#f4d14b"],
  tico: ["#f2cc43", "#2f9d55"],
  encho: ["#1f4f9c", "#79c9ef"],
  merona: ["#7bd447", "#d9f26f", "#238a43"],
  gugukon: ["#7a4f28", "#9a7b3e", "#f0c24b"],
  subakba: ["#2f9d55", "#f06f93", "#75c74d"],
  babamba: ["#6f3b23", "#9c5a2e", "#c98a4a"],
  screwbar: ["#c9282d", "#e33e45", "#f15f5d", "#ff8b80"],
};

export function getBeatSegmentColor(patternId: string, index: number) {
  const palette = beatPatternColors[patternId] ?? defaultBeatSegmentColors;

  return palette[index % palette.length];
}
