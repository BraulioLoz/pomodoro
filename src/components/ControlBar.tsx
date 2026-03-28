import { Play, Pause, RotateCcw, ArrowLeft } from 'lucide-react';
import type { TimerStatus } from '../types';

interface ControlBarProps {
  status: TimerStatus;
  onStartPause: () => void;
  onReset: () => void;
  onReturn: () => void;
}

export function ControlBar({ status, onStartPause, onReset, onReturn }: ControlBarProps) {
  return (
    <div className="flex items-center justify-center gap-4 flex-wrap">
      <button
        onClick={onStartPause}
        className="flex items-center gap-2 bg-btn-pink border-4 border-black px-8 py-3 font-black uppercase text-lg tracking-wide shadow-[var(--shadow-brutal)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-all active:translate-x-[4px] active:translate-y-[4px] active:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
      >
        {status === 'running' ? <Pause size={20} strokeWidth={3} /> : <Play size={20} strokeWidth={3} />}
        {status === 'running' ? 'Pause' : 'Start'}
      </button>

      <button
        onClick={onReset}
        className="flex items-center gap-2 bg-btn-blue border-4 border-black px-8 py-3 font-black uppercase text-lg tracking-wide shadow-[var(--shadow-brutal)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-all active:translate-x-[4px] active:translate-y-[4px] active:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
      >
        <RotateCcw size={20} strokeWidth={3} />
        Reset
      </button>

      <button
        onClick={onReturn}
        className="flex items-center gap-2 bg-btn-peach border-4 border-black px-8 py-3 font-black uppercase text-lg tracking-wide shadow-[var(--shadow-brutal)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-all active:translate-x-[4px] active:translate-y-[4px] active:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
      >
        <ArrowLeft size={20} strokeWidth={3} />
        Return
      </button>
    </div>
  );
}
