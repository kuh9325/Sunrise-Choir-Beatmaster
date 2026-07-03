import { rhythmMap } from "../data/rhythmMap";
import type { RhythmNumber } from "../types";
import { NoteGroup } from "./NoteGroup";

type GrandStaffProps = {
  trebleRhythm: RhythmNumber;
  bassRhythm: RhythmNumber;
};

export function GrandStaff({ trebleRhythm, bassRhythm }: GrandStaffProps) {
  const trebleLines = Array.from({ length: 5 }, (_, index) => 52 + index * 13);
  const bassLines = Array.from({ length: 5 }, (_, index) => 190 + index * 13);

  return (
    <figure className="grandStaffFigure">
      <svg
        className="grandStaff"
        viewBox="0 0 760 310"
        role="img"
        aria-label={`위 높은음자리표 ${rhythmMap[trebleRhythm].label}, 아래 낮은음자리표 ${rhythmMap[bassRhythm].label}`}
      >
        <rect x={0} y={0} width={760} height={310} rx={8} />
        <path
          d="M 52 52 C 28 70, 28 118, 52 132 M 52 190 C 28 208, 28 256, 52 270"
          className="grandBracket"
        />
        <line x1={82} x2={82} y1={52} y2={104} className="grandBarline" />
        <line x1={82} x2={82} y1={190} y2={242} className="grandBarline" />
        <line x1={82} x2={82} y1={104} y2={190} className="grandConnector" />

        {trebleLines.map((y) => (
          <line key={`treble-${y}`} x1={82} x2={710} y1={y} y2={y} />
        ))}
        {bassLines.map((y) => (
          <line key={`bass-${y}`} x1={82} x2={710} y1={y} y2={y} />
        ))}

        <text x={108} y={99} className="grandClefText">
          𝄞
        </text>
        <text x={108} y={239} className="grandClefText bassClefText">
          𝄢
        </text>

        <g transform="translate(290 0)">
          <NoteGroup rhythmNumber={trebleRhythm} />
        </g>
        <g transform="translate(290 138)">
          <NoteGroup rhythmNumber={bassRhythm} />
        </g>

        <text x={620} y={37} className="staffCaption">
          높은음자리표: {rhythmMap[trebleRhythm].label}
        </text>
        <text x={620} y={281} className="staffCaption">
          낮은음자리표: {rhythmMap[bassRhythm].label}
        </text>
      </svg>
      <figcaption>
        오른쪽 지시는 위 보표, 왼쪽 지시는 아래 보표에 표시됩니다.
      </figcaption>
    </figure>
  );
}
