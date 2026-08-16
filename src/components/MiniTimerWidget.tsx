"use client";
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Play, Pause, Square } from 'lucide-react';
import { usePathname } from 'next/navigation';

export function MiniTimerWidget() {
  const pathname = usePathname();
  // Don't show on the timer page itself
  if (pathname === '/timer') return null;

  // Mock state for the widget (in reality, this would read from a global timer context)
  const [isActive, setIsActive] = useState(true);
  const [timeLeft, setTimeLeft] = useState(24 * 60 + 12); // 24:12

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <div className="fixed bottom-20 md:bottom-6 right-4 md:right-6 bg-surface border border-border shadow-[0_2px_8px_rgba(32,42,34,0.08)] rounded-xl p-3 flex items-center gap-4 z-50 animate-in fade-in slide-in-from-bottom-4">
      <Link href="/timer" className="flex items-center gap-3 group">
        <div className="relative w-8 h-8 flex items-center justify-center">
          <svg className="w-8 h-8 -rotate-90 transform absolute">
            <circle cx="16" cy="16" r="14" className="stroke-border fill-none" strokeWidth="2" />
            <circle
              cx="16" cy="16" r="14"
              className="stroke-flow-violet fill-none transition-all duration-1000 linear"
              strokeWidth="2"
              strokeDasharray={88}
              strokeDashoffset={88 - (88 * (timeLeft / (25 * 60)))}
            />
          </svg>
        </div>
        <div>
          <p className="text-xs font-medium text-muted mb-0.5 group-hover:text-ink transition-colors">Calc problem set</p>
          <p className="font-mono text-sm font-bold text-ink">{formatTime(timeLeft)}</p>
        </div>
      </Link>

      <div className="flex items-center gap-1 border-l border-border pl-3 ml-1">
        <button
          onClick={() => setIsActive(!isActive)}
          className="p-1.5 text-ink hover:bg-paper rounded transition-colors"
          aria-label={isActive ? "Pause" : "Play"}
        >
          {isActive ? <Pause size={16} /> : <Play size={16} />}
        </button>
      </div>
    </div>
  );
}
