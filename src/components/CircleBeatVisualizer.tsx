import type { WordBeatPattern } from "../types";

type CircleBeatVisualizerProps = {
  pattern: WordBeatPattern;
  activeIndex?: number;
};

const segmentColors = [
  "#f36b5f",
  "#3aa6a1",
  "#f4b942",
  "#6d78d8",
  "#df6fb2",
];
const START_ANGLE = 225;

function polarToCartesian(
  centerX: number,
  centerY: number,
  radius: number,
  angleInDegrees: number,
) {
  const angleInRadians = (angleInDegrees * Math.PI) / 180;

  return {
    x: centerX + radius * Math.cos(angleInRadians),
    y: centerY + radius * Math.sin(angleInRadians),
  };
}

function describeSector(
  centerX: number,
  centerY: number,
  radius: number,
  startAngle: number,
  endAngle: number,
) {
  const start = polarToCartesian(centerX, centerY, radius, startAngle);
  const end = polarToCartesian(centerX, centerY, radius, endAngle);
  const largeArcFlag = Math.abs(endAngle - startAngle) <= 180 ? 0 : 1;
  const sweepFlag = 1;

  return [
    `M ${centerX} ${centerY}`,
    `L ${start.x} ${start.y}`,
    `A ${radius} ${radius} 0 ${largeArcFlag} ${sweepFlag} ${end.x} ${end.y}`,
    "Z",
  ].join(" ");
}

export function CircleBeatVisualizer({
  pattern,
  activeIndex,
}: CircleBeatVisualizerProps) {
  const center = 92;
  const radius = 72;
  let cursor = 0;

  return (
    <svg
      className="circleBeat"
      viewBox="0 0 184 184"
      role="img"
      aria-label={`${pattern.label} 원형 박자 분할`}
    >
      <circle cx={center} cy={center} r={radius + 7} className="circleRim" />
      {pattern.divisions.map((division, index) => {
        const startAngle = START_ANGLE + cursor * 360;
        const endAngle = START_ANGLE + (cursor + division) * 360;
        const midAngle = startAngle + (division * 360) / 2;
        const labelPosition = polarToCartesian(center, center, 43, midAngle);
        const isFullCircle = pattern.divisions.length === 1;
        const fill = segmentColors[index % segmentColors.length];

        cursor += division;

        return (
          <g
            key={`${pattern.id}-${index}`}
            className={activeIndex === index ? "isActive" : ""}
          >
            {isFullCircle ? (
              <circle cx={center} cy={center} r={radius} fill={fill} />
            ) : (
              <path
                d={describeSector(center, center, radius, startAngle, endAngle)}
                fill={fill}
              />
            )}
            <text
              x={labelPosition.x}
              y={labelPosition.y + 6}
              textAnchor="middle"
            >
              {pattern.syllables[index]}
            </text>
          </g>
        );
      })}
      <circle cx={center} cy={center} r={radius} className="circleOutline" />
    </svg>
  );
}
