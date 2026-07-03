import { useCallback, useEffect, useRef, useState } from "react";
import { secondsPerBeat } from "../utils/timing";
import { useAudioEngine } from "./useAudioEngine";

type UseMetronomeOptions = {
  bpm: number;
  beatsPerMeasure?: number;
};

export function useMetronome({
  bpm,
  beatsPerMeasure = 4,
}: UseMetronomeOptions) {
  const { ensureAudioContext, getCurrentTime, playClick } = useAudioEngine();
  const [isPlaying, setIsPlaying] = useState(false);
  const [clickEnabled, setClickEnabled] = useState(true);
  const [volume, setVolume] = useState(0.55);
  const [accentFirstBeat, setAccentFirstBeat] = useState(true);
  const [beatIndex, setBeatIndex] = useState(0);
  const [beatProgress, setBeatProgress] = useState(0);
  const [beatCount, setBeatCount] = useState(0);
  const [audioError, setAudioError] = useState<string | null>(null);

  const bpmRef = useRef(bpm);
  const beatsPerMeasureRef = useRef(beatsPerMeasure);
  const clickEnabledRef = useRef(clickEnabled);
  const volumeRef = useRef(volume);
  const accentFirstBeatRef = useRef(accentFirstBeat);
  const anchorTimeRef = useRef(0);
  const nextBeatTimeRef = useRef(0);
  const scheduledBeatRef = useRef(0);
  const lastUiBeatRef = useRef(-1);

  useEffect(() => {
    bpmRef.current = bpm;
  }, [bpm]);

  useEffect(() => {
    beatsPerMeasureRef.current = beatsPerMeasure;
  }, [beatsPerMeasure]);

  useEffect(() => {
    clickEnabledRef.current = clickEnabled;
  }, [clickEnabled]);

  useEffect(() => {
    volumeRef.current = volume;
  }, [volume]);

  useEffect(() => {
    accentFirstBeatRef.current = accentFirstBeat;
  }, [accentFirstBeat]);

  const start = useCallback(async () => {
    try {
      const audioContext = await ensureAudioContext();
      const startTime = audioContext.currentTime + 0.04;

      anchorTimeRef.current = startTime;
      nextBeatTimeRef.current = startTime;
      scheduledBeatRef.current = 0;
      lastUiBeatRef.current = -1;
      setBeatIndex(0);
      setBeatProgress(0);
      setBeatCount(0);
      setAudioError(null);
      setIsPlaying(true);
    } catch (error) {
      setAudioError(
        error instanceof Error
          ? error.message
          : "클릭음을 시작할 수 없습니다.",
      );
      setIsPlaying(false);
    }
  }, [ensureAudioContext]);

  const stop = useCallback(() => {
    setIsPlaying(false);
    setBeatIndex(0);
    setBeatProgress(0);
    setBeatCount(0);
    lastUiBeatRef.current = -1;
  }, []);

  const toggle = useCallback(() => {
    if (isPlaying) {
      stop();
      return;
    }

    void start();
  }, [isPlaying, start, stop]);

  useEffect(() => {
    if (!isPlaying) {
      return undefined;
    }

    const schedulerId = window.setInterval(() => {
      const currentTime = getCurrentTime();

      if (currentTime === null) {
        return;
      }

      while (nextBeatTimeRef.current < currentTime + 0.12) {
        const scheduledBeat = scheduledBeatRef.current;
        const beatWithinMeasure =
          scheduledBeat % Math.max(1, beatsPerMeasureRef.current);
        const accented = accentFirstBeatRef.current && beatWithinMeasure === 0;

        if (clickEnabledRef.current) {
          playClick(nextBeatTimeRef.current, accented, volumeRef.current);
        }

        scheduledBeatRef.current += 1;
        nextBeatTimeRef.current += secondsPerBeat(bpmRef.current);
      }
    }, 25);

    return () => {
      window.clearInterval(schedulerId);
    };
  }, [getCurrentTime, isPlaying, playClick]);

  useEffect(() => {
    if (!isPlaying) {
      return undefined;
    }

    let animationFrameId = 0;

    const updateBeatProgress = () => {
      const currentTime = getCurrentTime();

      if (currentTime !== null) {
        const beatLength = secondsPerBeat(bpmRef.current);
        const elapsed = Math.max(0, currentTime - anchorTimeRef.current);
        const absoluteBeat = Math.floor(elapsed / beatLength);
        const progress = (elapsed % beatLength) / beatLength;
        const measureSize = Math.max(1, beatsPerMeasureRef.current);

        setBeatIndex(absoluteBeat % measureSize);
        setBeatProgress(progress);

        if (absoluteBeat !== lastUiBeatRef.current) {
          lastUiBeatRef.current = absoluteBeat;
          setBeatCount(absoluteBeat);
        }
      }

      animationFrameId = window.requestAnimationFrame(updateBeatProgress);
    };

    animationFrameId = window.requestAnimationFrame(updateBeatProgress);

    return () => {
      window.cancelAnimationFrame(animationFrameId);
    };
  }, [getCurrentTime, isPlaying]);

  return {
    isPlaying,
    clickEnabled,
    volume,
    accentFirstBeat,
    beatIndex,
    beatProgress,
    beatCount,
    audioError,
    start,
    stop,
    toggle,
    setClickEnabled,
    setVolume,
    setAccentFirstBeat,
  };
}
