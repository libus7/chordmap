'use client';

import { useState, useEffect } from 'react';

export default function AutoScrollToolbar() {
  const [isScrolling, setIsScrolling] = useState(false);
  const [speed, setSpeed] = useState(1); // 1 = normal speed

  useEffect(() => {
    let intervalId: NodeJS.Timeout;
    if (isScrolling) {
      intervalId = setInterval(() => {
        window.scrollBy({ top: speed * 1.5, behavior: 'smooth' });
      }, 50);
    }
    return () => clearInterval(intervalId);
  }, [isScrolling, speed]);

  return (
    <div className="fixed bottom-6 right-6 bg-white/95 backdrop-blur-md border border-gray-200 shadow-xl rounded-2xl p-3 flex items-center space-x-3 z-50">
      <button
        onClick={() => setIsScrolling(!isScrolling)}
        className={`px-4 py-2 rounded-xl text-xs font-bold transition shadow-sm ${
          isScrolling
            ? 'bg-amber-500 hover:bg-amber-600 text-white'
            : 'bg-emerald-600 hover:bg-emerald-700 text-white'
        }`}
      >
        {isScrolling ? '⏸ Pause Scroll' : '▶ Auto-Scroll'}
      </button>

      {isScrolling && (
        <div className="flex items-center space-x-2 border-l border-gray-200 pl-3">
          <span className="text-xs text-gray-500 font-semibold">Speed:</span>
          <button
            onClick={() => setSpeed(Math.max(0.5, speed - 0.5))}
            className="w-7 h-7 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg text-xs font-bold transition flex items-center justify-center"
          >
            -
          </button>
          <span className="text-xs font-bold text-gray-800 w-6 text-center">{speed}x</span>
          <button
            onClick={() => setSpeed(Math.min(4, speed + 0.5))}
            className="w-7 h-7 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg text-xs font-bold transition flex items-center justify-center"
          >
            +
          </button>
        </div>
      )}
    </div>
  );
}