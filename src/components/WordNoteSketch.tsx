import type { WordBeatPattern } from "../types";
import { beatSegmentColors } from "../data/beatColors";

type WordNoteSketchProps = {
  pattern: WordBeatPattern;
};

function isTriplet(divisions: number[]) {
  return divisions.every((division) => Math.abs(division - 1 / 3) < 0.001);
}

export function WordNoteSketch({ pattern }: WordNoteSketchProps) {
  const left = 44;
  const width = 232;
  const y = 64;
  let cursor = 0;
  const notePositions = pattern.divisions.map((division) => {
    const x = left + (cursor + division / 2) * width;
    cursor += division;
    return x;
  });

  return (
    <svg
      className="wordNoteSketch"
      viewBox="0 0 320 116"
      role="img"
      aria-label={`${pattern.label} 간단한 음표 묶음`}
    >
      <line x1={32} x2={288} y1={84} y2={84} className="miniStaffLine" />
      {notePositions.map((x, index) => {
        const noteColor = beatSegmentColors[index % beatSegmentColors.length];

        return (
          <g key={`${pattern.id}-note-${index}`}>
            <ellipse
              cx={x}
              cy={y}
              rx={9}
              ry={6}
              transform={`rotate(-18 ${x} ${y})`}
              className="coloredNote"
              style={{ fill: noteColor }}
            />
            <line
              x1={x + 8}
              x2={x + 8}
              y1={y}
              y2={26}
              className="miniStem"
            />
            {pattern.divisions[index] === 0.75 ? (
              <circle cx={x + 18} cy={y - 3} r={2.8} className="noteDot" />
            ) : null}
            <text x={x} y={104} textAnchor="middle">
              {pattern.syllables[index]}
            </text>
          </g>
        );
      })}
      {notePositions.length > 1 ? (
        <>
          <path
            d={`M ${notePositions[0] + 8} 26 H ${
              notePositions[notePositions.length - 1] + 8
            } V 33 H ${notePositions[0] + 8} Z`}
            className="miniBeam"
          />
          {notePositions.length === 4 ? (
            <path
              d={`M ${notePositions[0] + 8} 38 H ${
                notePositions[notePositions.length - 1] + 8
              } V 45 H ${notePositions[0] + 8} Z`}
              className="miniBeam"
            />
          ) : null}
        </>
      ) : null}
      {isTriplet(pattern.divisions) ? (
        <>
          <path d="M 76 18 H 136 M 184 18 H 244" className="tripletBracket" />
          <text x={160} y={22} textAnchor="middle" className="tripletLabel">
            3
          </text>
        </>
      ) : null}
    </svg>
  );
}
