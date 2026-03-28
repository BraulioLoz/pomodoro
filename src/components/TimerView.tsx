import { Suspense } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Music } from 'lucide-react';
import { TimerDisplay } from './TimerDisplay';
import { ControlBar } from './ControlBar';
import { DailyGoalPanel } from './DailyGoalPanel';
import type { TimerPhase, TimerStatus } from '../types';

interface TimerViewProps {
  phase: TimerPhase;
  status: TimerStatus;
  minutes: number;
  seconds: number;
  selectedBg: string;
  sessionsCompleted: number;
  dailyGoal: number;
  quote: string;
  streak: number;
  onGoalChange: (v: number) => void;
  onQuoteChange: (v: string) => void;
  onStartPause: () => void;
  onReset: () => void;
  onReturn: () => void;
}

function BackgroundImage({ src }: { src: string }) {
  return (
    <img
      src={src}
      alt=""
      className="absolute inset-0 w-full h-full object-cover"
    />
  );
}

export function TimerView({
  phase,
  status,
  minutes,
  seconds,
  selectedBg,
  sessionsCompleted,
  dailyGoal,
  quote,
  streak,
  onGoalChange,
  onQuoteChange,
  onStartPause,
  onReset,
  onReturn,
}: TimerViewProps) {
  const phaseLabel = phase === 'study' ? 'Deep Work Mode' : 'Break Time';

  return (
    <div className="relative w-full min-h-[calc(100vh-52px)] flex flex-col">
      {/* Background with cross-fade */}
      <div className="absolute inset-0 overflow-hidden">
        <Suspense
          fallback={
            <div className="w-full h-full bg-black/20 flex items-center justify-center">
              <div className="text-2xl font-black text-white animate-pulse">Loading...</div>
            </div>
          }
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedBg}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6 }}
              className="absolute inset-0"
            >
              <BackgroundImage src={selectedBg} />
            </motion.div>
          </AnimatePresence>
        </Suspense>
        <div className="absolute inset-0 bg-black/30" />
      </div>

      {/* Content */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center px-4 py-6 gap-6">
        {/* Main area: sidebar + timer */}
        <div className="flex items-start justify-center gap-6 w-full max-w-[1000px] flex-wrap lg:flex-nowrap">
          {/* Left sidebar - Daily Goal */}
          <div className="order-2 lg:order-1">
            <DailyGoalPanel
              sessionsCompleted={sessionsCompleted}
              dailyGoal={dailyGoal}
              quote={quote}
              streak={streak}
              onGoalChange={onGoalChange}
              onQuoteChange={onQuoteChange}
              compact
            />
          </div>

          {/* Center timer panel */}
          <div className="order-1 lg:order-2 flex flex-col items-center">
            {/* Phase label */}
            <div className="bg-black text-white px-6 py-2 border-4 border-black mb-[-2px] z-10">
              <span
                className="text-xl md:text-2xl font-black uppercase tracking-widest italic"
                style={{ fontFamily: "'Bangers', cursive" }}
              >
                {phaseLabel}
              </span>
            </div>

            {/* Timer container */}
            <div className="bg-white border-4 border-black shadow-[var(--shadow-brutal)] px-8 py-10 md:px-16 md:py-14 flex flex-col items-center">
              <TimerDisplay minutes={minutes} seconds={seconds} large />

              <div className="flex items-center gap-2 mt-4 text-black/60">
                <Music size={16} strokeWidth={3} />
                <span className="text-sm font-bold uppercase tracking-wide">
                  {phase === 'study' ? 'Focus Time' : 'Relax & Recharge'}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Control bar */}
        <div className="mt-4">
          <ControlBar
            status={status}
            onStartPause={onStartPause}
            onReset={onReset}
            onReturn={onReturn}
          />
        </div>
      </div>
    </div>
  );
}
