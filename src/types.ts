export interface AppConfig {
  studyTime: number;
  breakTime: number;
  selectedBg: string;
  selectedFont: string;
  dailyGoal: number;
  sessionsCompleted: number;
  quote: string;
  lastSessionDate: string;
  streak: number;
}

export type ViewMode = 'config' | 'timer';
export type TimerPhase = 'study' | 'break';
export type TimerStatus = 'idle' | 'running' | 'paused';

export interface TimerState {
  phase: TimerPhase;
  status: TimerStatus;
  remainingMs: number;
  targetTimestamp: number | null;
}

export interface FontOption {
  label: string;
  value: string;
  cssFamily: string;
}

export interface Playlist {
  label: string;
  url: string;
}
