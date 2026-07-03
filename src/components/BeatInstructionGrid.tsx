import type { RhythmNumber } from "../types";

type BeatInstructionGridProps = {
  left: RhythmNumber;
  right: RhythmNumber;
};

const instructionRows: RhythmNumber[] = [4, 3, 2, 1];

export function BeatInstructionGrid({ left, right }: BeatInstructionGridProps) {
  return (
    <section className="instructionBoard" aria-label="양손 지시판">
      <div className="instructionHeader">
        <span>낮은음자리표</span>
        <span>높은음자리표</span>
      </div>
      <div className="instructionGrid">
        {instructionRows.map((number) => (
          <div className="instructionRow" key={number}>
            <div
              className={
                left === number
                  ? "instructionCell bass isActive"
                  : "instructionCell bass"
              }
            >
              {number}
            </div>
            <div
              className={
                right === number
                  ? "instructionCell treble isActive"
                  : "instructionCell treble"
              }
            >
              {number}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
