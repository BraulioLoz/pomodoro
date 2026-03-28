import { Headphones, ArrowUpRight } from 'lucide-react';
import { playlists } from '../data/playlists';

export function PlaylistPanel() {
  return (
    <div className="bg-panel-peach border-4 border-black p-5 shadow-[var(--shadow-brutal)]">
      <div className="flex items-center gap-2 mb-3">
        <Headphones size={20} strokeWidth={3} />
        <h2 className="text-lg font-black uppercase tracking-wide">Focus Playlists</h2>
      </div>

      <div className="max-h-44 overflow-y-auto space-y-2 pr-1">
        {playlists.map((p) => (
          <a
            key={p.url}
            href={p.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between border-4 border-black bg-white px-3 py-2 font-bold uppercase text-sm tracking-wide hover:bg-black hover:text-white transition-colors group"
          >
            <span className="truncate mr-2">{p.label}</span>
            <ArrowUpRight size={16} strokeWidth={3} className="flex-shrink-0" />
          </a>
        ))}
      </div>
    </div>
  );
}
