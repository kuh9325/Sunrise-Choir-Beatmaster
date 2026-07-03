import type { WordBeatPattern } from "../types";
import { getBeatSegmentColor } from "../data/beatColors";

type NoteValue = "quarter" | "eighth" | "sixteenth" | "dotted-eighth";

type BeamPlan = {
  from: number;
  to: number;
  level: 1 | 2;
};

type NoteSketchPlan = {
  values: NoteValue[];
  beams: BeamPlan[];
  isTriplet?: boolean;
};

type WordNoteSketchProps = {
  pattern: WordBeatPattern;
};

const NOTE_Y = 64;
const STEM_TOP = 26;
const STEM_OFFSET = 8;
const BEAM_HEIGHT = 7;
const BEAM_Y: Record<BeamPlan["level"], number> = {
  1: 26,
  2: 39,
};

function getSketchPlan(patternId: string): NoteSketchPlan {
  switch (patternId) {
    case "wa":
      return {
        values: ["quarter"],
        beams: [],
      };
    case "ppongtta":
      return {
        values: ["eighth", "eighth"],
        beams: [{ from: 0, to: 1, level: 1 }],
      };
    case "tico":
      return {
        values: ["dotted-eighth", "sixteenth"],
        beams: [
          { from: 0, to: 1, level: 1 },
          { from: 1, to: 1, level: 2 },
        ],
      };
    case "encho":
      return {
        values: ["sixteenth", "dotted-eighth"],
        beams: [
          { from: 0, to: 1, level: 1 },
          { from: 0, to: 0, level: 2 },
        ],
      };
    case "merona":
      return {
        values: ["eighth", "sixteenth", "sixteenth"],
        beams: [
          { from: 0, to: 2, level: 1 },
          { from: 1, to: 2, level: 2 },
        ],
      };
    case "gugukon":
      return {
        values: ["sixteenth", "sixteenth", "eighth"],
        beams: [
          { from: 0, to: 2, level: 1 },
          { from: 0, to: 1, level: 2 },
        ],
      };
    case "subakba":
      return {
        values: ["sixteenth", "eighth", "sixteenth"],
        beams: [
          { from: 0, to: 2, level: 1 },
          { from: 0, to: 0, level: 2 },
          { from: 2, to: 2, level: 2 },
        ],
      };
    case "babamba":
      return {
        values: ["eighth", "eighth", "eighth"],
        beams: [{ from: 0, to: 2, level: 1 }],
        isTriplet: true,
      };
    case "screwbar":
      return {
        values: ["sixteenth", "sixteenth", "sixteenth", "sixteenth"],
        beams: [
          { from: 0, to: 3, level: 1 },
          { from: 0, to: 3, level: 2 },
        ],
      };
    default:
      return {
        values: patternId ? ["quarter"] : [],
        beams: [],
      };
  }
}

function getNotePositions(divisions: number[]) {
  const left = 44;
  const width = 232;
  let cursor = 0;

  return divisions.map((division) => {
    const x = left + (cursor + division / 2) * width;
    cursor += division;
    return x;
  });
}

function getStemX(noteX: number) {
  return noteX + STEM_OFFSET;
}

function getBeamRange(beam: BeamPlan, stemPositions: number[]) {
  const start = stemPositions[beam.from];
  const end = stemPositions[beam.to];

  if (start === undefined || end === undefined) {
    return undefined;
  }

  if (beam.from === beam.to) {
    const isLeftFlag = beam.from === stemPositions.length - 1;
    const flagLength = 34;

    return isLeftFlag
      ? { x1: start - flagLength, x2: start }
      : { x1: start, x2: start + flagLength };
  }

  return { x1: Math.min(start, end), x2: Math.max(start, end) };
}

function renderBeam(beam: BeamPlan, stemPositions: number[]) {
  const range = getBeamRange(beam, stemPositions);

  if (!range) {
    return null;
  }

  const y = BEAM_Y[beam.level];

  return (
    <path
      key={`beam-${beam.level}-${beam.from}-${beam.to}`}
      d={`M ${range.x1} ${y} H ${range.x2} V ${y + BEAM_HEIGHT} H ${
        range.x1
      } Z`}
      className="miniBeam"
    />
  );
}

export function WordNoteSketch({ pattern }: WordNoteSketchProps) {
  const plan = getSketchPlan(pattern.id);
  const notePositions = getNotePositions(pattern.divisions);
  const stemPositions = notePositions.map(getStemX);

  return (
    <svg
      className="wordNoteSketch"
      viewBox="0 0 320 116"
      role="img"
      aria-label={`${pattern.label} 실제 리듬 음표 묶음`}
    >
      <line x1={32} x2={288} y1={84} y2={84} className="miniStaffLine" />

      {notePositions.map((x, index) => {
        const noteValue = plan.values[index] ?? "quarter";
        const noteColor = getBeatSegmentColor(pattern.id, index);

        return (
          <g key={`${pattern.id}-note-${index}`}>
            <ellipse
              cx={x}
              cy={NOTE_Y}
              rx={9}
              ry={6}
              transform={`rotate(-18 ${x} ${NOTE_Y})`}
              className="coloredNote"
              style={{ fill: noteColor }}
            />
            <line
              x1={getStemX(x)}
              x2={getStemX(x)}
              y1={NOTE_Y}
              y2={STEM_TOP}
              className="miniStem"
            />
            {noteValue === "dotted-eighth" ? (
              <circle
                cx={x + 19}
                cy={NOTE_Y - 4}
                r={3}
                className="noteDot"
              />
            ) : null}
            <text x={x} y={104} textAnchor="middle">
              {pattern.syllables[index]}
            </text>
          </g>
        );
      })}

      {plan.beams.map((beam) => renderBeam(beam, stemPositions))}

      {plan.isTriplet ? (
        <>
          <path
            d="M 76 18 H 134 M 186 18 H 244"
            className="tripletBracket"
          />
          <path d="M 76 18 V 25 M 244 18 V 25" className="tripletBracket" />
          <text x={160} y={22} textAnchor="middle" className="tripletLabel">
            3
          </text>
        </>
      ) : null}
    </svg>
  );
}
