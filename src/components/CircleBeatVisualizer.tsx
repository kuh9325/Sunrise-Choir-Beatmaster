import type { WordBeatPattern } from "../types";
import { getBeatSegmentColor } from "../data/beatColors";

type CircleBeatVisualizerProps = {
  pattern: WordBeatPattern;
  activeIndex?: number;
  progress?: number;
  isActive?: boolean;
};

const START_ANGLE = 270;
const MIN_VISIBLE_FILL = 0.001;

function clampProgress(value: number) {
  return Math.min(1, Math.max(0, value));
}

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

function describeDonutSegment(
  centerX: number,
  centerY: number,
  outerRadius: number,
  innerRadius: number,
  startAngle: number,
  endAngle: number,
) {
  const outerStart = polarToCartesian(centerX, centerY, outerRadius, startAngle);
  const outerEnd = polarToCartesian(centerX, centerY, outerRadius, endAngle);
  const innerEnd = polarToCartesian(centerX, centerY, innerRadius, endAngle);
  const innerStart = polarToCartesian(centerX, centerY, innerRadius, startAngle);
  const largeArcFlag = Math.abs(endAngle - startAngle) <= 180 ? 0 : 1;

  return [
    `M ${outerStart.x} ${outerStart.y}`,
    `A ${outerRadius} ${outerRadius} 0 ${largeArcFlag} 0 ${outerEnd.x} ${outerEnd.y}`,
    `L ${innerEnd.x} ${innerEnd.y}`,
    `A ${innerRadius} ${innerRadius} 0 ${largeArcFlag} 1 ${innerStart.x} ${innerStart.y}`,
    "Z",
  ].join(" ");
}

export function CircleBeatVisualizer({
  pattern,
  activeIndex,
  progress = 1,
  isActive = false,
}: CircleBeatVisualizerProps) {
  const center = 92;
  const outerRadius = 72;
  const innerRadius = 34;
  const ringRadius = (outerRadius + innerRadius) / 2;
  const currentProgress = clampProgress(progress);
  let cursor = 0;

  return (
    <svg
      className="circleBeat"
      viewBox="0 0 184 184"
      role="img"
      aria-label={`${pattern.label} 원형 박자 분할`}
    >
      <circle cx={center} cy={center} r={outerRadius + 7} className="circleRim" />
      {pattern.divisions.map((division, index) => {
        const startAngle = START_ANGLE - cursor * 360;
        const endAngle = START_ANGLE - (cursor + division) * 360;
        const midAngle = startAngle - (division * 360) / 2;
        const labelPosition = polarToCartesian(center, center, 53, midAngle);
        const isFullCircle = pattern.divisions.length === 1;
        const fill = getBeatSegmentColor(pattern.id, index);
        const segmentStart = cursor;
        const fillRatio = isActive
          ? clampProgress((currentProgress - segmentStart) / division)
          : 1;
        const filledEndAngle =
          startAngle - division * fillRatio * 360;

        cursor += division;

        return (
          <g
            key={`${pattern.id}-${index}`}
            className={activeIndex === index ? "isActive" : ""}
          >
            {isFullCircle ? (
              <circle
                cx={center}
                cy={center}
                r={ringRadius}
                className="circleSegmentBase circleSegmentRing"
              />
            ) : (
              <path
                d={describeDonutSegment(
                  center,
                  center,
                  outerRadius,
                  innerRadius,
                  startAngle,
                  endAngle,
                )}
                className="circleSegmentBase"
              />
            )}
            {fillRatio > MIN_VISIBLE_FILL ? (
              isFullCircle && fillRatio > 0.999 ? (
                <circle
                  cx={center}
                  cy={center}
                  r={ringRadius}
                  className="circleSegmentFill circleSegmentRing"
                  style={{ stroke: fill }}
                />
              ) : (
                <path
                  d={describeDonutSegment(
                    center,
                    center,
                    outerRadius,
                    innerRadius,
                    startAngle,
                    filledEndAngle,
                  )}
                  className="circleSegmentFill"
                  style={{ fill }}
                />
              )
            ) : null}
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
      <circle cx={center} cy={center} r={outerRadius} className="circleOutline" />
      <circle cx={center} cy={center} r={innerRadius} className="circleInner" />
    </svg>
  );
}
