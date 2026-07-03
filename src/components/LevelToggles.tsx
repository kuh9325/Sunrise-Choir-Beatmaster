import { dualBeatLevels } from "../data/dualBeatLevels";
import type { DualBeatLevelId } from "../types";

type LevelTogglesProps = {
  enabledLevels: Record<DualBeatLevelId, boolean>;
  onToggle: (levelId: DualBeatLevelId) => void;
};

export function LevelToggles({
  enabledLevels,
  onToggle,
}: LevelTogglesProps) {
  return (
    <section className="controlBlock levelToggles" aria-label="단계 선택">
      <div className="controlHeader">
        <h3>단계 선택</h3>
      </div>
      <div className="levelToggleGrid">
        {dualBeatLevels.map((level) => (
          <button
            key={level.id}
            type="button"
            className={enabledLevels[level.id] ? "isSelected" : ""}
            onClick={() => onToggle(level.id)}
            aria-pressed={enabledLevels[level.id]}
          >
            {level.label} {enabledLevels[level.id] ? "On" : "Off"}
          </button>
        ))}
      </div>
    </section>
  );
}
