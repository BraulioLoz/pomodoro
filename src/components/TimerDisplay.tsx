interface TimerDisplayProps {
  minutes: number;
  seconds: number;
  large?: boolean;
}

export function TimerDisplay({ minutes, seconds, large = false }: TimerDisplayProps) {
  const m = String(minutes).padStart(2, '0');
  const s = String(seconds).padStart(2, '0');

  const digitClass = large
    ? 'text-[8rem] leading-none md:text-[10rem]'
    : 'text-[5rem] leading-none md:text-[7rem]';

  const colonClass = large
    ? 'text-[6rem] leading-none md:text-[8rem]'
    : 'text-[4rem] leading-none md:text-[5rem]';

  return (
    <div className="flex items-center justify-center gap-2 font-black select-none" style={{ fontFamily: "'Outfit', sans-serif" }}>
      <div className="flex gap-2">
        <span className={`${digitClass} border-4 border-black bg-white px-3 py-1 inline-block`}>
          {m[0]}
        </span>
        <span className={`${digitClass} border-4 border-black bg-white px-3 py-1 inline-block`}>
          {m[1]}
        </span>
      </div>
      <span className={`${colonClass} font-black`}>:</span>
      <div className="flex gap-2">
        <span className={`${digitClass} border-4 border-black bg-white px-3 py-1 inline-block`}>
          {s[0]}
        </span>
        <span className={`${digitClass} border-4 border-black bg-white px-3 py-1 inline-block`}>
          {s[1]}
        </span>
      </div>
    </div>
  );
}
