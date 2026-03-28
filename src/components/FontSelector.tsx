import { fonts } from '../data/fonts';

interface FontSelectorProps {
  selected: string;
  onSelect: (fontValue: string) => void;
}

export function FontSelector({ selected, onSelect }: FontSelectorProps) {
  const currentFont = fonts.find(f => f.value === selected) || fonts[0];

  return (
    <div className="bg-panel-cream border-4 border-black p-5 shadow-[var(--shadow-brutal)]">
      <h2 className="text-lg font-black uppercase tracking-wide mb-3">Typography</h2>

      <div className="border-4 border-black bg-white relative">
        <select
          value={selected}
          onChange={(e) => onSelect(e.target.value)}
          className="w-full px-3 py-2 text-lg font-bold appearance-none bg-transparent cursor-pointer outline-none"
          style={{ fontFamily: currentFont.cssFamily }}
        >
          {fonts.map(f => (
            <option key={f.value} value={f.value} style={{ fontFamily: f.cssFamily }}>
              {f.label}
            </option>
          ))}
        </select>
        <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
          <svg width="14" height="8" viewBox="0 0 14 8" fill="none"><path d="M1 1L7 7L13 1" stroke="black" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
        </div>
      </div>

      <p
        className="mt-3 text-sm italic text-black/60"
        style={{ fontFamily: currentFont.cssFamily }}
      >
        "The quick brown fox jumps over the lazy dog"
      </p>
    </div>
  );
}
