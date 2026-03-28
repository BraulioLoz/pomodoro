import { publicAsset } from '../utils/publicAsset';
import { ProgressBar } from './ProgressBar';

const MOUSE_IMG = publicAsset('raton_estudiando/image.png');

interface DailyGoalPanelProps {
  sessionsCompleted: number;
  dailyGoal: number;
  quote: string;
  streak: number;
  onGoalChange: (v: number) => void;
  onQuoteChange: (v: string) => void;
  compact?: boolean;
}

export function DailyGoalPanel({
  sessionsCompleted,
  dailyGoal,
  quote,
  streak,
  onGoalChange,
  onQuoteChange,
  compact = false,
}: DailyGoalPanelProps) {
  if (compact) {
    return (
      <div className="bg-white/90 backdrop-blur-sm border-4 border-black p-4 shadow-[var(--shadow-brutal)] max-w-[280px]">
        <div className="flex items-center gap-3 mb-2">
          <img
            src={MOUSE_IMG}
            alt="Study mouse"
            className="w-12 h-12 object-contain"
          />
          <div>
            <p className="text-xs font-bold uppercase tracking-wide text-black/60">Daily Goal</p>
            <p className="text-lg font-black">
              {sessionsCompleted}/{dailyGoal} Sessions
            </p>
          </div>
        </div>

        <ProgressBar value={sessionsCompleted} max={dailyGoal} className="mb-3" />

        <div className="bg-btn-blue/40 border-2 border-black/20 px-3 py-2 text-base italic">
          "{quote}"
        </div>

        <div className="flex items-center justify-between mt-3 border-2 border-black px-3 py-1.5">
          <span className="text-xs font-bold uppercase">Current Streak</span>
          <span className="text-sm font-black text-orange-600">{streak} Days</span>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-panel-green border-4 border-black p-5 shadow-[var(--shadow-brutal)]">
      <h2 className="text-lg font-black uppercase tracking-wide mb-3">Daily Goal</h2>

      <div className="flex items-center gap-3 mb-3">
        <img
          src={MOUSE_IMG}
          alt="Study mouse"
          className="w-14 h-14 object-contain"
        />
        <div className="flex items-baseline gap-1">
          <span className="text-4xl font-black">{sessionsCompleted}</span>
          <span className="text-xl font-bold">/</span>
          <input
            type="number"
            min={1}
            max={99}
            value={dailyGoal}
            onChange={(e) => onGoalChange(Math.max(1, Number(e.target.value)))}
            className="w-12 text-2xl font-black border-2 border-black bg-white text-center outline-none"
          />
          <span className="text-xs font-bold uppercase ml-1">Sessions Completed</span>
        </div>
      </div>

      <ProgressBar value={sessionsCompleted} max={dailyGoal} className="mb-4" />

      <label className="block text-xs font-bold uppercase tracking-wide mb-1">
        Motivational Quote
      </label>
      <textarea
        value={quote}
        onChange={(e) => onQuoteChange(e.target.value)}
        rows={2}
        className="w-full border-4 border-black bg-btn-blue/30 px-3 py-2 text-lg italic outline-none resize-none focus:shadow-[var(--shadow-brutal-sm)]"
        placeholder="Arre arre arre, caballo que más le trote sí, caballo más le trone no!!"
      />
    </div>
  );
}
