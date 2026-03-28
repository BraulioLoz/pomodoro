interface ProgressBarProps {
  value: number;
  max: number;
  className?: string;
}

export function ProgressBar({ value, max, className = '' }: ProgressBarProps) {
  const pct = max > 0 ? Math.min((value / max) * 100, 100) : 0;

  return (
    <div className={`w-full h-5 border-4 border-black bg-white ${className}`}>
      <div
        className="h-full bg-black transition-all duration-300"
        style={{ width: `${pct}%` }}
      />
    </div>
  );
}
