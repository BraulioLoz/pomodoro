import { useState, useEffect, useCallback, useRef } from 'react';
import type { TimerPhase, TimerStatus } from '../types';

const LS_KEY_TARGET = 'pomodoro_targetTimestamp';
const LS_KEY_PHASE = 'pomodoro_phase';
const LS_KEY_STATUS = 'pomodoro_status';
const LS_KEY_REMAINING = 'pomodoro_remaining';

interface UseTimerOptions {
  studyTimeMin: number;
  breakTimeMin: number;
  onPhaseComplete: (completedPhase: TimerPhase) => void;
}

export function useTimer({ studyTimeMin, breakTimeMin, onPhaseComplete }: UseTimerOptions) {
  const [phase, setPhase] = useState<TimerPhase>(() => {
    return (localStorage.getItem(LS_KEY_PHASE) as TimerPhase) || 'study';
  });

  const [status, setStatus] = useState<TimerStatus>(() => {
    const saved = localStorage.getItem(LS_KEY_STATUS) as TimerStatus;
    if (saved === 'running') return 'running';
    if (saved === 'paused') return 'paused';
    return 'idle';
  });

  const [remainingMs, setRemainingMs] = useState<number>(() => {
    const savedStatus = localStorage.getItem(LS_KEY_STATUS);
    if (savedStatus === 'running') {
      const target = Number(localStorage.getItem(LS_KEY_TARGET));
      if (target) {
        const diff = target - Date.now();
        return diff > 0 ? diff : 0;
      }
    }
    if (savedStatus === 'paused') {
      const saved = Number(localStorage.getItem(LS_KEY_REMAINING));
      if (saved > 0) return saved;
    }
    return studyTimeMin * 60000;
  });

  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const onPhaseCompleteRef = useRef(onPhaseComplete);
  onPhaseCompleteRef.current = onPhaseComplete;

  const clearTimer = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  const startTicking = useCallback((targetTs: number) => {
    clearTimer();
    intervalRef.current = setInterval(() => {
      const diff = targetTs - Date.now();
      if (diff <= 0) {
        setRemainingMs(0);
        clearTimer();
        setStatus('idle');
        localStorage.removeItem(LS_KEY_TARGET);
        localStorage.setItem(LS_KEY_STATUS, 'idle');

        setPhase(prev => {
          const completed = prev;
          const next = prev === 'study' ? 'break' : 'study';
          localStorage.setItem(LS_KEY_PHASE, next);
          onPhaseCompleteRef.current(completed);
          return next;
        });
      } else {
        setRemainingMs(diff);
      }
    }, 200);
  }, [clearTimer]);

  useEffect(() => {
    if (status === 'running') {
      const target = Number(localStorage.getItem(LS_KEY_TARGET));
      if (target && target > Date.now()) {
        startTicking(target);
      } else {
        const newTarget = Date.now() + remainingMs;
        localStorage.setItem(LS_KEY_TARGET, String(newTarget));
        localStorage.setItem(LS_KEY_STATUS, 'running');
        startTicking(newTarget);
      }
    }
    return clearTimer;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const start = useCallback(() => {
    const ms = remainingMs > 0 ? remainingMs : (phase === 'study' ? studyTimeMin : breakTimeMin) * 60000;
    const target = Date.now() + ms;
    localStorage.setItem(LS_KEY_TARGET, String(target));
    localStorage.setItem(LS_KEY_STATUS, 'running');
    localStorage.setItem(LS_KEY_PHASE, phase);
    setStatus('running');
    setRemainingMs(ms);
    startTicking(target);
  }, [remainingMs, phase, studyTimeMin, breakTimeMin, startTicking]);

  const pause = useCallback(() => {
    clearTimer();
    setStatus('paused');
    localStorage.setItem(LS_KEY_STATUS, 'paused');
    localStorage.setItem(LS_KEY_REMAINING, String(remainingMs));
    localStorage.removeItem(LS_KEY_TARGET);
  }, [clearTimer, remainingMs]);

  const reset = useCallback(() => {
    clearTimer();
    const ms = (phase === 'study' ? studyTimeMin : breakTimeMin) * 60000;
    setRemainingMs(ms);
    setStatus('idle');
    localStorage.setItem(LS_KEY_STATUS, 'idle');
    localStorage.setItem(LS_KEY_REMAINING, String(ms));
    localStorage.removeItem(LS_KEY_TARGET);
  }, [clearTimer, phase, studyTimeMin, breakTimeMin]);

  const fullReset = useCallback(() => {
    clearTimer();
    setPhase('study');
    setStatus('idle');
    const ms = studyTimeMin * 60000;
    setRemainingMs(ms);
    localStorage.setItem(LS_KEY_PHASE, 'study');
    localStorage.setItem(LS_KEY_STATUS, 'idle');
    localStorage.setItem(LS_KEY_REMAINING, String(ms));
    localStorage.removeItem(LS_KEY_TARGET);
  }, [clearTimer, studyTimeMin]);

  useEffect(() => {
    if (status === 'idle') {
      const ms = (phase === 'study' ? studyTimeMin : breakTimeMin) * 60000;
      setRemainingMs(ms);
      localStorage.setItem(LS_KEY_REMAINING, String(ms));
    }
  }, [studyTimeMin, breakTimeMin, phase, status]);

  const minutes = Math.floor(remainingMs / 60000);
  const seconds = Math.floor((remainingMs % 60000) / 1000);

  return {
    phase,
    status,
    remainingMs,
    minutes,
    seconds,
    start,
    pause,
    reset,
    fullReset,
    totalMs: (phase === 'study' ? studyTimeMin : breakTimeMin) * 60000,
  };
}
