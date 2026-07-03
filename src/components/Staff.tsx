import { rhythmMap } from "../data/rhythmMap";
import type { ClefType, RhythmNumber } from "../types";
import { NoteGroup } from "./NoteGroup";

type StaffProps = {
  clef: ClefType;
  rhythmNumber: RhythmNumber;
};

export function Staff({ clef, rhythmNumber }: StaffProps) {
  const staffLines = Array.from({ length: 5 }, (_, index) => 48 + index * 13);
  const clefLabel = clef === "bass" ? "낮은음자리표" : "높은음자리표";
  const clefSymbol = clef === "bass" ? "𝄢" : "𝄞";

  return (
    <figure className="staffFigure">
      <svg
        viewBox="0 0 320 148"
        role="img"
        aria-label={`${clefLabel}, ${rhythmMap[rhythmNumber].label}`}
      >
        <rect x={0} y={0} width={320} height={148} rx={8} />
        {staffLines.map((y) => (
          <line
            key={y}
            x1={26}
            x2={294}
            y1={y}
            y2={y}
            className="staffLine"
          />
        ))}
        <text x={42} y={96} className="clefText">
          {clefSymbol}
        </text>
        <g transform="translate(24 0)">
          <NoteGroup rhythmNumber={rhythmNumber} />
        </g>
      </svg>
      <figcaption>{rhythmMap[rhythmNumber].label}</figcaption>
    </figure>
  );
}
