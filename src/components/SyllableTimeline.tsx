import type { WordBeatPattern } from "../types";
import {
  getActiveDivisionIndex,
  getDivisionStructureLabel,
} from "../utils/timing";

type SyllableTimelineProps = {
  pattern: WordBeatPattern;
  progress: number;
  isActive: boolean;
};

export function SyllableTimeline({
  pattern,
  progress,
  isActive,
}: SyllableTimelineProps) {
  const activeIndex = isActive
    ? getActiveDivisionIndex(pattern.divisions, progress)
    : undefined;

  return (
    <div className="syllableTimeline" aria-label="1박 타임라인">
      <div className="timelineTrack">
        {pattern.divisions.map((division, index) => (
          <div
            key={`${pattern.id}-${index}`}
            className={activeIndex === index ? "timelineCell isActive" : "timelineCell"}
            style={{ width: `${division * 100}%` }}
          >
            <strong>{pattern.syllables[index]}</strong>
            <span>{getDivisionStructureLabel(division)}</span>
          </div>
        ))}
        <span
          className="timelinePlayhead"
          style={{
            left: `${isActive ? Math.min(100, Math.max(0, progress * 100)) : 0}%`,
            opacity: isActive ? 1 : 0,
          }}
        />
      </div>
      <div className="timelineScale">
        <span>0</span>
        <span>1박</span>
      </div>
    </div>
  );
}
