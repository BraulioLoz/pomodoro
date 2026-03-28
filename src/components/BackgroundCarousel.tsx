import { useRef } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { backgroundAssets } from '../data/backgrounds';

interface BackgroundCarouselProps {
  selected: string;
  onSelect: (bg: string) => void;
}

export function BackgroundCarousel({ selected, onSelect }: BackgroundCarouselProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const amount = 200;
      scrollRef.current.scrollBy({
        left: direction === 'left' ? -amount : amount,
        behavior: 'smooth',
      });
    }
  };

  return (
    <div className="bg-panel-green border-4 border-black p-5 shadow-[var(--shadow-brutal)]">
      <h2 className="text-lg font-black uppercase tracking-wide mb-3">Select Vibe</h2>

      <div className="relative">
        <button
          onClick={() => scroll('left')}
          className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-white border-2 border-black p-1 hover:bg-black hover:text-white transition-colors"
        >
          <ChevronLeft size={16} strokeWidth={3} />
        </button>

        <div
          ref={scrollRef}
          className="flex gap-3 overflow-x-auto px-8 py-1 scrollbar-hide"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {backgroundAssets.map(({ full, thumb }, i) => (
            <motion.button
              key={full}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.03, duration: 0.2 }}
              onClick={() => onSelect(full)}
              className={`flex-shrink-0 w-24 h-18 border-4 overflow-hidden transition-all ${
                selected === full
                  ? 'border-black shadow-[var(--shadow-brutal-sm)] scale-105'
                  : 'border-black/40 hover:border-black'
              }`}
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.95 }}
            >
              <img
                src={thumb}
                alt=""
                className="w-full h-full object-cover"
                width={280}
                height={158}
                loading="lazy"
                decoding="async"
              />
            </motion.button>
          ))}
        </div>

        <button
          onClick={() => scroll('right')}
          className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-white border-2 border-black p-1 hover:bg-black hover:text-white transition-colors"
        >
          <ChevronRight size={16} strokeWidth={3} />
        </button>
      </div>
    </div>
  );
}
