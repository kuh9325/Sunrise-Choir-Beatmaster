import { useCallback, useRef } from "react";

type BrowserWindowWithWebkitAudio = Window & {
  AudioContext?: typeof AudioContext;
  webkitAudioContext?: typeof AudioContext;
};

export function useAudioEngine() {
  const audioContextRef = useRef<AudioContext | null>(null);

  const ensureAudioContext = useCallback(async () => {
    const browserWindow = window as BrowserWindowWithWebkitAudio;
    const AudioContextConstructor =
      browserWindow.AudioContext ?? browserWindow.webkitAudioContext;

    if (!AudioContextConstructor) {
      throw new Error("이 브라우저는 Web Audio API를 지원하지 않습니다.");
    }

    if (!audioContextRef.current) {
      audioContextRef.current = new AudioContextConstructor();
    }

    if (audioContextRef.current.state === "suspended") {
      await audioContextRef.current.resume();
    }

    return audioContextRef.current;
  }, []);

  const getCurrentTime = useCallback(() => {
    return audioContextRef.current?.currentTime ?? null;
  }, []);

  const playClick = useCallback(
    (time: number, accented: boolean, volume: number) => {
      const audioContext = audioContextRef.current;

      if (!audioContext || volume <= 0) {
        return;
      }

      const scheduledTime = Math.max(time, audioContext.currentTime);
      const oscillator = audioContext.createOscillator();
      const gain = audioContext.createGain();
      const peakVolume = Math.max(0.0001, Math.min(1, volume));

      oscillator.type = "sine";
      oscillator.frequency.setValueAtTime(accented ? 1320 : 880, scheduledTime);

      gain.gain.setValueAtTime(0.0001, scheduledTime);
      gain.gain.exponentialRampToValueAtTime(
        accented ? peakVolume : peakVolume * 0.72,
        scheduledTime + 0.004,
      );
      gain.gain.exponentialRampToValueAtTime(0.0001, scheduledTime + 0.07);

      oscillator.connect(gain);
      gain.connect(audioContext.destination);
      oscillator.start(scheduledTime);
      oscillator.stop(scheduledTime + 0.08);
    },
    [],
  );

  return {
    ensureAudioContext,
    getCurrentTime,
    playClick,
  };
}
