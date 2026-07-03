import { useCallback, useEffect, useRef, useState } from "react";
import { BpmControl } from "../components/BpmControl";
import { LionMascot } from "../components/LionMascot";
import { MetronomeControls } from "../components/MetronomeControls";
import { Staff } from "../components/Staff";
import { TempoButtons } from "../components/TempoButtons";
import { dualBeatPatterns } from "../data/dualBeatPatterns";
import { rhythmMap } from "../data/rhythmMap";
import { useMetronome } from "../hooks/useMetronome";
import { millisecondsPerBeat, randomIndex } from "../utils/timing";

export function DualBeatChallengePage() {
  const [bpm, setBpm] = useState(100);
  const [patternIndex, setPatternIndex] = useState(0);
  const [isAutoRunning, setIsAutoRunning] = useState(false);
  const autoAnchorRef = useRef(0);
  const metronome = useMetronome({ bpm });
  const currentPattern = dualBeatPatterns[patternIndex];

  const goPrevious = useCallback(() => {
    setPatternIndex((current) =>
      current === 0 ? dualBeatPatterns.length - 1 : current - 1,
    );
  }, []);

  const goNext = useCallback(() => {
    setPatternIndex((current) => (current + 1) % dualBeatPatterns.length);
  }, []);

  const goRandom = useCallback(() => {
    setPatternIndex((current) => randomIndex(dualBeatPatterns.length, current));
  }, []);

  const toggleAuto = useCallback(async () => {
    if (isAutoRunning) {
      setIsAutoRunning(false);
      metronome.stop();
      return;
    }

    await metronome.start();
    autoAnchorRef.current = performance.now();
    setIsAutoRunning(true);
  }, [isAutoRunning, metronome]);

  useEffect(() => {
    if (!isAutoRunning) {
      return undefined;
    }

    let animationFrameId = 0;

    const advanceByBpm = (now: number) => {
      const interval = millisecondsPerBeat(bpm);
      const elapsed = now - autoAnchorRef.current;

      if (elapsed >= interval) {
        const steps = Math.floor(elapsed / interval);
        autoAnchorRef.current += steps * interval;
        setPatternIndex(
          (current) => (current + steps) % dualBeatPatterns.length,
        );
      }

      animationFrameId = window.requestAnimationFrame(advanceByBpm);
    };

    animationFrameId = window.requestAnimationFrame(advanceByBpm);

    return () => {
      window.cancelAnimationFrame(animationFrameId);
    };
  }, [bpm, isAutoRunning]);

  return (
    <article className="pageLayout dualPage">
      <header className="pageHeader">
        <div>
          <p className="eyebrow">Page 1</p>
          <h1>양손 박자 챌린지</h1>
          <p>
            왼쪽 지시는 낮은음자리표, 오른쪽 지시는 높은음자리표입니다.
          </p>
        </div>
        <LionMascot label="양손 박자를 안내하는 사자왕 캐릭터" tone="coral" />
      </header>

      <section className="patternStatus" aria-label="현재 패턴">
        <strong>
          현재 패턴 {patternIndex + 1} / {dualBeatPatterns.length}
        </strong>
        <span>
          왼쪽 {currentPattern.left}: {rhythmMap[currentPattern.left].label}
        </span>
        <span>
          오른쪽 {currentPattern.right}: {rhythmMap[currentPattern.right].label}
        </span>
      </section>

      <section className="dualCards" aria-label="양손 보표">
        <div className={isAutoRunning ? "rhythmCard isPulsing" : "rhythmCard"}>
          <div className="cardTopline">
            <span>왼쪽 지시</span>
            <strong>{currentPattern.left}</strong>
          </div>
          <h2>낮은음자리표</h2>
          <Staff clef="bass" rhythmNumber={currentPattern.left} />
          <p>{rhythmMap[currentPattern.left].description}</p>
        </div>

        <div className={isAutoRunning ? "rhythmCard isPulsing" : "rhythmCard"}>
          <div className="cardTopline">
            <span>오른쪽 지시</span>
            <strong>{currentPattern.right}</strong>
          </div>
          <h2>높은음자리표</h2>
          <Staff clef="treble" rhythmNumber={currentPattern.right} />
          <p>{rhythmMap[currentPattern.right].description}</p>
        </div>
      </section>

      <section className="practiceControls" aria-label="양손 박자 조작">
        <div className="transportControls">
          <button type="button" onClick={goPrevious}>
            이전 패턴
          </button>
          <button type="button" onClick={goNext}>
            다음 패턴
          </button>
          <button type="button" onClick={goRandom}>
            랜덤 패턴
          </button>
          <button type="button" className="primaryButton" onClick={toggleAuto}>
            {isAutoRunning ? "자동 진행 정지" : "자동 진행 시작"}
          </button>
        </div>

        <div className="controlGrid">
          <BpmControl bpm={bpm} onChange={setBpm} />
          <TempoButtons bpm={bpm} onSelect={setBpm} />
          <MetronomeControls
            isPlaying={metronome.isPlaying}
            clickEnabled={metronome.clickEnabled}
            volume={metronome.volume}
            accentFirstBeat={metronome.accentFirstBeat}
            beatIndex={metronome.beatIndex}
            beatProgress={metronome.beatProgress}
            audioError={metronome.audioError}
            onStart={metronome.start}
            onStop={metronome.stop}
            onClickEnabledChange={metronome.setClickEnabled}
            onVolumeChange={metronome.setVolume}
            onAccentFirstBeatChange={metronome.setAccentFirstBeat}
          />
        </div>
      </section>
    </article>
  );
}
