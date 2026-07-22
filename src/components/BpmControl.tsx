import { useEffect, useState } from "react";
import { BPM_MAX, BPM_MIN, clampBpm } from "../utils/timing";

type BpmControlProps = {
  bpm: number;
  onChange: (bpm: number) => void;
};

export function BpmControl({ bpm, onChange }: BpmControlProps) {
  const [draftBpm, setDraftBpm] = useState(String(bpm));

  useEffect(() => {
    setDraftBpm(String(bpm));
  }, [bpm]);

  const handleNumberChange = (value: string) => {
    setDraftBpm(value);

    if (value.trim() === "") {
      return;
    }

    const numericValue = Number(value);

    if (
      !Number.isFinite(numericValue) ||
      numericValue < BPM_MIN ||
      numericValue > BPM_MAX
    ) {
      return;
    }

    onChange(Math.round(numericValue));
  };

  const commitNumberInput = () => {
    const numericValue = Number(draftBpm);
    const nextBpm =
      draftBpm.trim() === "" || !Number.isFinite(numericValue)
        ? bpm
        : clampBpm(numericValue);

    setDraftBpm(String(nextBpm));

    if (nextBpm !== bpm) {
      onChange(nextBpm);
    }
  };

  return (
    <section className="controlBlock bpmControl" aria-label="BPM 조절">
      <div className="controlHeader">
        <h3>BPM</h3>
        <strong>{bpm}</strong>
      </div>
      <div className="bpmInputs">
        <label>
          <span>숫자 입력</span>
          <input
            type="number"
            min={BPM_MIN}
            max={BPM_MAX}
            step={1}
            value={draftBpm}
            onChange={(event) => handleNumberChange(event.target.value)}
            onBlur={commitNumberInput}
            onKeyDown={(event) => {
              if (event.key === "Enter") {
                event.currentTarget.blur();
              }
            }}
          />
        </label>
        <label className="sliderLabel">
          <span>슬라이더</span>
          <input
            type="range"
            min={BPM_MIN}
            max={BPM_MAX}
            value={bpm}
            onChange={(event) => onChange(clampBpm(Number(event.target.value)))}
          />
        </label>
      </div>
      <div className="rangeText">
        <span>{BPM_MIN}</span>
        <span>{BPM_MAX}</span>
      </div>
    </section>
  );
}
