import { useCallback, useEffect, useRef, useState } from "react";
import { BpmControl } from "../components/BpmControl";
import { CircleBeatVisualizer } from "../components/CircleBeatVisualizer";
import { LionMascot } from "../components/LionMascot";
import { MetronomeControls } from "../components/MetronomeControls";
import { PatternImage } from "../components/PatternImage";
import { SyllableTimeline } from "../components/SyllableTimeline";
import { TempoButtons } from "../components/TempoButtons";
import { WordNoteSketch } from "../components/WordNoteSketch";
import { wordBeatPatterns } from "../data/wordBeatPatterns";
import { useMetronome } from "../hooks/useMetronome";
import {
  DEFAULT_SPEED_SCALE,
  GAP_MAX,
  GAP_MIN,
  SPEED_MAX,
  SPEED_MIN,
  clampNumber,
  formatBeatValue,
  getActiveDivisionIndex,
  getDivisionStructureLabel,
  millisecondsPerBeat,
  randomIndex,
} from "../utils/timing";

type AutoPhase = "card" | "gap";
const CARD_BEATS = 4;

function formatSpeedScale(value: number) {
  return `${Number(value.toFixed(2))}x`;
}

export function SayTheWordOnBeatPage() {
  const [bpm, setBpm] = useState(100);
  const [cardIndex, setCardIndex] = useState(0);
  const [gapBeats, setGapBeats] = useState(1);
  const [speedScale, setSpeedScale] = useState(DEFAULT_SPEED_SCALE);
  const [isAutoRunning, setIsAutoRunning] = useState(false);
  const [autoPhase, setAutoPhase] = useState<AutoPhase>("card");
  const [cardProgress, setCardProgress] = useState(0);
  const [gapProgress, setGapProgress] = useState(0);
  const phaseRef = useRef<AutoPhase>("card");
  const phaseStartRef = useRef(0);
  const metronome = useMetronome({ bpm });
  const { start: startMetronome, stop: stopMetronome } = metronome;
  const currentPattern = wordBeatPatterns[cardIndex];

  const resetCardPhase = useCallback(() => {
    phaseRef.current = "card";
    phaseStartRef.current = performance.now();
    setAutoPhase("card");
    setCardProgress(0);
    setGapProgress(0);
  }, []);

  const goPrevious = useCallback(() => {
    setCardIndex((current) =>
      current === 0 ? wordBeatPatterns.length - 1 : current - 1,
    );
    resetCardPhase();
  }, [resetCardPhase]);

  const goNext = useCallback(() => {
    setCardIndex((current) => (current + 1) % wordBeatPatterns.length);
    resetCardPhase();
  }, [resetCardPhase]);

  const goRandom = useCallback(() => {
    setCardIndex((current) => randomIndex(wordBeatPatterns.length, current));
    resetCardPhase();
  }, [resetCardPhase]);

  const toggleAuto = useCallback(async () => {
    if (isAutoRunning) {
      setIsAutoRunning(false);
      stopMetronome();
      resetCardPhase();
      return;
    }

    await startMetronome();
    resetCardPhase();
    setIsAutoRunning(true);
  }, [isAutoRunning, resetCardPhase, startMetronome, stopMetronome]);

  const handleGapChange = (value: number) => {
    setGapBeats(clampNumber(value, GAP_MIN, GAP_MAX));
  };

  const handleSpeedChange = (value: number) => {
    setSpeedScale(clampNumber(value, SPEED_MIN, SPEED_MAX));
  };

  useEffect(() => {
    if (!isAutoRunning) {
      return undefined;
    }

    let animationFrameId = 0;

    const updateAutoFlow = (now: number) => {
      const baseBeat = millisecondsPerBeat(bpm);
      const cardDuration = (baseBeat * CARD_BEATS) / speedScale;
      const syllableCycleDuration = baseBeat / speedScale;
      const gapDuration = (gapBeats * baseBeat) / speedScale;
      const elapsed = now - phaseStartRef.current;

      if (phaseRef.current === "card") {
        if (elapsed >= cardDuration) {
          if (gapDuration > 0) {
            phaseRef.current = "gap";
            phaseStartRef.current = now;
            setAutoPhase("gap");
            setCardProgress(1);
            setGapProgress(0);
          } else {
            phaseStartRef.current = now;
            setCardIndex((current) => (current + 1) % wordBeatPatterns.length);
            setCardProgress(0);
          }
        } else {
          setCardProgress(
            (elapsed % syllableCycleDuration) / syllableCycleDuration,
          );
          setGapProgress(0);
        }
      } else if (elapsed >= gapDuration) {
        phaseRef.current = "card";
        phaseStartRef.current = now;
        setAutoPhase("card");
        setCardIndex((current) => (current + 1) % wordBeatPatterns.length);
        setCardProgress(0);
        setGapProgress(0);
      } else {
        setGapProgress(gapDuration === 0 ? 1 : elapsed / gapDuration);
      }

      animationFrameId = window.requestAnimationFrame(updateAutoFlow);
    };

    animationFrameId = window.requestAnimationFrame(updateAutoFlow);

    return () => {
      window.cancelAnimationFrame(animationFrameId);
    };
  }, [bpm, gapBeats, isAutoRunning, speedScale]);

  const structure = currentPattern.divisions
    .map(getDivisionStructureLabel)
    .join(" - ");
  const activeSyllableIndex =
    isAutoRunning && autoPhase === "card"
      ? getActiveDivisionIndex(currentPattern.divisions, cardProgress)
      : undefined;

  return (
    <article className="pageLayout wordPage">
      <header className="pageHeader">
        <div>
          <p className="eyebrow">A1M1 · Page 2</p>
          <h1>박자 튜토리얼</h1>
          <p>클릭음에 맞춰 아이스크림 이름을 말하며 박자를 익혀보세요.</p>
        </div>
        <LionMascot label="박자 튜토리얼을 응원하는 사자왕 캐릭터" tone="mint" />
      </header>

      <section className="wordPracticeArea" aria-label="현재 튜토리얼 카드">
        <div className={autoPhase === "gap" ? "wordCard isResting" : "wordCard"}>
          <div className="cardTopline">
            <span>
              카드 {cardIndex + 1} / {wordBeatPatterns.length}
            </span>
            <strong>{autoPhase === "gap" ? "쉬기" : "말하기"}</strong>
          </div>
          <div className="wordCardIntro">
            <PatternImage
              src={currentPattern.imageSrc}
              alt={`${currentPattern.label} 아이스크림 이미지`}
            />
            <div>
              <h2>{autoPhase === "gap" ? "준비" : currentPattern.label}</h2>
              <p className="syllableLine">
                음절: {currentPattern.syllables.join(" - ")}
              </p>
              <p className="structureLine">구조: {structure}</p>
              <p className="descriptionLine">{currentPattern.description}</p>
            </div>
          </div>

          <div className="visualPair">
            <CircleBeatVisualizer
              pattern={currentPattern}
              activeIndex={activeSyllableIndex}
              progress={cardProgress}
              isActive={isAutoRunning && autoPhase === "card"}
            />
            <WordNoteSketch pattern={currentPattern} />
          </div>

          <SyllableTimeline
            pattern={currentPattern}
            progress={cardProgress}
            isActive={isAutoRunning && autoPhase === "card"}
          />

          {autoPhase === "gap" ? (
            <div className="restOverlay" aria-label="카드 간 갭">
              <strong>쉬기</strong>
              <span>{formatBeatValue(gapBeats)} 준비</span>
              <div>
                <span style={{ transform: `scaleX(${gapProgress})` }} />
              </div>
            </div>
          ) : null}
        </div>
      </section>

      <section className="practiceControls" aria-label="박자 튜토리얼 조작">
        <div className="transportControls">
          <button type="button" onClick={goPrevious}>
            이전 카드
          </button>
          <button type="button" onClick={goNext}>
            다음 카드
          </button>
          <button type="button" onClick={goRandom}>
            랜덤 카드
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

          <section className="controlBlock gapControl" aria-label="카드 간 갭">
            <div className="controlHeader">
              <h3>카드 간 갭</h3>
              <strong>{formatBeatValue(gapBeats)}</strong>
            </div>
            <div className="bpmInputs">
              <label>
                <span>숫자 입력</span>
                <input
                  type="number"
                  min={GAP_MIN}
                  max={GAP_MAX}
                  step={1}
                  value={gapBeats}
                  onChange={(event) => handleGapChange(Number(event.target.value))}
                />
              </label>
              <label className="sliderLabel">
                <span>슬라이더</span>
                <input
                  type="range"
                  min={GAP_MIN}
                  max={GAP_MAX}
                  step={1}
                  value={gapBeats}
                  onChange={(event) => handleGapChange(Number(event.target.value))}
                />
              </label>
            </div>
          </section>

          <section
            className="controlBlock speedControl"
            aria-label="전체 진행 속도"
          >
            <div className="controlHeader">
              <h3>전체 진행 속도</h3>
              <strong>{formatSpeedScale(speedScale)}</strong>
            </div>
            <label className="sliderLabel">
              <span>0.25x 아주 느리게 · 0.5x 기본 · 1.0x 보통 · 2.0x 빠르게</span>
              <input
                type="range"
                min={SPEED_MIN}
                max={SPEED_MAX}
                step={0.05}
                value={speedScale}
                onChange={(event) =>
                  handleSpeedChange(Number(event.target.value))
                }
              />
            </label>
          </section>
        </div>
      </section>
    </article>
  );
}
