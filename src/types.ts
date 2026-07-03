export type RhythmNumber = 1 | 2 | 3 | 4;

export type ClefType = "bass" | "treble";

export type DualBeatPattern = {
  left: RhythmNumber;
  right: RhythmNumber;
};

export type DualBeatLevelId = "level1" | "level2" | "level3";

export type DualBeatLevel = {
  id: DualBeatLevelId;
  label: string;
  patterns: DualBeatPattern[];
};

export type RhythmDefinition = {
  number: RhythmNumber;
  label: string;
  description: string;
};

export type WordBeatPattern = {
  id: string;
  label: string;
  syllables: string[];
  divisions: number[];
  description: string;
  imageSrc?: string;
};

export type TempoMarking = {
  id: string;
  label: string;
  bpm: number;
};
