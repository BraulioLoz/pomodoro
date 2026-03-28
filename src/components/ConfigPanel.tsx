import { Clock } from 'lucide-react';

interface ConfigPanelProps {
  studyTime: number;
  breakTime: number;
  onStudyTimeChange: (v: number) => void;
  onBreakTimeChange: (v: number) => void;
}

export function ConfigPanel({ studyTime, breakTime, onStudyTimeChange, onBreakTimeChange }: ConfigPanelProps) {
  return (
    <div className="bg-panel-orange border-4 border-black p-5 shadow-[var(--shadow-brutal)]">
      <div className="flex items-center gap-2 mb-4">
        <Clock size={20} strokeWidth={3} />
        <h2 className="text-lg font-black uppercase tracking-wide">Configuration</h2>
      </div>

      <label className="block font-bold text-sm uppercase tracking-wide mb-1">
        Study Time (min)
      </label>
      <input
        type="number"
        min={1}
        max={120}
        value={studyTime}
        onChange={(e) => onStudyTimeChange(Math.max(1, Number(e.target.value)))}
        className="w-full border-4 border-black bg-white px-3 py-2 text-xl font-bold mb-4 outline-none focus:shadow-[var(--shadow-brutal-sm)]"
      />

      <label className="block font-bold text-sm uppercase tracking-wide mb-1">
        Break Time (min)
      </label>
      <input
        type="number"
        min={1}
        max={60}
        value={breakTime}
        onChange={(e) => onBreakTimeChange(Math.max(1, Number(e.target.value)))}
        className="w-full border-4 border-black bg-white px-3 py-2 text-xl font-bold outline-none focus:shadow-[var(--shadow-brutal-sm)]"
      />
    </div>
  );
}
