import type { RhythmNumber } from "../types";

type NoteGroupProps = {
  rhythmNumber: RhythmNumber;
  color?: string;
};

type NoteHeadProps = {
  x: number;
  y: number;
  color: string;
};

function NoteHead({ x, y, color }: NoteHeadProps) {
  return (
    <ellipse
      cx={x}
      cy={y}
      rx={10}
      ry={7}
      transform={`rotate(-18 ${x} ${y})`}
      fill={color}
    />
  );
}

function Stem({ x, y, color }: NoteHeadProps) {
  return (
    <line
      x1={x + 8}
      y1={y}
      x2={x + 8}
      y2={y - 44}
      stroke={color}
      strokeWidth={4}
      strokeLinecap="round"
    />
  );
}

function Beam({
  x1,
  x2,
  y,
  color,
}: {
  x1: number;
  x2: number;
  y: number;
  color: string;
}) {
  return (
    <path
      d={`M ${x1} ${y} L ${x2} ${y} L ${x2} ${y + 7} L ${x1} ${y + 7} Z`}
      fill={color}
    />
  );
}

function DrawNotes({
  xs,
  y,
  color,
}: {
  xs: number[];
  y: number;
  color: string;
}) {
  return (
    <>
      {xs.map((x) => (
        <g key={x}>
          <NoteHead x={x} y={y} color={color} />
          <Stem x={x} y={y} color={color} />
        </g>
      ))}
    </>
  );
}

export function NoteGroup({ rhythmNumber, color = "#172033" }: NoteGroupProps) {
  if (rhythmNumber === 1) {
    return (
      <g aria-label="4분음표 1개">
        <NoteHead x={158} y={78} color={color} />
        <Stem x={158} y={78} color={color} />
      </g>
    );
  }

  if (rhythmNumber === 2) {
    const xs = [126, 188];

    return (
      <g aria-label="8분음표 2개">
        <DrawNotes xs={xs} y={78} color={color} />
        <Beam x1={134} x2={196} y={32} color={color} />
      </g>
    );
  }

  if (rhythmNumber === 3) {
    const xs = [102, 158, 214];

    return (
      <g aria-label="8분음표 셋잇단음표 3개">
        <DrawNotes xs={xs} y={78} color={color} />
        <Beam x1={110} x2={222} y={32} color={color} />
        <path
          d="M 97 24 H 145 M 171 24 H 219"
          stroke={color}
          strokeWidth={2}
          strokeLinecap="round"
          fill="none"
        />
        <text
          x={158}
          y={29}
          textAnchor="middle"
          className="tripletNumber"
          fill={color}
        >
          3
        </text>
      </g>
    );
  }

  const xs = [86, 132, 178, 224];

  return (
    <g aria-label="16분음표 4개">
      <DrawNotes xs={xs} y={78} color={color} />
      <Beam x1={94} x2={232} y={32} color={color} />
      <Beam x1={94} x2={232} y={43} color={color} />
    </g>
  );
}
