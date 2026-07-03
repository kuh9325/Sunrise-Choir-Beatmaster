import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { BeatInstructionGrid } from "../components/BeatInstructionGrid";
import { BpmControl } from "../components/BpmControl";
import { GrandStaff } from "../components/GrandStaff";
import { LevelToggles } from "../components/LevelToggles";
import { LionMascot } from "../components/LionMascot";
import { MetronomeControls } from "../components/MetronomeControls";
import { TempoButtons } from "../components/TempoButtons";
import { dualBeatLevels } from "../data/dualBeatLevels";
import { rhythmMap } from "../data/rhythmMap";
import { useMetronome } from "../hooks/useMetronome";
import type { DualBeatLevelId } from "../types";
import { millisecondsPerBeat, randomIndex } from "../utils/timing";

const defaultEnabledLevels: Record<DualBeatLevelId, boolean> = {
  level1: true,
  level2: true,
  level3: true,
};

export function DualBeatChallengePage() {
  const [bpm, setBpm] = useState(100);
  const [patternIndex, setPatternIndex] = useState(0);
  const [enabledLevels, setEnabledLevels] = useState(defaultEnabledLevels);
  const [isAutoRunning, setIsAutoRunning] = useState(false);
  const [measureBeat, setMeasureBeat] = useState(1);
  const autoAnchorRef = useRef(0);
  const metronome = useMetronome({ bpm });
  const { start: startMetronome, stop: stopMetronome } = metronome;

  const activeSequence = useMemo(
    () =>
      dualBeatLevels
        .filter((level) => enabledLevels[level.id])
        .flatMap((level) =>
          level.patterns.map((pattern, index) => ({
            pattern,
            levelId: level.id,
            levelLabel: level.label,
            patternNumberInLevel: index + 1,
            levelPatternCount: level.patterns.length,
          })),
        ),
    [enabledLevels],
  );

  const hasActiveLevels = activeSequence.length > 0;
  const currentEntry = hasActiveLevels ? activeSequence[patternIndex] : null;
  const currentPattern = currentEntry?.pattern ?? { left: 1, right: 1 };
  const currentMeasureBeat = isAutoRunning ? measureBeat : 1;

  const toggleLevel = useCallback((levelId: DualBeatLevelId) => {
    setEnabledLevels((current) => ({
      ...current,
      [levelId]: !current[levelId],
    }));
    if (isAutoRunning) {
      autoAnchorRef.current = performance.now();
      setMeasureBeat(1);
    }
  }, [isAutoRunning]);

  const resetMeasureTimer = useCallback(() => {
    if (isAutoRunning) {
      autoAnchorRef.current = performance.now();
      setMeasureBeat(1);
    }
  }, [isAutoRunning]);

  const goPrevious = useCallback(() => {
    if (!hasActiveLevels) {
      return;
    }

    setPatternIndex((current) =>
      current === 0 ? activeSequence.length - 1 : current - 1,
    );
    resetMeasureTimer();
  }, [activeSequence.length, hasActiveLevels, resetMeasureTimer]);

  const goNext = useCallback(() => {
    if (!hasActiveLevels) {
      return;
    }

    setPatternIndex((current) => (current + 1) % activeSequence.length);
    resetMeasureTimer();
  }, [activeSequence.length, hasActiveLevels, resetMeasureTimer]);

  const goRandom = useCallback(() => {
    if (!hasActiveLevels) {
      return;
    }

    setPatternIndex((current) => randomIndex(activeSequence.length, current));
    resetMeasureTimer();
  }, [activeSequence.length, hasActiveLevels, resetMeasureTimer]);

  const toggleAuto = useCallback(async () => {
    if (isAutoRunning) {
      setIsAutoRunning(false);
      setMeasureBeat(1);
      stopMetronome();
      return;
    }

    if (!hasActiveLevels) {
      return;
    }

    await startMetronome();
    autoAnchorRef.current = performance.now();
    setMeasureBeat(1);
    setIsAutoRunning(true);
  }, [hasActiveLevels, isAutoRunning, startMetronome, stopMetronome]);

  useEffect(() => {
    if (activeSequence.length === 0) {
      setPatternIndex(0);
      if (isAutoRunning) {
        setIsAutoRunning(false);
        setMeasureBeat(1);
        stopMetronome();
      }
      return;
    }

    if (patternIndex >= activeSequence.length) {
      setPatternIndex(0);
    }
  }, [activeSequence.length, isAutoRunning, patternIndex, stopMetronome]);

  useEffect(() => {
    if (!isAutoRunning || activeSequence.length === 0) {
      return undefined;
    }

    let animationFrameId = 0;

    const advanceByBpm = (now: number) => {
      const interval = millisecondsPerBeat(bpm) * 4;
      const elapsed = now - autoAnchorRef.current;
      const beatLength = millisecondsPerBeat(bpm);
      const nextMeasureBeat = Math.min(
        4,
        Math.floor((elapsed % interval) / beatLength) + 1,
      );

      setMeasureBeat(nextMeasureBeat);

      if (elapsed >= interval) {
        const steps = Math.floor(elapsed / interval);
        autoAnchorRef.current += steps * interval;
        setMeasureBeat(1);
        setPatternIndex((current) => (current + steps) % activeSequence.length);
      }

      animationFrameId = window.requestAnimationFrame(advanceByBpm);
    };

    animationFrameId = window.requestAnimationFrame(advanceByBpm);

    return () => {
      window.cancelAnimationFrame(animationFrameId);
    };
  }, [activeSequence.length, bpm, isAutoRunning]);

  return (
    <article className="pageLayout dualPage">
      <header className="pageHeader">
        <div>
          <p className="eyebrow">A1M1 · Page 1</p>
          <h1>양손 박자 챌린지</h1>
          <p>
            왼쪽 지시는 낮은음자리표, 오른쪽 지시는 높은음자리표입니다.
            악보는 위가 높은음자리표, 아래가 낮은음자리표입니다.
          </p>
        </div>
        <LionMascot label="양손 박자를 안내하는 사자왕 캐릭터" tone="coral" />
      </header>

      <section className="patternStatus" aria-label="현재 패턴">
        <strong>
          현재 패턴{" "}
          {hasActiveLevels ? `${patternIndex + 1} / ${activeSequence.length}` : "없음"}
        </strong>
        {currentEntry ? (
          <span>
            {currentEntry.levelLabel} {currentEntry.patternNumberInLevel} /{" "}
            {currentEntry.levelPatternCount}
          </span>
        ) : (
          <span>단계를 하나 이상 선택해주세요.</span>
        )}
        <span>
          왼쪽 {currentPattern.left}: {rhythmMap[currentPattern.left].label}
        </span>
        <span>
          오른쪽 {currentPattern.right}: {rhythmMap[currentPattern.right].label}
        </span>
        <span>현재 마디: {currentMeasureBeat} / 4</span>
      </section>

      <section className="dualPracticeBoard" aria-label="양손 지시와 악보">
        <BeatInstructionGrid
          left={currentPattern.left}
          right={currentPattern.right}
        />
        <div
          className={
            isAutoRunning ? "grandStaffPanel isPulsing" : "grandStaffPanel"
          }
        >
          <GrandStaff
            trebleRhythm={currentPattern.right}
            bassRhythm={currentPattern.left}
          />
        </div>
      </section>

      <section className="practiceControls" aria-label="양손 박자 조작">
        <div className="transportControls">
          <button type="button" onClick={goPrevious} disabled={!hasActiveLevels}>
            이전 패턴
          </button>
          <button type="button" onClick={goNext} disabled={!hasActiveLevels}>
            다음 패턴
          </button>
          <button type="button" onClick={goRandom} disabled={!hasActiveLevels}>
            랜덤 패턴
          </button>
          <button
            type="button"
            className="primaryButton"
            onClick={toggleAuto}
            disabled={!hasActiveLevels}
          >
            {isAutoRunning ? "자동 진행 정지" : "자동 진행 시작"}
          </button>
        </div>

        {!hasActiveLevels ? (
          <p className="inlineNotice">단계를 하나 이상 선택해주세요.</p>
        ) : null}

        <div className="controlGrid dualControlGrid">
          <LevelToggles enabledLevels={enabledLevels} onToggle={toggleLevel} />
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
