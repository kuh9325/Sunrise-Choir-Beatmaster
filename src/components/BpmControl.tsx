import { BPM_MAX, BPM_MIN, clampBpm } from "../utils/timing";

type BpmControlProps = {
  bpm: number;
  onChange: (bpm: number) => void;
};

export function BpmControl({ bpm, onChange }: BpmControlProps) {
  const handleNumberChange = (value: string) => {
    const numericValue = Number(value);

    if (!Number.isFinite(numericValue)) {
      return;
    }

    onChange(clampBpm(numericValue));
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
            value={bpm}
            onChange={(event) => handleNumberChange(event.target.value)}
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
