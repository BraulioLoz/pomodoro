import { TimerDisplay } from './TimerDisplay';
import { ProgressBar } from './ProgressBar';
import { BackgroundCarousel } from './BackgroundCarousel';
import { FontSelector } from './FontSelector';
import { PlaylistPanel } from './PlaylistPanel';
import { ConfigPanel } from './ConfigPanel';
import { DailyGoalPanel } from './DailyGoalPanel';

interface ConfigViewProps {
  studyTime: number;
  breakTime: number;
  selectedBg: string;
  selectedFont: string;
  dailyGoal: number;
  sessionsCompleted: number;
  quote: string;
  streak: number;
  minutes: number;
  seconds: number;
  onStudyTimeChange: (v: number) => void;
  onBreakTimeChange: (v: number) => void;
  onBgChange: (bg: string) => void;
  onFontChange: (font: string) => void;
  onGoalChange: (v: number) => void;
  onQuoteChange: (v: string) => void;
  onStart: () => void;
}

export function ConfigView({
  studyTime,
  breakTime,
  selectedBg,
  selectedFont,
  dailyGoal,
  sessionsCompleted,
  quote,
  streak,
  minutes,
  seconds,
  onStudyTimeChange,
  onBreakTimeChange,
  onBgChange,
  onFontChange,
  onGoalChange,
  onQuoteChange,
  onStart,
}: ConfigViewProps) {
  return (
    <div className="w-full max-w-[1200px] mx-auto px-4 py-6">
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-5">
        {/* Left Column */}
        <div className="space-y-5">
          {/* Focus Session Panel */}
          <div className="bg-panel-pink border-4 border-black p-6 shadow-[var(--shadow-brutal)]">
            <h2 className="text-2xl font-black uppercase tracking-wider text-center mb-4">
              Focus Session
            </h2>

            <TimerDisplay minutes={minutes} seconds={seconds} />

            <ProgressBar value={0} max={1} className="mt-6 mb-6" />

            <button
              onClick={onStart}
              className="w-full bg-btn-blue border-4 border-black py-4 text-2xl font-black uppercase tracking-wider shadow-[var(--shadow-brutal)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-all active:translate-x-[4px] active:translate-y-[4px] active:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
            >
              Start The Session
            </button>
          </div>

          {/* Bottom Row: Vibe + Typography */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <BackgroundCarousel selected={selectedBg} onSelect={onBgChange} />
            <FontSelector selected={selectedFont} onSelect={onFontChange} />
          </div>
        </div>

        {/* Right Column */}
        <div className="space-y-5">
          <PlaylistPanel />

          <ConfigPanel
            studyTime={studyTime}
            breakTime={breakTime}
            onStudyTimeChange={onStudyTimeChange}
            onBreakTimeChange={onBreakTimeChange}
          />

          <DailyGoalPanel
            sessionsCompleted={sessionsCompleted}
            dailyGoal={dailyGoal}
            quote={quote}
            streak={streak}
            onGoalChange={onGoalChange}
            onQuoteChange={onQuoteChange}
          />
        </div>
      </div>
    </div>
  );
}
