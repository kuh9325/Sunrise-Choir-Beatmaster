type MetronomeControlsProps = {
  isPlaying: boolean;
  clickEnabled: boolean;
  volume: number;
  accentFirstBeat: boolean;
  beatIndex: number;
  beatProgress: number;
  audioError: string | null;
  onStart: () => Promise<void>;
  onStop: () => void;
  onClickEnabledChange: (enabled: boolean) => void;
  onVolumeChange: (volume: number) => void;
  onAccentFirstBeatChange: (enabled: boolean) => void;
};

export function MetronomeControls({
  isPlaying,
  clickEnabled,
  volume,
  accentFirstBeat,
  beatIndex,
  beatProgress,
  audioError,
  onStart,
  onStop,
  onClickEnabledChange,
  onVolumeChange,
  onAccentFirstBeatChange,
}: MetronomeControlsProps) {
  const beatDots = Array.from({ length: 4 }, (_, index) => index);

  return (
    <section className="controlBlock metronomeControls" aria-label="클릭음">
      <div className="controlHeader">
        <h3>클릭음</h3>
        <button
          type="button"
          className="primaryButton compactButton"
          onClick={() => {
            if (isPlaying) {
              onStop();
              return;
            }

            void onStart();
          }}
        >
          {isPlaying ? "정지" : "재생"}
        </button>
      </div>

      <div className="toggleRow">
        <label>
          <input
            type="checkbox"
            checked={clickEnabled}
            onChange={(event) => onClickEnabledChange(event.target.checked)}
          />
          클릭음 {clickEnabled ? "On" : "Off"}
        </label>
        <label>
          <input
            type="checkbox"
            checked={accentFirstBeat}
            onChange={(event) =>
              onAccentFirstBeatChange(event.target.checked)
            }
          />
          첫 박 강세 {accentFirstBeat ? "On" : "Off"}
        </label>
      </div>

      <label className="sliderLabel">
        <span>볼륨 {Math.round(volume * 100)}%</span>
        <input
          type="range"
          min={0}
          max={1}
          step={0.01}
          value={volume}
          onChange={(event) => onVolumeChange(Number(event.target.value))}
        />
      </label>

      <div className="beatMonitor" aria-label="박자 진행 표시">
        <div className="beatDots">
          {beatDots.map((dot) => (
            <span
              key={dot}
              className={isPlaying && dot === beatIndex ? "isActive" : ""}
            />
          ))}
        </div>
        <div className="beatProgressTrack">
          <span
            style={{
              transform: `scaleX(${isPlaying ? beatProgress : 0})`,
            }}
          />
        </div>
      </div>

      {audioError ? <p className="controlError">{audioError}</p> : null}
    </section>
  );
}
